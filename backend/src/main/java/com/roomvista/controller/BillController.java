package com.roomvista.controller;

import com.roomvista.entity.*;
import com.roomvista.entity.Bill.BillStatus;
import com.roomvista.entity.Bill.PaymentMethod;
import com.roomvista.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class BillController {

    private static final BigDecimal TAX_RATE     = new BigDecimal("0.18"); // 18% GST
    private static final BigDecimal LOYALTY_DISC = new BigDecimal("0.05"); // 5% loyalty discount

    @Autowired private BillRepository        billRepository;
    @Autowired private ReservationRepository reservationRepository;
    @Autowired private OrderRepository       orderRepository;
    @Autowired private CustomerRepository    customerRepository;

    // ── GET all bills (optional status filter) ────────────────────────────────
    @GetMapping
    public List<Bill> getAll(@RequestParam(required = false) String status) {
        if (status != null) {
            try { return billRepository.findByStatus(BillStatus.valueOf(status)); }
            catch (IllegalArgumentException ignored) {}
        }
        return billRepository.findAll();
    }

    // ── GET single bill ───────────────────────────────────────────────────────
    @GetMapping("/{id}")
    public ResponseEntity<Bill> getById(@PathVariable Long id) {
        return billRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ── GET bills by customer ─────────────────────────────────────────────────
    @GetMapping("/customer/{customerId}")
    public List<Bill> getByCustomer(@PathVariable Long customerId) {
        return billRepository.findByCustomerId(customerId);
    }

    // ── POST generate a bill ──────────────────────────────────────────────────
    // Request body (one of reservationId / orderId is required):
    // { "customerId": 1, "reservationId": 2, "orderId": null, "discount": 0, "notes": "" }
    @PostMapping("/generate")
    public ResponseEntity<?> generateBill(@RequestBody Map<String, Object> body) {
        try {
            Long customerId = Long.parseLong(body.get("customerId").toString());

            Optional<Customer> customerOpt = customerRepository.findById(customerId);
            if (customerOpt.isEmpty())
                return ResponseEntity.badRequest().body(Map.of("message", "Customer ID " + customerId + " not found"));

            Customer customer = customerOpt.get();
            Bill bill = new Bill();
            bill.setCustomer(customer);
            bill.setCreatedAt(LocalDateTime.now());

            BigDecimal subtotal = BigDecimal.ZERO;

            // Attach reservation if provided
            if (body.get("reservationId") != null && !body.get("reservationId").toString().equals("null")) {
                Long reservationId = Long.parseLong(body.get("reservationId").toString());
                Optional<Reservation> resOpt = reservationRepository.findById(reservationId);
                if (resOpt.isEmpty())
                    return ResponseEntity.badRequest().body(Map.of("message", "Reservation ID " + reservationId + " not found"));

                // Prevent duplicate billing for same reservation
                Optional<Bill> existing = billRepository.findByReservationIdAndStatus(reservationId, BillStatus.unpaid);
                if (existing.isPresent())
                    return ResponseEntity.badRequest().body(Map.of("message", "An unpaid bill already exists for this reservation (Bill #" + existing.get().getId() + ")"));

                bill.setReservation(resOpt.get());
                subtotal = subtotal.add(resOpt.get().getTotalPrice());
            }

            // Attach order if provided
            if (body.get("orderId") != null && !body.get("orderId").toString().equals("null")) {
                Long orderId = Long.parseLong(body.get("orderId").toString());
                Optional<Order> orderOpt = orderRepository.findById(orderId);
                if (orderOpt.isEmpty())
                    return ResponseEntity.badRequest().body(Map.of("message", "Order ID " + orderId + " not found"));

                bill.setOrder(orderOpt.get());
                subtotal = subtotal.add(orderOpt.get().getTotalAmount());
            }

            if (subtotal.compareTo(BigDecimal.ZERO) == 0)
                return ResponseEntity.badRequest().body(Map.of("message", "Provide at least a reservationId or orderId"));

            // Manual discount (from request) + loyalty discount
            BigDecimal manualDiscount = body.containsKey("discount")
                    ? new BigDecimal(body.get("discount").toString())
                    : BigDecimal.ZERO;

            // Apply 5% loyalty discount if customer has loyalty points >= 100
            boolean hasLoyalty = customer.getLoyaltyPoints() != null && customer.getLoyaltyPoints() >= 100;
            BigDecimal loyaltyDiscount = hasLoyalty
                    ? subtotal.multiply(LOYALTY_DISC).setScale(2, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;

            BigDecimal totalDiscount = manualDiscount.add(loyaltyDiscount);
            BigDecimal afterDiscount = subtotal.subtract(totalDiscount);
            BigDecimal tax           = afterDiscount.multiply(TAX_RATE).setScale(2, RoundingMode.HALF_UP);
            BigDecimal total         = afterDiscount.add(tax).setScale(2, RoundingMode.HALF_UP);

            bill.setSubtotal(subtotal);
            bill.setDiscount(totalDiscount);
            bill.setTaxAmount(tax);
            bill.setTotalAmount(total);
            bill.setStatus(BillStatus.unpaid);
            bill.setNotes(body.containsKey("notes") ? body.get("notes").toString() : "");

            return ResponseEntity.ok(billRepository.save(bill));

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid request: " + e.getMessage()));
        }
    }

    // ── POST process payment ──────────────────────────────────────────────────
    // Request body: { "paymentMethod": "upi" }
    @PostMapping("/{id}/pay")
    public ResponseEntity<?> pay(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return billRepository.findById(id).map(bill -> {
            if (bill.getStatus() == BillStatus.paid)
                return ResponseEntity.badRequest().body(Map.of("message", "Bill #" + id + " is already paid"));
            if (bill.getStatus() == BillStatus.refunded)
                return ResponseEntity.badRequest().body(Map.of("message", "Bill #" + id + " has been refunded"));

            String methodStr = body.getOrDefault("paymentMethod", "cash");
            try {
                bill.setPaymentMethod(PaymentMethod.valueOf(methodStr));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Invalid payment method. Use: cash, credit_card, debit_card, upi, online"));
            }

            bill.setStatus(BillStatus.paid);
            bill.setPaidAt(LocalDateTime.now());

            // Award loyalty points (1 point per ₹100 spent)
            Customer customer = bill.getCustomer();
            if (customer.getLoyaltyPoints() == null) customer.setLoyaltyPoints(0);
            int pointsEarned = bill.getTotalAmount().divide(BigDecimal.valueOf(100), 0, RoundingMode.FLOOR).intValue();
            customer.setLoyaltyPoints(customer.getLoyaltyPoints() + pointsEarned);
            customerRepository.save(customer);

            return ResponseEntity.ok(Map.of(
                "bill", billRepository.save(bill),
                "message", "Payment successful! " + pointsEarned + " loyalty points awarded.",
                "loyaltyPoints", customer.getLoyaltyPoints()
            ));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── POST refund ───────────────────────────────────────────────────────────
    @PostMapping("/{id}/refund")
    public ResponseEntity<?> refund(@PathVariable Long id) {
        return billRepository.findById(id).map(bill -> {
            if (bill.getStatus() != BillStatus.paid)
                return ResponseEntity.badRequest().body(Map.of("message", "Only paid bills can be refunded"));

            bill.setStatus(BillStatus.refunded);

            // Deduct loyalty points that were earned from this bill
            Customer customer = bill.getCustomer();
            int pointsToDeduct = bill.getTotalAmount().divide(BigDecimal.valueOf(100), 0, RoundingMode.FLOOR).intValue();
            int newPoints = Math.max(0, (customer.getLoyaltyPoints() != null ? customer.getLoyaltyPoints() : 0) - pointsToDeduct);
            customer.setLoyaltyPoints(newPoints);
            customerRepository.save(customer);

            return ResponseEntity.ok(Map.of(
                "bill", billRepository.save(bill),
                "message", "Refund processed successfully"
            ));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── GET revenue stats for dashboard ──────────────────────────────────────
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(Map.of(
            "totalBills",      billRepository.count(),
            "unpaidBills",     billRepository.countByStatus(BillStatus.unpaid),
            "paidBills",       billRepository.countByStatus(BillStatus.paid),
            "refundedBills",   billRepository.countByStatus(BillStatus.refunded),
            "totalRevenue",    billRepository.totalRevenue(),
            "revenueThisMonth",billRepository.revenueThisMonth()
        ));
    }
}
