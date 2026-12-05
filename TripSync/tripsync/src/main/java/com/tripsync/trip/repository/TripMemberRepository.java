package com.tripsync.trip.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.tripsync.trip.entity.TripMember;

//5
public interface TripMemberRepository extends JpaRepository<TripMember,Long>{
    List<TripMember> findByTripId(Long id);//kisi particular trip k srre member find krega
    List<TripMember> findByUserId(Long userId);//kisi particular user ki sari trip ki memeber ship find krega

    Optional<TripMember> findByTripIdAndUserId(Long tripId,Long userId);//check particular trip m particular user y member h y nhi 
    boolean existsByTripIdAndUserId(Long tripId,Long userId);//particular trip k member h y nhi return true false
}
