package com.roomvista.repository;

import com.roomvista.entity.DiningTable;
import com.roomvista.entity.DiningTable.TableStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DiningTableRepository extends JpaRepository<DiningTable, Long> {
    List<DiningTable> findByStatus(TableStatus status);
    Optional<DiningTable> findByTableNumber(String tableNumber);
    long countByStatus(TableStatus status);
}
