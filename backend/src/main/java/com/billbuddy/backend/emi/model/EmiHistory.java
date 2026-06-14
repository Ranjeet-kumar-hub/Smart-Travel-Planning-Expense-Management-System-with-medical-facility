package com.billbuddy.backend.emi.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "emi_history")
public class EmiHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double loanAmount;
    private int months;
    private double emi;
    private double interestRate;

    private LocalDateTime createdAt;

    public EmiHistory() {}

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }

    public double getLoanAmount() { return loanAmount; }
    public void setLoanAmount(double loanAmount) { this.loanAmount = loanAmount; }

    public int getMonths() { return months; }
    public void setMonths(int months) { this.months = months; }

    public double getEmi() { return emi; }
    public void setEmi(double emi) { this.emi = emi; }

    public double getInterestRate() { return interestRate; }
    public void setInterestRate(double interestRate) { this.interestRate = interestRate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
}