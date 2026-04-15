package com.smartcommunity.health_monitor.repo;

import com.smartcommunity.health_monitor.model.SensorData;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SensorRepository extends JpaRepository<SensorData, Long> {
}
