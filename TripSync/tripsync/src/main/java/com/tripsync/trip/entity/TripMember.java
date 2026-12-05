package com.tripsync.trip.entity;

import java.time.LocalDateTime;

import com.tripsync.common.entity.BaseEntity;
import com.tripsync.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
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
//4
@Entity 
@Getter 
@Setter 
@NoArgsConstructor 
@Table(name="trip_members",uniqueConstraints = {
    @UniqueConstraint(
        name="uk_trip_members_trip_user",
        columnNames = {"trip_id","user_id"}
    )
})
public class TripMember extends BaseEntity{
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)//multiple member ek hi trip s belong krte h 
    @JoinColumn(name = "trip_id",nullable = false)//trip id foreign key h 
    private Trip trip;//kis trip k member h 

    @ManyToOne(fetch = FetchType.LAZY,optional = false)//ek user multiple trip k member bana sakta h 
    @JoinColumn(name = "user_id",nullable = false)//user id foreign key h 
    private User user;//kaunsa user memmber h 

    @Enumerated(EnumType.STRING)
    @Column(nullable = false,length = 20)
    private TripMemberRole role=TripMemberRole.VIEWER;//tells the trip member role like owner editor viewer

    @Column(name="joined_at",nullable=false)
    private LocalDateTime joinedAt;//user kb trip m join hua date and time

    
}
