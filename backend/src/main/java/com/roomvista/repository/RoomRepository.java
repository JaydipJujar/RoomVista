package com.roomvista.repository;

import com.roomvista.entity.Room;
import com.roomvista.entity.Room.RoomStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {

    // Find all rooms by status (e.g. all available rooms)
    List<Room> findByStatus(RoomStatus status);

    // Find room by room number
    Optional<Room> findByRoomNumber(String roomNumber);

    // Find all rooms of a certain type
    List<Room> findByRoomType(String roomType);

    // Count available rooms
    long countByStatus(RoomStatus status);
}
