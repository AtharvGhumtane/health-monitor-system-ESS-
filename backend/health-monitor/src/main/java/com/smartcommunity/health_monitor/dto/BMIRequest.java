package com.smartcommunity.health_monitor.dto;
import lombok.Data;

@Data
public class BMIRequest {
    private double height; // cm
    private double weight; // kg
}
