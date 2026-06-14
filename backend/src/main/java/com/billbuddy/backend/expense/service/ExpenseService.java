package com.billbuddy.backend.expense.service;

import org.springframework.stereotype.Service;
import java.util.*;
import com.billbuddy.backend.expense.model.Expense;

@Service
public class ExpenseService {

    private static final double LOW_BALANCE_LIMIT = 1000;

    public Map<String, Object> calculateExpenses(
        List<Expense> expenses,
        List<String> members,
        double totalBudget) {

    Map<String, Double> paidMap = new HashMap<>();
    Map<String, Double> balanceMap = new HashMap<>();

    for (String member : members) {
        paidMap.put(member, 0.0);
        balanceMap.put(member, 0.0);
    }

    double totalExpense = 0;

    for (Expense exp : expenses) {
        totalExpense += exp.getAmount();

        paidMap.put(
            exp.getPaidBy(),
            paidMap.getOrDefault(exp.getPaidBy(), 0.0) + exp.getAmount()
        );
    }

    double perPerson = totalExpense / members.size();

    for (String member : members) {
        double paid = paidMap.get(member);
        balanceMap.put(member, paid - perPerson);
    }

    double availableBalance = totalBudget - totalExpense;

    List<String> alerts = new ArrayList<>();
    if (availableBalance < 1000) {
        alerts.add("⚠ Budget is low!");
    }

    Map<String, Object> result = new HashMap<>();
    result.put("totalBudget", totalBudget);
    result.put("totalExpense", totalExpense);
    result.put("availableBalance", availableBalance);
    result.put("perPerson", perPerson);
    result.put("balances", balanceMap);
    result.put("alerts", alerts);

    return result;
}
}