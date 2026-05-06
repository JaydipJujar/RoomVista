package com.roomvista.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "events")
public class Event {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) private String eventName;

    @ManyToOne(optional = false) @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @ManyToOne @JoinColumn(name = "staff_id")
    private Staff assignedStaff;

    @Column(nullable = false) private LocalDate eventDate;
    @Column(nullable = false) private LocalTime startTime;
    @Column(nullable = false) private LocalTime endTime;
    @Column(nullable = false) private String location;
    @Column(nullable = false) private String eventType;
    @Column(nullable = false) private Integer guestCount;
    @Column(nullable = false) private BigDecimal eventPrice;
    private String services;
    private String notes;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private EventStatus status = EventStatus.planned;

    public enum EventStatus { planned, confirmed, ongoing, completed, cancelled }

    public Event() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getEventName() { return eventName; }
    public void setEventName(String eventName) { this.eventName = eventName; }
    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
    public Staff getAssignedStaff() { return assignedStaff; }
    public void setAssignedStaff(Staff assignedStaff) { this.assignedStaff = assignedStaff; }
    public LocalDate getEventDate() { return eventDate; }
    public void setEventDate(LocalDate eventDate) { this.eventDate = eventDate; }
    public LocalTime getStartTime() { return startTime; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }
    public LocalTime getEndTime() { return endTime; }
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    public Integer getGuestCount() { return guestCount; }
    public void setGuestCount(Integer guestCount) { this.guestCount = guestCount; }
    public BigDecimal getEventPrice() { return eventPrice; }
    public void setEventPrice(BigDecimal eventPrice) { this.eventPrice = eventPrice; }
    public String getServices() { return services; }
    public void setServices(String services) { this.services = services; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public EventStatus getStatus() { return status; }
    public void setStatus(EventStatus status) { this.status = status; }
}
