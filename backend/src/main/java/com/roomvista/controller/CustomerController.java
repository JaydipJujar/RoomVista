package com.roomvista.controller;

import com.roomvista.entity.Customer;
import com.roomvista.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "*")
public class CustomerController {

    @Autowired
    private CustomerRepository customerRepository;

    // GET all customers (optional name search)
    @GetMapping
    public List<Customer> getAll(@RequestParam(required = false) String search) {
        if (search != null && !search.isBlank())
            return customerRepository.findByNameContainingIgnoreCase(search);
        return customerRepository.findAll();
    }

    // GET single customer
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getById(@PathVariable Long id) {
        return customerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create customer
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Customer customer) {
        if (customerRepository.findByEmail(customer.getEmail()).isPresent())
            return ResponseEntity.badRequest().body(Map.of("message", "Email already exists"));
        if (customer.getLoyaltyPoints() == null) customer.setLoyaltyPoints(0);
        return ResponseEntity.ok(customerRepository.save(customer));
    }

    // PUT update customer
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Customer updated) {
        return customerRepository.findById(id).map(c -> {
            c.setName(updated.getName());
            c.setPhone(updated.getPhone());
            c.setAddress(updated.getAddress());
            // Don't overwrite email or loyalty points from update
            return ResponseEntity.ok(customerRepository.save(c));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE customer
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!customerRepository.existsById(id)) return ResponseEntity.notFound().build();
        customerRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Customer deleted"));
    }

    // GET loyalty leaders (customers with 100+ points)
    @GetMapping("/loyalty")
    public List<Customer> getLoyaltyCustomers() {
        return customerRepository.findByLoyaltyPointsGreaterThanEqual(100);
    }

    // GET stats
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        return Map.of(
            "total", customerRepository.count(),
            "loyaltyMembers", customerRepository.findByLoyaltyPointsGreaterThanEqual(100).size()
        );
    }
}
