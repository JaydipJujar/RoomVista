package com.roomvista.controller;

import com.roomvista.entity.User;
import com.roomvista.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // ── REGISTER ──────────────────────────────────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Email already registered. Please sign in instead."));
        }
        // Default role is CUSTOMER unless explicitly set to ADMIN
        if (user.getRole() == null || user.getRole().isBlank()) {
            user.setRole("CUSTOMER");
        }
        User saved = userRepository.save(user);
        return ResponseEntity.ok(Map.of(
            "message", "Account created successfully",
            "userId",  saved.getId(),
            "name",    saved.getName(),
            "role",    saved.getRole()
        ));
    }

    // ── LOGIN ─────────────────────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email    = credentials.get("email");
        String password = credentials.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty() || !userOpt.get().getPassword().equals(password)) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Invalid email or password. Please try again."));
        }

        User user = userOpt.get();
        return ResponseEntity.ok(Map.of(
            "message", "Login successful",
            "userId",  user.getId(),
            "name",    user.getName(),
            "email",   user.getEmail(),
            "role",    user.getRole()
        ));
    }

    // ── FORGOT PASSWORD ───────────────────────────────────────────────────────
    // For college project — just confirms if email exists
    // In production you would send an actual reset email
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        Optional<User> userOpt = userRepository.findByEmail(email);

        // Always return same message for security (don't reveal if email exists)
        return ResponseEntity.ok(Map.of(
            "message", "If this email is registered, reset instructions have been sent."
        ));
    }

    // ── MAKE ADMIN ────────────────────────────────────────────────────────────
    // Use this once to make yourself admin:
    // POST /api/auth/make-admin  body: { "email": "your@email.com", "secretKey": "roomvista2026" }
    @PostMapping("/make-admin")
    public ResponseEntity<?> makeAdmin(@RequestBody Map<String, String> body) {
        String secretKey = body.get("secretKey");
        if (!"roomvista2026".equals(secretKey)) {
            return ResponseEntity.status(403).body(Map.of("message", "Invalid secret key"));
        }
        String email = body.get("email");
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "User not found"));
        }
        User user = userOpt.get();
        user.setRole("ADMIN");
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", user.getName() + " is now an ADMIN"));
    }
}