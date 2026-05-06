package com.roomvista.repository;

import com.roomvista.entity.Event;
import com.roomvista.entity.Event.EventStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByStatus(EventStatus status);
    List<Event> findByCustomerId(Long customerId);
    List<Event> findByEventDate(LocalDate date);
    List<Event> findByEventDateBetween(LocalDate from, LocalDate to);
    long countByStatus(EventStatus status);
}
