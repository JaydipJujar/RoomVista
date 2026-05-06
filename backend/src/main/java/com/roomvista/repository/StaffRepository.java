package com.roomvista.repository;

import com.roomvista.entity.Staff;
import com.roomvista.entity.Staff.StaffStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StaffRepository extends JpaRepository<Staff, Long> {
    List<Staff> findByStatus(StaffStatus status);
    List<Staff> findByDepartment(String department);
    Optional<Staff> findByEmail(String email);
    long countByStatus(StaffStatus status);
}
