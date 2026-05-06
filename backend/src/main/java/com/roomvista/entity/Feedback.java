package com.roomvista.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "feedback")
public class Feedback {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false) @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(nullable = false) private Integer rating;
    @Column(nullable = false) private String category;
    @Column(length = 1000) private String comments;
    @Column(nullable = false) private LocalDate feedbackDate = LocalDate.now();

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private FeedbackStatus status = FeedbackStatus.pending;

    private String managementResponse;

    public enum FeedbackStatus { pending, reviewed, resolved }

    public Feedback() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }
    public LocalDate getFeedbackDate() { return feedbackDate; }
    public void setFeedbackDate(LocalDate feedbackDate) { this.feedbackDate = feedbackDate; }
    public FeedbackStatus getStatus() { return status; }
    public void setStatus(FeedbackStatus status) { this.status = status; }
    public String getManagementResponse() { return managementResponse; }
    public void setManagementResponse(String managementResponse) { this.managementResponse = managementResponse; }
}
