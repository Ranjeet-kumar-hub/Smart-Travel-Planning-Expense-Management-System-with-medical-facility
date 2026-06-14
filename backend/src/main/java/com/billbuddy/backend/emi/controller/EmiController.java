package com.billbuddy.backend.emi.controller;

import org.springframework.web.bind.annotation.*;

import com.billbuddy.backend.emi.model.EmiRequest;
import com.billbuddy.backend.emi.dto.EmiResponse;
import com.billbuddy.backend.emi.service.EmiService;

@RestController
@RequestMapping("/api/emi")
@CrossOrigin("*")
public class EmiController {

    private final EmiService service;

    public EmiController(EmiService service) {
        this.service = service;
    }

    @PostMapping("/process")
    public EmiResponse process(@RequestBody EmiRequest req) {
        return service.processLoan(req);
    }
}