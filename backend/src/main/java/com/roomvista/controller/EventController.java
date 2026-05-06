package com.roomvista.controller;

import com.roomvista.entity.*;
import com.roomvista.entity.Event.EventStatus;
import com.roomvista.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "*")
public class EventController {

    @Autowired private EventRepository    eventRepository;
    @Autowired private CustomerRepository customerRepository;
    @Autowired private StaffRepository    staffRepository;

    // GET all events (optional status filter)
    @GetMapping
    public List<Event> getAll(@RequestParam(required = false) String status) {
        if (status != null) {
            try { return eventRepository.findByStatus(EventStatus.valueOf(status)); }
            catch (IllegalArgumentException ignored) {}
        }
        return eventRepository.findAll();
    }

    // GET single event
    @GetMapping("/{id}")
    public ResponseEntity<Event> getById(@PathVariable Long id) {
        return eventRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create event
    // Body: { customerId, staffId(optional), eventName, eventDate, startTime,
    //         endTime, location, eventType, guestCount, eventPrice, services, notes }
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        try {
            Long customerId = Long.parseLong(body.get("customerId").toString());
            Optional<Customer> customerOpt = customerRepository.findById(customerId);
            if (customerOpt.isEmpty())
                return ResponseEntity.badRequest().body(Map.of("message", "Customer ID " + customerId + " not found"));

            Event event = new Event();
            event.setCustomer(customerOpt.get());
            event.setEventName(body.get("eventName").toString());
            event.setEventDate(LocalDate.parse(body.get("eventDate").toString()));
            event.setStartTime(LocalTime.parse(body.get("startTime").toString()));
            event.setEndTime(LocalTime.parse(body.get("endTime").toString()));
            event.setLocation(body.get("location").toString());
            event.setEventType(body.get("eventType").toString());
            event.setGuestCount(Integer.parseInt(body.get("guestCount").toString()));
            event.setEventPrice(new BigDecimal(body.get("eventPrice").toString()));
            event.setServices(body.containsKey("services") ? body.get("services").toString() : "");
            event.setNotes(body.containsKey("notes")    ? body.get("notes").toString()    : "");
            event.setStatus(EventStatus.planned);

            // Optional staff assignment
            if (body.containsKey("staffId") && body.get("staffId") != null) {
                Long staffId = Long.parseLong(body.get("staffId").toString());
                staffRepository.findById(staffId).ifPresent(event::setAssignedStaff);
            }

            return ResponseEntity.ok(eventRepository.save(event));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid request: " + e.getMessage()));
        }
    }

    // PUT update event
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return eventRepository.findById(id).map(event -> {
            try {
                if (body.containsKey("eventName"))  event.setEventName(body.get("eventName").toString());
                if (body.containsKey("eventDate"))  event.setEventDate(LocalDate.parse(body.get("eventDate").toString()));
                if (body.containsKey("startTime"))  event.setStartTime(LocalTime.parse(body.get("startTime").toString()));
                if (body.containsKey("endTime"))    event.setEndTime(LocalTime.parse(body.get("endTime").toString()));
                if (body.containsKey("location"))   event.setLocation(body.get("location").toString());
                if (body.containsKey("guestCount")) event.setGuestCount(Integer.parseInt(body.get("guestCount").toString()));
                if (body.containsKey("eventPrice")) event.setEventPrice(new BigDecimal(body.get("eventPrice").toString()));
                if (body.containsKey("services"))   event.setServices(body.get("services").toString());
                if (body.containsKey("notes"))      event.setNotes(body.get("notes").toString());
                if (body.containsKey("staffId") && body.get("staffId") != null) {
                    Long staffId = Long.parseLong(body.get("staffId").toString());
                    staffRepository.findById(staffId).ifPresent(event::setAssignedStaff);
                }
                return ResponseEntity.ok(eventRepository.save(event));
            } catch (Exception e) {
                return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH update status
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return eventRepository.findById(id).map(event -> {
            try {
                event.setStatus(EventStatus.valueOf(body.get("status")));
                return ResponseEntity.ok(eventRepository.save(event));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Use: planned, confirmed, ongoing, completed, cancelled"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE event
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!eventRepository.existsById(id)) return ResponseEntity.notFound().build();
        eventRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Event deleted"));
    }

    // GET stats
    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        return Map.of(
            "total",     eventRepository.count(),
            "planned",   eventRepository.countByStatus(EventStatus.planned),
            "confirmed", eventRepository.countByStatus(EventStatus.confirmed),
            "completed", eventRepository.countByStatus(EventStatus.completed),
            "cancelled", eventRepository.countByStatus(EventStatus.cancelled)
        );
    }
}
