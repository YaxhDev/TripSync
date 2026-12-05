package com.tripsync.itinerary.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tripsync.itinerary.entity.Itinerary;

public interface ItineraryRepository extends JpaRepository<Itinerary,Long>{
    List<Itinerary> findByTripIdOrderByItineraryDateAsc(Long tripId);

    Optional<Itinerary> findByTripIdAndItineraryDate(Long tripId, LocalDate itineraryDate);
    boolean existsByTripIdAndItineraryDate(Long tripId, LocalDate itineraryDate);
    boolean existsByTripIdAndItineraryDateAndIdNot(
            Long tripId, LocalDate itineraryDate, Long itineraryId
    );
}