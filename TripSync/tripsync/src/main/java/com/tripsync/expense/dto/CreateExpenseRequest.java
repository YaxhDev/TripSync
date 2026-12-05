package com.tripsync.expense.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.tripsync.expense.entity.ExpenseCategory;
import java.util.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateExpenseRequest(
        @NotBlank
        @Size(max =150)
        String title,

        @Size(max = 1000)
        String description,

        @NotNull 
        ExpenseCategory category,

        @NotNull
        @DecimalMin (value = "0.01")
        @Digits (integer = 10,fraction = 2)
        BigDecimal amount,

        @NotNull
        LocalDate expenseDate,

        @NotNull
        @Size(min=1)
        List<@Valid ExpenseSplitRequest>splits

) {
}
