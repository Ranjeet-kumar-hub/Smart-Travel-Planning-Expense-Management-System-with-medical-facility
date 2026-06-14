package com.billbuddy.backend.emi.service;

import org.springframework.stereotype.Service;
import com.billbuddy.backend.emi.model.EmiRequest;
import com.billbuddy.backend.emi.dto.EmiResponse;

@Service
public class EmiService {

    public EmiResponse processLoan(EmiRequest req) {

        EmiResponse res = new EmiResponse();

        double loan = req.getLoanAmount();
        int months = req.getMonths();
        double income = req.getMonthlyIncome();
        int creditScore = req.getCreditScore();

        // ✅ RULES
        if (creditScore < 600 || income < 15000) {
            res.setApproved(false);
            res.setMessage("❌ Loan Rejected (Low Credit Score or Income)");
            return res;
        }

        // ✅ INTEREST LOGIC
        double rate;

        if (creditScore >= 750) {
            rate = 8.0;
        } else if (creditScore >= 650) {
            rate = 10.0;
        } else {
            rate = 12.0;
        }

        // ✅ EMI FORMULA
        double monthlyRate = rate / 12 / 100;

        double emi = (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) /
                (Math.pow(1 + monthlyRate, months) - 1);

        double totalPayable = emi * months;
        double totalInterest = totalPayable - loan;

        // ✅ SET RESPONSE
        res.setApproved(true);
        res.setMessage("✅ Loan Approved");
        res.setInterestRate(rate);
        res.setEmi(emi);
        res.setTotalInterest(totalInterest);
        res.setTotalPayable(totalPayable);

        return res;
    }
}