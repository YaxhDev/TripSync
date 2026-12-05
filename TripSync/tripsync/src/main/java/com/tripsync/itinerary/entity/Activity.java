package com.tripsync.itinerary.entity;

import java.math.BigDecimal;
import java.time.LocalTime;

import com.tripsync.common.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
//9
@Entity 
@Getter 
@Setter 
@NoArgsConstructor
@Table(name="activities")
public class Activity extends BaseEntity {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name="itinerary_id",nullable = false)
    private Itinerary itinerary;

    @Column(nullable = false,length = 150)
    private String title;

    @Column(length = 1000)
    private String description;

    @Column(length = 250)
    private String location;

    @Column(name = "start_time")
    private LocalTime startTime;
    
    @Column(name = "end_time")
    private LocalTime endTime;

    @Column(precision = 12,scale = 2)
    private BigDecimal estimatedCost;

    @Column(name="dispaly_order",nullable = false)
    private Integer displayOrder=0;

}
