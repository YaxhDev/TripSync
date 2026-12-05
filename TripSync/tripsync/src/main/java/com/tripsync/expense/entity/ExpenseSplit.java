package com.tripsync.expense.entity;

import java.math.BigDecimal;

import com.tripsync.common.entity.BaseEntity;
import com.tripsync.user.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Entity 
@Getter
@Setter 
@NoArgsConstructor 
@Table(name = "expense_splits",
uniqueConstraints = {
        @UniqueConstraint(
                name = "uk_expense_split_expense_user",
                columnNames = {"expense_id","user_id"}
        )
})
public class ExpenseSplit extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name="expense_id",nullable = false)
    private Expense expense;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name = "user_id",nullable = false)
    private User user;

    @Column(nullable = false,precision = 12,scale = 2)
    private BigDecimal shareAmount;
}