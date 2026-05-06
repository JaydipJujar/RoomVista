package com.roomvista.controller;

import com.roomvista.entity.Staff;
import com.roomvista.entity.Staff.StaffStatus;
import com.roomvista.repository.StaffRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "*")
public class StaffController {

    @Autowired
    private StaffRepository staffRepository;

    // GET all staff (optional filter by department or status)
    @GetMapping
    public List<Staff> getAll(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String status) {
        if (department != null) return staffRepository.findByDepartment(department);
        if (status != null) {
            try { return staffRepository.findByStatus(StaffStatus.valueOf(status)); }
            catch (IllegalArgumentException ignored) {}
        }
        return staffRepository.findAll();
    }

    // GET single staff member
    @GetMapping("/{id}")
    public ResponseEntity<Staff> getById(@PathVariable Long id) {
        return staffRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create staff member
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Staff staff) {
        if (staffRepository.findByEmail(staff.getEmail()).isPresent())
            return ResponseEntity.badRequest().body(Map.of("message", "Email already registered"));
        return ResponseEntity.ok(staffRepository.save(staff));
    }

    // PUT update staff member
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Staff updated) {
        return staffRepository.findById(id).map(s -> {
            s.setName(updated.getName());
            s.setPhone(updated.getPhone());
            s.setPosition(updated.getPosition());
            s.setDepartment(updated.getDepartment());
            s.setSalary(updated.getSalary());
            s.setStatus(updated.getStatus());
            return ResponseEntity.ok(staffRepository.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH update status only
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return staffRepository.findById(id).map(s -> {
            try {
                s.setStatus(StaffStatus.valueOf(body.get("status")));
                return ResponseEntity.ok(staffRepository.save(s));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Invalid status. Use: active, on_leave, inactive"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE staff member
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!staffRepository.existsById(id)) return ResponseEntity.notFound().build();
        staffRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Staff member removed"));
    }

    // GET stats
    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        return Map.of(
            "total",    staffRepository.count(),
            "active",   staffRepository.countByStatus(StaffStatus.active),
            "on_leave", staffRepository.countByStatus(StaffStatus.on_leave),
            "inactive", staffRepository.countByStatus(StaffStatus.inactive)
        );
    }
}
