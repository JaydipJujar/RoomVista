package com.roomvista.controller;

import com.roomvista.entity.*;
import com.roomvista.entity.Order.OrderStatus;
import com.roomvista.entity.Order.OrderType;
import com.roomvista.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired private OrderRepository       orderRepository;
    @Autowired private CustomerRepository    customerRepository;
    @Autowired private FoodItemRepository    foodItemRepository;
    @Autowired private DiningTableRepository tableRepository;
    @Autowired private ReservationRepository reservationRepository;

    // ── GET all orders (optional status filter) ───────────────────────────────
    @GetMapping
    public List<Order> getAll(@RequestParam(required = false) String status) {
        if (status != null) {
            try { return orderRepository.findByStatus(OrderStatus.valueOf(status)); }
            catch (IllegalArgumentException ignored) {}
        }
        return orderRepository.findAll();
    }

    // ── GET single order ──────────────────────────────────────────────────────
    @GetMapping("/{id}")
    public ResponseEntity<Order> getById(@PathVariable Long id) {
        return orderRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ── POST place a new order ────────────────────────────────────────────────
    // Request body:
    // {
    //   "customerId": 1,
    //   "orderType": "dine_in",          // or "room_service"
    //   "tableId": 2,                    // required for dine_in
    //   "reservationId": null,           // required for room_service
    //   "notes": "no onions",
    //   "items": [
    //     { "foodItemId": 1, "quantity": 2 },
    //     { "foodItemId": 3, "quantity": 1 }
    //   ]
    // }
    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody Map<String, Object> body) {
        try {
            Long customerId = Long.parseLong(body.get("customerId").toString());
            String orderTypeStr = body.get("orderType") != null ? body.get("orderType").toString() : "dine_in";
            String notes = body.containsKey("notes") ? body.get("notes").toString() : "";

            // Validate customer
            Optional<Customer> customerOpt = customerRepository.findById(customerId);
            if (customerOpt.isEmpty())
                return ResponseEntity.badRequest().body(Map.of("message", "Customer ID " + customerId + " not found"));

            Order order = new Order();
            order.setCustomer(customerOpt.get());
            order.setOrderDate(LocalDateTime.now());
            order.setNotes(notes);
            order.setStatus(OrderStatus.pending);

            OrderType orderType = OrderType.valueOf(orderTypeStr);
            order.setOrderType(orderType);

            // Attach table for dine-in
            if (orderType == OrderType.dine_in) {
                Long tableId = Long.parseLong(body.get("tableId").toString());
                Optional<DiningTable> tableOpt = tableRepository.findById(tableId);
                if (tableOpt.isEmpty())
                    return ResponseEntity.badRequest().body(Map.of("message", "Table ID " + tableId + " not found"));
                DiningTable table = tableOpt.get();
                if (table.getStatus() == DiningTable.TableStatus.occupied)
                    return ResponseEntity.badRequest().body(Map.of("message", "Table " + table.getTableNumber() + " is already occupied"));
                table.setStatus(DiningTable.TableStatus.occupied);
                tableRepository.save(table);
                order.setTable(table);
            }

            // Attach reservation for room service
            if (orderType == OrderType.room_service) {
                Long reservationId = Long.parseLong(body.get("reservationId").toString());
                Optional<Reservation> resOpt = reservationRepository.findById(reservationId);
                if (resOpt.isEmpty())
                    return ResponseEntity.badRequest().body(Map.of("message", "Reservation ID " + reservationId + " not found"));
                order.setReservation(resOpt.get());
            }

            // Process order items
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> itemsData = (List<Map<String, Object>>) body.get("items");
            if (itemsData == null || itemsData.isEmpty())
                return ResponseEntity.badRequest().body(Map.of("message", "Order must have at least one item"));

            List<OrderItem> orderItems = new ArrayList<>();
            BigDecimal total = BigDecimal.ZERO;

            for (Map<String, Object> itemData : itemsData) {
                Long foodItemId = Long.parseLong(itemData.get("foodItemId").toString());
                int quantity    = Integer.parseInt(itemData.get("quantity").toString());

                Optional<FoodItem> foodOpt = foodItemRepository.findById(foodItemId);
                if (foodOpt.isEmpty())
                    return ResponseEntity.badRequest().body(Map.of("message", "Food item ID " + foodItemId + " not found"));

                FoodItem food = foodOpt.get();
                if (!food.getAvailable())
                    return ResponseEntity.badRequest().body(Map.of("message", food.getName() + " is currently unavailable"));

                OrderItem oi = new OrderItem();
                oi.setOrder(order);
                oi.setFoodItem(food);
                oi.setQuantity(quantity);
                oi.setUnitPrice(food.getPrice());
                orderItems.add(oi);

                total = total.add(food.getPrice().multiply(BigDecimal.valueOf(quantity)));
            }

            order.setTotalAmount(total);
            order.setItems(orderItems);

            Order saved = orderRepository.save(order);
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid request: " + e.getMessage()));
        }
    }

    // ── PATCH update order status ─────────────────────────────────────────────
    // Valid transitions: pending → preparing → ready → served
    //                    any     → cancelled
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return orderRepository.findById(id).map(order -> {
            try {
                OrderStatus newStatus = OrderStatus.valueOf(body.get("status"));
                order.setStatus(newStatus);

                // Free the table when order is served or cancelled
                if ((newStatus == OrderStatus.served || newStatus == OrderStatus.cancelled)
                        && order.getTable() != null) {
                    order.getTable().setStatus(DiningTable.TableStatus.available);
                    tableRepository.save(order.getTable());
                }

                return ResponseEntity.ok(orderRepository.save(order));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Invalid status. Use: pending, preparing, ready, served, cancelled"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── DELETE order ──────────────────────────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        return orderRepository.findById(id).map(order -> {
            // Free the table if order is being deleted while active
            if (order.getTable() != null && order.getStatus() != OrderStatus.served) {
                order.getTable().setStatus(DiningTable.TableStatus.available);
                tableRepository.save(order.getTable());
            }
            orderRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Order deleted"));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── GET stats ─────────────────────────────────────────────────────────────
    @GetMapping("/stats")
    public Map<String, Long> stats() {
        return Map.of(
            "total",     orderRepository.count(),
            "pending",   orderRepository.countByStatus(OrderStatus.pending),
            "preparing", orderRepository.countByStatus(OrderStatus.preparing),
            "ready",     orderRepository.countByStatus(OrderStatus.ready),
            "served",    orderRepository.countByStatus(OrderStatus.served)
        );
    }
}
