package com.billbuddy.backend.emi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.billbuddy.backend.emi.model.EmiHistory;

public interface EmiHistoryRepository extends JpaRepository<EmiHistory, Long> {
}