package com.smartcommunity.health_monitor.dto;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class BMIResponse {
    private double bmi;
    private String category;
    private String message;
}
