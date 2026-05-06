package com.roomvista.controller;

import com.roomvista.entity.Inventory;
import com.roomvista.repository.InventoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "*")
public class InventoryController {

    @Autowired private InventoryRepository inventoryRepository;

    @GetMapping
    public List<Inventory> getAll(@RequestParam(required = false) String category) {
        if (category != null) return inventoryRepository.findByCategory(category);
        return inventoryRepository.findAll();
    }

    @GetMapping("/low-stock")
    public List<Inventory> getLowStock() {
        return inventoryRepository.findLowStockItems();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Inventory> getById(@PathVariable Long id) {
        return inventoryRepository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Inventory item) {
        item.setLastRestocked(LocalDateTime.now());
        return ResponseEntity.ok(inventoryRepository.save(item));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Inventory updated) {
        return inventoryRepository.findById(id).map(item -> {
            item.setItemName(updated.getItemName());
            item.setCategory(updated.getCategory());
            item.setQuantity(updated.getQuantity());
            item.setMinThreshold(updated.getMinThreshold());
            item.setUnit(updated.getUnit());
            item.setUnitPrice(updated.getUnitPrice());
            item.setSupplier(updated.getSupplier());
            item.setNotes(updated.getNotes());
            return ResponseEntity.ok(inventoryRepository.save(item));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH restock: just add quantity
    @PatchMapping("/{id}/restock")
    public ResponseEntity<?> restock(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return inventoryRepository.findById(id).map(item -> {
            int addQty = Integer.parseInt(body.get("quantity").toString());
            item.setQuantity(item.getQuantity() + addQty);
            item.setLastRestocked(LocalDateTime.now());
            return ResponseEntity.ok(inventoryRepository.save(item));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!inventoryRepository.existsById(id)) return ResponseEntity.notFound().build();
        inventoryRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Item deleted"));
    }

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        List<Inventory> lowStock = inventoryRepository.findLowStockItems();
        BigDecimal totalValue = inventoryRepository.findAll().stream()
            .map(i -> i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
            .reduce(BigDecimal.ZERO, BigDecimal::add);
        return Map.of(
            "totalItems",    inventoryRepository.count(),
            "lowStockCount", lowStock.size(),
            "totalValue",    totalValue
        );
    }
}
