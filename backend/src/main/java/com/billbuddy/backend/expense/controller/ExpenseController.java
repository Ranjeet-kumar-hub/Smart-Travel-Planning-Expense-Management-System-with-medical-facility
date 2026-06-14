package com.billbuddy.backend.expense.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.billbuddy.backend.expense.model.Expense;
import com.billbuddy.backend.expense.service.ExpenseService;

@RestController
@RequestMapping("/api/expense")
@CrossOrigin
public class ExpenseController {

    @Autowired
    private ExpenseService expenseService;

    @PostMapping("/calculate")
    public Map<String, Object> calculate(@RequestBody Map<String, Object> req) {

        List<String> members = (List<String>) req.get("members");
        List<Map<String, Object>> expList = (List<Map<String, Object>>) req.get("expenses");
        double totalBudget = Double.parseDouble(req.get("totalBudget").toString());

        List<Expense> expenses = new ArrayList<>();

        for (Map<String, Object> e : expList) {
            expenses.add(new Expense(
                (String) e.get("name"),
                Double.parseDouble(e.get("amount").toString()),
                (String) e.get("paidBy")
            ));
        }

        return expenseService.calculateExpenses(expenses, members, totalBudget);
    }
}