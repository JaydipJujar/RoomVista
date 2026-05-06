package com.roomvista.controller;

import com.roomvista.entity.Bill.BillStatus;
import com.roomvista.entity.Reservation.ReservationStatus;
import com.roomvista.entity.Room.RoomStatus;
import com.roomvista.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportsController {

    @Autowired private RoomRepository        roomRepository;
    @Autowired private ReservationRepository reservationRepository;
    @Autowired private OrderRepository       orderRepository;
    @Autowired private BillRepository        billRepository;
    @Autowired private CustomerRepository    customerRepository;
    @Autowired private StaffRepository       staffRepository;
    @Autowired private FeedbackRepository    feedbackRepository;
    @Autowired private EventRepository       eventRepository;
    @Autowired private InventoryRepository   inventoryRepository;
    @Autowired private ServiceRequestRepository serviceRequestRepository;

    // Full summary for the reports page
    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        Double avgRating = feedbackRepository.averageRating();

        return Map.of(
            "rooms", Map.of(
                "total",       roomRepository.count(),
                "available",   roomRepository.countByStatus(RoomStatus.available),
                "occupied",    roomRepository.countByStatus(RoomStatus.occupied),
                "maintenance", roomRepository.countByStatus(RoomStatus.maintenance)
            ),
            "reservations", Map.of(
                "total",      reservationRepository.count(),
                "active",     reservationRepository.countByStatus(ReservationStatus.checked_in),
                "booked",     reservationRepository.countByStatus(ReservationStatus.booked),
                "cancelled",  reservationRepository.countByStatus(ReservationStatus.cancelled)
            ),
            "billing", Map.of(
                "totalRevenue",     billRepository.totalRevenue(),
                "revenueThisMonth", billRepository.revenueThisMonth(),
                "unpaidBills",      billRepository.countByStatus(BillStatus.unpaid),
                "paidBills",        billRepository.countByStatus(BillStatus.paid)
            ),
            "restaurant", Map.of(
                "totalOrders",  orderRepository.count(),
                "pendingOrders",orderRepository.countByStatus(com.roomvista.entity.Order.OrderStatus.pending)
            ),
            "customers", Map.of(
                "total",          customerRepository.count(),
                "loyaltyMembers", customerRepository.findByLoyaltyPointsGreaterThanEqual(100).size()
            ),
            "staff", Map.of(
                "total",  staffRepository.count(),
                "active", staffRepository.countByStatus(com.roomvista.entity.Staff.StaffStatus.active)
            ),
            "feedback", Map.of(
                "total",         feedbackRepository.count(),
                "averageRating", avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0,
                "pending",       feedbackRepository.countByStatus(com.roomvista.entity.Feedback.FeedbackStatus.pending)
            ),
            "inventory", Map.of(
                "totalItems",    inventoryRepository.count(),
                "lowStockCount", inventoryRepository.findLowStockItems().size()
            ),
            "events", Map.of(
                "total",     eventRepository.count(),
                "upcoming",  eventRepository.countByStatus(com.roomvista.entity.Event.EventStatus.confirmed)
            ),
            "serviceRequests", Map.of(
                "total",      serviceRequestRepository.count(),
                "pending",    serviceRequestRepository.countByStatus(com.roomvista.entity.ServiceRequest.ServiceStatus.pending)
            )
        );
    }
}