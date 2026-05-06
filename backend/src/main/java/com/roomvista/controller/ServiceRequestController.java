package com.roomvista.controller;

import com.roomvista.entity.*;
import com.roomvista.entity.ServiceRequest.ServiceStatus;
import com.roomvista.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/service-requests")
@CrossOrigin(origins = "*")
public class ServiceRequestController {

    @Autowired private ServiceRequestRepository serviceRequestRepository;
    @Autowired private CustomerRepository        customerRepository;
    @Autowired private StaffRepository           staffRepository;
    @Autowired private ReservationRepository     reservationRepository;

    @GetMapping
    public List<ServiceRequest> getAll(@RequestParam(required = false) String status) {
        if (status != null) {
            try { return serviceRequestRepository.findByStatus(ServiceStatus.valueOf(status)); }
            catch (IllegalArgumentException ignored) {}
        }
        return serviceRequestRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceRequest> getById(@PathVariable Long id) {
        return serviceRequestRepository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // POST: { customerId, reservationId(opt), staffId(opt), serviceType, notes }
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        try {
            Long customerId = Long.parseLong(body.get("customerId").toString());
            var customerOpt = customerRepository.findById(customerId);
            if (customerOpt.isEmpty())
                return ResponseEntity.badRequest().body(Map.of("message", "Customer not found"));

            ServiceRequest sr = new ServiceRequest();
            sr.setCustomer(customerOpt.get());
            sr.setServiceType(body.get("serviceType").toString());
            sr.setNotes(body.containsKey("notes") ? body.get("notes").toString() : "");
            sr.setRequestedAt(LocalDateTime.now());
            sr.setStatus(ServiceStatus.pending);

            if (body.containsKey("staffId") && body.get("staffId") != null)
                staffRepository.findById(Long.parseLong(body.get("staffId").toString())).ifPresent(sr::setAssignedStaff);

            if (body.containsKey("reservationId") && body.get("reservationId") != null)
                reservationRepository.findById(Long.parseLong(body.get("reservationId").toString())).ifPresent(sr::setReservation);

            return ResponseEntity.ok(serviceRequestRepository.save(sr));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    // PATCH status: pending → in_progress → completed
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return serviceRequestRepository.findById(id).map(sr -> {
            try {
                ServiceStatus newStatus = ServiceStatus.valueOf(body.get("status"));
                sr.setStatus(newStatus);
                if (newStatus == ServiceStatus.completed) sr.setCompletedAt(LocalDateTime.now());
                return ResponseEntity.ok(serviceRequestRepository.save(sr));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body(Map.of("message", "Use: pending, in_progress, completed, cancelled"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH assign staff
    @PatchMapping("/{id}/assign")
    public ResponseEntity<?> assignStaff(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return serviceRequestRepository.findById(id).map(sr -> {
            Long staffId = Long.parseLong(body.get("staffId").toString());
            staffRepository.findById(staffId).ifPresent(sr::setAssignedStaff);
            sr.setStatus(ServiceStatus.in_progress);
            return ResponseEntity.ok(serviceRequestRepository.save(sr));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!serviceRequestRepository.existsById(id)) return ResponseEntity.notFound().build();
        serviceRequestRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Request deleted"));
    }

    @GetMapping("/stats")
    public Map<String, Long> stats() {
        return Map.of(
            "total",       serviceRequestRepository.count(),
            "pending",     serviceRequestRepository.countByStatus(ServiceStatus.pending),
            "in_progress", serviceRequestRepository.countByStatus(ServiceStatus.in_progress),
            "completed",   serviceRequestRepository.countByStatus(ServiceStatus.completed)
        );
    }
}