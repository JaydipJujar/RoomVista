package com.roomvista.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "food_items")
public class FoodItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String name;
    @Column(length = 500) private String description;
    @Column(nullable = false) private BigDecimal price;
    @Column(nullable = false) private String category;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private FoodType type = FoodType.veg;
    @Column(nullable = false) private Boolean available = true;

    public enum FoodType { veg, non_veg }

    public FoodItem() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public FoodType getType() { return type; }
    public void setType(FoodType type) { this.type = type; }
    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }
}