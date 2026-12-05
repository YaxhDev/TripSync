package com.tripsync.itinerary.entity;

import java.time.LocalDate;

import com.tripsync.common.entity.BaseEntity;
import com.tripsync.trip.entity.Trip;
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
//8
@Entity 
@Getter 
@Setter 
@NoArgsConstructor 
@Table(name="itineraries",uniqueConstraints = {
    @UniqueConstraint(name="uk_itineraries_trip_date",columnNames = {"trip_id","itinerary_date"})
})
public class Itinerary extends BaseEntity {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name = "trip_id",nullable = false)
    private Trip trip;

    @Column(name = "itinerary_date",nullable = false)
    private LocalDate itineraryDate;

    @Column(length = 1000)
    private String notes;


}
