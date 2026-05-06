package com.roomvista.repository;

import com.roomvista.entity.Bill;
import com.roomvista.entity.Bill.BillStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {

    List<Bill> findByStatus(BillStatus status);
    List<Bill> findByCustomerId(Long customerId);
    List<Bill> findByReservationId(Long reservationId);
    List<Bill> findByOrderId(Long orderId);

    Optional<Bill> findByReservationIdAndStatus(Long reservationId, BillStatus status);

    long countByStatus(BillStatus status);

    // Total revenue from paid bills
    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM Bill b WHERE b.status = 'paid'")
    BigDecimal totalRevenue();

    // Revenue from paid bills this month
    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM Bill b WHERE b.status = 'paid' " +
           "AND MONTH(b.paidAt) = MONTH(CURRENT_DATE) AND YEAR(b.paidAt) = YEAR(CURRENT_DATE)")
    BigDecimal revenueThisMonth();
}
