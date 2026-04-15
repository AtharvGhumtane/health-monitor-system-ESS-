package com.smartcommunity.health_monitor.service;

import com.smartcommunity.health_monitor.dto.BMIRequest;
import com.smartcommunity.health_monitor.dto.BMIResponse;
import org.springframework.stereotype.Service;

@Service
public class BMIService {

    public BMIResponse calculateBMI(BMIRequest request) {

        double heightInMeters = request.getHeight() / 100.0;
        double bmi = request.getWeight() / (heightInMeters * heightInMeters);

        String category;
        String message;

        if (bmi < 18.5) {
            category = "Underweight";
            message = "You should consider a nutritious diet.";
        } else if (bmi < 24.9) {
            category = "Normal";
            message = "Great! Maintain your healthy lifestyle.";
        } else if (bmi < 29.9) {
            category = "Overweight";
            message = "Consider regular exercise and balanced diet.";
        } else {
            category = "Obese";
            message = "Consult a healthcare provider and improve lifestyle.";
        }

        return new BMIResponse(bmi, category, message);
    }
}