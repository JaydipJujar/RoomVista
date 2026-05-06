package com.roomvista.repository;

import com.roomvista.entity.Order;
import com.roomvista.entity.Order.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByStatus(OrderStatus status);
    List<Order> findByCustomerId(Long customerId);
    List<Order> findByTableId(Long tableId);
    long countByStatus(OrderStatus status);
}
