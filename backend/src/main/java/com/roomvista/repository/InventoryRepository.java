package com.roomvista.repository;

import com.roomvista.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {
    List<Inventory> findByCategory(String category);

    // Items where quantity is below minThreshold (low stock)
    @Query("SELECT i FROM Inventory i WHERE i.quantity < i.minThreshold")
    List<Inventory> findLowStockItems();

    long countByCategory(String category);
}
