package com.smartcommunity.health_monitor.controller;


import com.smartcommunity.health_monitor.model.SensorData;
import com.smartcommunity.health_monitor.service.SensorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensors")
@CrossOrigin
public class SensorController {

    private final SensorService sensorService;

    public SensorController(SensorService sensorService) {
        this.sensorService = sensorService;
    }

    // GET all sensor data
    @GetMapping
    public List<SensorData> getSensors() {
        return sensorService.getAllSensors();
    }

    // POST sensor data (simulate Raspberry Pi)
    @PostMapping
    public SensorData addSensorData(@RequestBody SensorData data) {
        return sensorService.saveSensorData(data);
    }
}
