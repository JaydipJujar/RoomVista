package com.roomvista.repository;

import com.roomvista.entity.Feedback;
import com.roomvista.entity.Feedback.FeedbackStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByStatus(FeedbackStatus status);
    List<Feedback> findByCustomerId(Long customerId);
    List<Feedback> findByCategory(String category);
    List<Feedback> findByRating(Integer rating);
    long countByStatus(FeedbackStatus status);

    @Query("SELECT AVG(f.rating) FROM Feedback f")
    Double averageRating();

    @Query("SELECT AVG(f.rating) FROM Feedback f WHERE f.category = :category")
    Double averageRatingByCategory(String category);
}
