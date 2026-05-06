package com.roomvista.controller;

import com.roomvista.entity.DiningTable;
import com.roomvista.entity.DiningTable.TableStatus;
import com.roomvista.repository.DiningTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tables")
@CrossOrigin(origins = "*")
public class DiningTableController {

    @Autowired
    private DiningTableRepository tableRepository;

    // GET all tables (optional filter by status)
    @GetMapping
    public List<DiningTable> getAll(@RequestParam(required = false) String status) {
        if (status != null) {
            try { return tableRepository.findByStatus(TableStatus.valueOf(status)); }
            catch (IllegalArgumentException ignored) {}
        }
        return tableRepository.findAll();
    }

    // GET single table
    @GetMapping("/{id}")
    public ResponseEntity<DiningTable> getById(@PathVariable Long id) {
        return tableRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create table
    @PostMapping
    public ResponseEntity<?> create(@RequestBody DiningTable table) {
        if (tableRepository.findByTableNumber(table.getTableNumber()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Table number " + table.getTableNumber() + " already exists"));
        }
        return ResponseEntity.ok(tableRepository.save(table));
    }

    // PUT update table
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody DiningTable updated) {
        return tableRepository.findById(id).map(t -> {
            t.setTableNumber(updated.getTableNumber());
            t.setSeatingCapacity(updated.getSeatingCapacity());
            t.setStatus(updated.getStatus());
            t.setLocation(updated.getLocation());
            return ResponseEntity.ok(tableRepository.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH update status only
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return tableRepository.findById(id).map(t -> {
            try {
                t.setStatus(TableStatus.valueOf(body.get("status")));
                return ResponseEntity.ok(tableRepository.save(t));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Invalid status. Use: available, occupied, reserved"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE table
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!tableRepository.existsById(id)) return ResponseEntity.notFound().build();
        tableRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Table deleted"));
    }

    // GET stats
    @GetMapping("/stats")
    public Map<String, Long> stats() {
        return Map.of(
            "total",    tableRepository.count(),
            "available", tableRepository.countByStatus(TableStatus.available),
            "occupied",  tableRepository.countByStatus(TableStatus.occupied),
            "reserved",  tableRepository.countByStatus(TableStatus.reserved)
        );
    }
}