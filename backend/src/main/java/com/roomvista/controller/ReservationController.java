package com.roomvista.controller;

import com.roomvista.entity.Reservation;
import com.roomvista.entity.Reservation.ReservationStatus;
import com.roomvista.entity.Room;
import com.roomvista.entity.Customer;
import com.roomvista.repository.ReservationRepository;
import com.roomvista.repository.RoomRepository;
import com.roomvista.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*")
public class ReservationController {

    @Autowired private ReservationRepository reservationRepository;
    @Autowired private RoomRepository roomRepository;
    @Autowired private CustomerRepository customerRepository;

    // ── GET all reservations (optional filter by status) ─────────────────────
    @GetMapping
    public List<Reservation> getAll(@RequestParam(required = false) String status) {
        if (status != null) {
            try {
                return reservationRepository.findByStatus(ReservationStatus.valueOf(status));
            } catch (IllegalArgumentException ignored) {}
        }
        return reservationRepository.findAll();
    }

    // ── GET single reservation ────────────────────────────────────────────────
    @GetMapping("/{id}")
    public ResponseEntity<Reservation> getById(@PathVariable Long id) {
        return reservationRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ── GET reservations by customer ──────────────────────────────────────────
    @GetMapping("/customer/{customerId}")
    public List<Reservation> getByCustomer(@PathVariable Long customerId) {
        return reservationRepository.findByCustomerId(customerId);
    }

    // ── POST create reservation ───────────────────────────────────────────────
    // Request body: { customerId, roomId, checkInDate, checkOutDate, specialRequests }
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        try {
            Long customerId  = Long.parseLong(body.get("customerId").toString());
            Long roomId      = Long.parseLong(body.get("roomId").toString());
            LocalDate checkIn  = LocalDate.parse(body.get("checkInDate").toString());
            LocalDate checkOut = LocalDate.parse(body.get("checkOutDate").toString());
            String notes = body.containsKey("specialRequests") ? body.get("specialRequests").toString() : "";

            // Validate dates
            if (!checkOut.isAfter(checkIn)) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Check-out date must be after check-in date"));
            }
            if (checkIn.isBefore(LocalDate.now())) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Check-in date cannot be in the past"));
            }

            // Check customer exists
            Optional<Customer> customerOpt = customerRepository.findById(customerId);
            if (customerOpt.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Customer ID " + customerId + " not found"));
            }

            // Check room exists
            Optional<Room> roomOpt = roomRepository.findById(roomId);
            if (roomOpt.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Room ID " + roomId + " not found"));
            }

            Room room = roomOpt.get();

            // Check room is not maintenance
            if (room.getStatus() == Room.RoomStatus.maintenance) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Room " + room.getRoomNumber() + " is under maintenance"));
            }

            // Check for date conflicts (double-booking prevention)
            if (reservationRepository.isRoomBooked(roomId, checkIn, checkOut)) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Room " + room.getRoomNumber() +
                                " is already booked for those dates. Please choose different dates or another room."));
            }

            // Auto-calculate total price (nights × price per night)
            long nights = ChronoUnit.DAYS.between(checkIn, checkOut);
            BigDecimal totalPrice = room.getPricePerNight().multiply(BigDecimal.valueOf(nights));

            Reservation reservation = new Reservation();
            reservation.setCustomer(customerOpt.get());
            reservation.setRoom(room);
            reservation.setCheckInDate(checkIn);
            reservation.setCheckOutDate(checkOut);
            reservation.setTotalPrice(totalPrice);
            reservation.setStatus(ReservationStatus.booked);
            reservation.setSpecialRequests(notes);

            // Mark room as occupied
            room.setStatus(Room.RoomStatus.occupied);
            roomRepository.save(room);

            Reservation saved = reservationRepository.save(reservation);
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid request: " + e.getMessage()));
        }
    }

    // ── PATCH check-in ────────────────────────────────────────────────────────
    @PatchMapping("/{id}/checkin")
    public ResponseEntity<?> checkIn(@PathVariable Long id) {
        return reservationRepository.findById(id).map(r -> {
            if (r.getStatus() != ReservationStatus.booked) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Only 'booked' reservations can be checked in"));
            }
            r.setStatus(ReservationStatus.checked_in);
            r.getRoom().setStatus(Room.RoomStatus.occupied);
            roomRepository.save(r.getRoom());
            return ResponseEntity.ok(reservationRepository.save(r));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── PATCH check-out ───────────────────────────────────────────────────────
    @PatchMapping("/{id}/checkout")
    public ResponseEntity<?> checkOut(@PathVariable Long id) {
        return reservationRepository.findById(id).map(r -> {
            if (r.getStatus() != ReservationStatus.checked_in) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Only 'checked_in' reservations can be checked out"));
            }
            r.setStatus(ReservationStatus.checked_out);
            // Mark room as available again
            r.getRoom().setStatus(Room.RoomStatus.available);
            roomRepository.save(r.getRoom());
            return ResponseEntity.ok(reservationRepository.save(r));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── PATCH cancel ──────────────────────────────────────────────────────────
    @PatchMapping("/{id}/cancel")
    public ResponseEntity<?> cancel(@PathVariable Long id) {
        return reservationRepository.findById(id).map(r -> {
            if (r.getStatus() == ReservationStatus.checked_out) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Cannot cancel a completed reservation"));
            }
            r.setStatus(ReservationStatus.cancelled);
            // Free the room
            r.getRoom().setStatus(Room.RoomStatus.available);
            roomRepository.save(r.getRoom());
            return ResponseEntity.ok(reservationRepository.save(r));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── DELETE reservation ────────────────────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        return reservationRepository.findById(id).map(r -> {
            // Free the room if it was occupied by this reservation
            if (r.getStatus() == ReservationStatus.booked || r.getStatus() == ReservationStatus.checked_in) {
                r.getRoom().setStatus(Room.RoomStatus.available);
                roomRepository.save(r.getRoom());
            }
            reservationRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Reservation deleted"));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── GET stats for dashboard ───────────────────────────────────────────────
    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        return Map.of(
            "total",       reservationRepository.count(),
            "booked",      reservationRepository.countByStatus(ReservationStatus.booked),
            "checked_in",  reservationRepository.countByStatus(ReservationStatus.checked_in),
            "checked_out", reservationRepository.countByStatus(ReservationStatus.checked_out),
            "cancelled",   reservationRepository.countByStatus(ReservationStatus.cancelled)
        );
    }
}