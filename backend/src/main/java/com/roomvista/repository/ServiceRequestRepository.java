package com.roomvista.repository;

import com.roomvista.entity.ServiceRequest;
import com.roomvista.entity.ServiceRequest.ServiceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {
    List<ServiceRequest> findByStatus(ServiceStatus status);
    List<ServiceRequest> findByCustomerId(Long customerId);
    List<ServiceRequest> findByAssignedStaffId(Long staffId);
    long countByStatus(ServiceStatus status);
}