package com.roomvista.repository;

import com.roomvista.entity.Reservation;
import com.roomvista.entity.Reservation.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    // All reservations for a customer
    List<Reservation> findByCustomerId(Long customerId);

    // All reservations for a room
    List<Reservation> findByRoomId(Long roomId);

    // Filter by status
    List<Reservation> findByStatus(ReservationStatus status);

    // Count by status (for dashboard)
    long countByStatus(ReservationStatus status);

    // Check if a room is already booked for overlapping dates
    // (used to prevent double-booking)
    @Query("SELECT COUNT(r) > 0 FROM Reservation r WHERE r.room.id = :roomId " +
           "AND r.status NOT IN ('checked_out', 'cancelled') " +
           "AND r.checkInDate < :checkOut AND r.checkOutDate > :checkIn")
    boolean isRoomBooked(@Param("roomId") Long roomId,
                         @Param("checkIn") LocalDate checkIn,
                         @Param("checkOut") LocalDate checkOut);

    // Same check but exclude a specific reservation (for edits)
    @Query("SELECT COUNT(r) > 0 FROM Reservation r WHERE r.room.id = :roomId " +
           "AND r.id != :excludeId " +
           "AND r.status NOT IN ('checked_out', 'cancelled') " +
           "AND r.checkInDate < :checkOut AND r.checkOutDate > :checkIn")
    boolean isRoomBookedExcluding(@Param("roomId") Long roomId,
                                  @Param("checkIn") LocalDate checkIn,
                                  @Param("checkOut") LocalDate checkOut,
                                  @Param("excludeId") Long excludeId);
}
