package com.smartcommunity.health_monitor.service;

import com.smartcommunity.health_monitor.model.SensorData;
import com.smartcommunity.health_monitor.repo.SensorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SensorService {

    private final SensorRepository sensorRepository;

    public SensorService(SensorRepository sensorRepository) {
        this.sensorRepository = sensorRepository;
    }

    public List<SensorData> getAllSensors() {
        return sensorRepository.findAll();
    }

    public SensorData saveSensorData(SensorData data) {
        return sensorRepository.save(data);
    }
}
