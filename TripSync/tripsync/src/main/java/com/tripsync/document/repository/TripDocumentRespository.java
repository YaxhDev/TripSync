package com.tripsync.document.repository;

import com.tripsync.document.entity.TripDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TripDocumentRespository extends JpaRepository<TripDocument, Long> {

    List<TripDocument> findAllByTripIdOrderByCreatedAtDesc(Long id);

    Optional<TripDocument> findByIdAndTripId(Long id, Long tripId);
}