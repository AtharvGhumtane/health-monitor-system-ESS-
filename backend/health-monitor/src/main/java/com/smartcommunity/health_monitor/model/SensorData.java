package com.smartcommunity.health_monitor.model;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class SensorData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double temperature;
    private double humidity;
    private double pm25;
    private double pm10;
    private double co2;
    private double nh3;

    private int heartRate;
    private double bodyTemperature;

    private String aqiStatus;
}
