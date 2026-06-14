package com.billbuddy.backend.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import com.billbuddy.backend.service.TourService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class TourController {

    @Autowired
    private TourService service;

    @GetMapping("/tour")
    public Map<String, Object> getTour(
            @RequestParam String city,
            @RequestParam int budget,
            @RequestParam int members) {

        return service.planTour(city, budget, members);
    }
}