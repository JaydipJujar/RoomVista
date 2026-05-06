package com.roomvista.controller;

import com.roomvista.entity.Room;
import com.roomvista.entity.Room.RoomStatus;
import com.roomvista.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin(origins = "*")
public class RoomController {

    @Autowired
    private RoomRepository roomRepository;

    // ── GET all rooms (optionally filter by status) ──────────────────────────
    // Usage: GET /api/rooms  OR  GET /api/rooms?status=available
    @GetMapping
    public List<Room> getAllRooms(@RequestParam(required = false) String status) {
        if (status != null) {
            try {
                RoomStatus roomStatus = RoomStatus.valueOf(status);
                return roomRepository.findByStatus(roomStatus);
            } catch (IllegalArgumentException e) {
                return roomRepository.findAll();
            }
        }
        return roomRepository.findAll();
    }

    // ── GET single room ───────────────────────────────────────────────────────
    @GetMapping("/{id}")
    public ResponseEntity<Room> getRoomById(@PathVariable Long id) {
        return roomRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ── POST create new room ──────────────────────────────────────────────────
    @PostMapping
    public ResponseEntity<?> createRoom(@RequestBody Room room) {
        // Check for duplicate room number
        if (roomRepository.findByRoomNumber(room.getRoomNumber()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Room number " + room.getRoomNumber() + " already exists"));
        }
        Room saved = roomRepository.save(room);
        return ResponseEntity.ok(saved);
    }

    // ── PUT update room ───────────────────────────────────────────────────────
    @PutMapping("/{id}")
    public ResponseEntity<?> updateRoom(@PathVariable Long id, @RequestBody Room updatedRoom) {
        return roomRepository.findById(id).map(room -> {
            room.setRoomNumber(updatedRoom.getRoomNumber());
            room.setRoomType(updatedRoom.getRoomType());
            room.setPricePerNight(updatedRoom.getPricePerNight());
            room.setCapacity(updatedRoom.getCapacity());
            room.setStatus(updatedRoom.getStatus());
            room.setAmenities(updatedRoom.getAmenities());
            return ResponseEntity.ok(roomRepository.save(room));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── PATCH update only status ──────────────────────────────────────────────
    // Usage: PATCH /api/rooms/1/status  body: { "status": "occupied" }
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateRoomStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return roomRepository.findById(id).map(room -> {
            try {
                room.setStatus(RoomStatus.valueOf(body.get("status")));
                return ResponseEntity.ok(roomRepository.save(room));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Invalid status. Use: available, occupied, maintenance"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // ── DELETE room ───────────────────────────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id) {
        if (!roomRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        roomRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Room deleted successfully"));
    }

    // ── GET dashboard stats ───────────────────────────────────────────────────
    // Usage: GET /api/rooms/stats
    @GetMapping("/stats")
    public Map<String, Long> getRoomStats() {
        return Map.of(
            "total",       roomRepository.count(),
            "available",   roomRepository.countByStatus(RoomStatus.available),
            "occupied",    roomRepository.countByStatus(RoomStatus.occupied),
            "maintenance", roomRepository.countByStatus(RoomStatus.maintenance)
        );
    }
}