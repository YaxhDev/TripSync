package com.tripsync.expense.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tripsync.expense.entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense,Long> {
    List<Expense> findByTripIdOrderByExpenseDateDesc(Long tripId);
    Optional<Expense> findByIdAndTripId(Long id, Long tripId);
    List<Expense> findByPaidByIdAndTripId(Long userId, Long tripId);
}