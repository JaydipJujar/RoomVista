package com.roomvista.controller;

import com.roomvista.entity.Customer;
import com.roomvista.entity.Feedback;
import com.roomvista.entity.Feedback.FeedbackStatus;
import com.roomvista.repository.CustomerRepository;
import com.roomvista.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {

    @Autowired private FeedbackRepository  feedbackRepository;
    @Autowired private CustomerRepository  customerRepository;

    // GET all feedback (optional filters)
    @GetMapping
    public List<Feedback> getAll(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Integer rating) {
        if (status   != null) { try { return feedbackRepository.findByStatus(FeedbackStatus.valueOf(status)); } catch (Exception ignored) {} }
        if (category != null) return feedbackRepository.findByCategory(category);
        if (rating   != null) return feedbackRepository.findByRating(rating);
        return feedbackRepository.findAll();
    }

    // GET single feedback
    @GetMapping("/{id}")
    public ResponseEntity<Feedback> getById(@PathVariable Long id) {
        return feedbackRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST submit feedback
    // Body: { customerId, rating (1-5), category, comments }
    @PostMapping
    public ResponseEntity<?> submit(@RequestBody Map<String, Object> body) {
        try {
            Long customerId = Long.parseLong(body.get("customerId").toString());
            int  rating     = Integer.parseInt(body.get("rating").toString());
            String category = body.get("category").toString();
            String comments = body.containsKey("comments") ? body.get("comments").toString() : "";

            if (rating < 1 || rating > 5)
                return ResponseEntity.badRequest().body(Map.of("message", "Rating must be between 1 and 5"));

            Optional<Customer> customerOpt = customerRepository.findById(customerId);
            if (customerOpt.isEmpty())
                return ResponseEntity.badRequest().body(Map.of("message", "Customer ID " + customerId + " not found"));

            Feedback fb = new Feedback();
            fb.setCustomer(customerOpt.get());
            fb.setRating(rating);
            fb.setCategory(category);
            fb.setComments(comments);
            fb.setFeedbackDate(LocalDate.now());
            fb.setStatus(FeedbackStatus.pending);

            return ResponseEntity.ok(feedbackRepository.save(fb));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid request: " + e.getMessage()));
        }
    }

    // PATCH update status (pending → reviewed → resolved)
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return feedbackRepository.findById(id).map(fb -> {
            try {
                fb.setStatus(FeedbackStatus.valueOf(body.get("status")));
                return ResponseEntity.ok(feedbackRepository.save(fb));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Use: pending, reviewed, resolved"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH add management response
    @PatchMapping("/{id}/respond")
    public ResponseEntity<?> respond(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return feedbackRepository.findById(id).map(fb -> {
            fb.setManagementResponse(body.get("response"));
            fb.setStatus(FeedbackStatus.resolved);
            return ResponseEntity.ok(feedbackRepository.save(fb));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE feedback
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!feedbackRepository.existsById(id)) return ResponseEntity.notFound().build();
        feedbackRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Feedback deleted"));
    }

    // GET analytics stats
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Double avg = feedbackRepository.averageRating();
        return Map.of(
            "total",           feedbackRepository.count(),
            "pending",         feedbackRepository.countByStatus(FeedbackStatus.pending),
            "reviewed",        feedbackRepository.countByStatus(FeedbackStatus.reviewed),
            "resolved",        feedbackRepository.countByStatus(FeedbackStatus.resolved),
            "averageRating",   avg != null ? Math.round(avg * 10.0) / 10.0 : 0.0,
            "avgRoom",         roundAvg(feedbackRepository.averageRatingByCategory("Room")),
            "avgRestaurant",   roundAvg(feedbackRepository.averageRatingByCategory("Restaurant")),
            "avgStaff",        roundAvg(feedbackRepository.averageRatingByCategory("Staff"))
        );
    }

    private double roundAvg(Double val) {
        return val != null ? Math.round(val * 10.0) / 10.0 : 0.0;
    }
}
