package com.smartcommunity.health_monitor.controller;

import com.smartcommunity.health_monitor.dto.BMIRequest;
import com.smartcommunity.health_monitor.dto.BMIResponse;
import com.smartcommunity.health_monitor.service.BMIService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bmi")
@CrossOrigin
public class BMIController {

    private final BMIService bmiService;

    public BMIController(BMIService bmiService) {
        this.bmiService = bmiService;
    }

    @PostMapping
    public BMIResponse calculateBMI(@RequestBody BMIRequest request) {
        return bmiService.calculateBMI(request);
    }
}
