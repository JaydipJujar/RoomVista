package com.roomvista.controller;

import com.roomvista.entity.FoodItem;
import com.roomvista.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/food-items")
@CrossOrigin(origins = "*")
public class FoodItemController {

    @Autowired
    private FoodItemRepository foodItemRepository;

    // GET all food items (or only available ones)
    @GetMapping
    public List<FoodItem> getAll(@RequestParam(required = false) Boolean available) {
        if (Boolean.TRUE.equals(available)) return foodItemRepository.findByAvailableTrue();
        return foodItemRepository.findAll();
    }

    // GET by category
    @GetMapping("/category/{category}")
    public List<FoodItem> getByCategory(@PathVariable String category) {
        return foodItemRepository.findByCategory(category);
    }

    // GET single item
    @GetMapping("/{id}")
    public ResponseEntity<FoodItem> getById(@PathVariable Long id) {
        return foodItemRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create food item
    @PostMapping
    public ResponseEntity<?> create(@RequestBody FoodItem item) {
        FoodItem saved = foodItemRepository.save(item);
        return ResponseEntity.ok(saved);
    }

    // PUT update food item
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody FoodItem updated) {
        return foodItemRepository.findById(id).map(item -> {
            item.setName(updated.getName());
            item.setDescription(updated.getDescription());
            item.setPrice(updated.getPrice());
            item.setCategory(updated.getCategory());
            item.setType(updated.getType());
            item.setAvailable(updated.getAvailable());
            return ResponseEntity.ok(foodItemRepository.save(item));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH toggle availability
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<?> toggleAvailability(@PathVariable Long id) {
        return foodItemRepository.findById(id).map(item -> {
            item.setAvailable(!item.getAvailable());
            return ResponseEntity.ok(foodItemRepository.save(item));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE food item
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!foodItemRepository.existsById(id)) return ResponseEntity.notFound().build();
        foodItemRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Food item deleted"));
    }
}
