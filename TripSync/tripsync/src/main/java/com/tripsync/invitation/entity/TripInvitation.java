package com.tripsync.invitation.entity;

import java.time.LocalDateTime;

import com.tripsync.common.entity.BaseEntity;
import com.tripsync.trip.entity.Trip;
import com.tripsync.trip.entity.TripMemberRole;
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
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
//6 user ko trip join karne ke liye invitation send karne ka data store krti h
@Entity 
@Getter 
@Setter 
@NoArgsConstructor 
@Table(name="invitations")
public class TripInvitation extends BaseEntity {
    @Id 
    @GeneratedValue(strategy=GenerationType.IDENTITY)//id automatic generate
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name="trip_id",nullable = false)
    private Trip trip;

    @ManyToOne(fetch = FetchType.LAZY,optional = false)
    @JoinColumn(name="invited_by_id",nullable = false)
    private User invitedBy;

    @Column(name = "invitee_email",nullable = false,length = 150)
    private String inviteeEmail;//Jis email par invitation send karna hai.

    @Enumerated(EnumType.STRING)
    @Column(nullable = false,length = 20)
    private TripMemberRole proposedRole = TripMemberRole.VIEWER;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false,length = 20)
    private InvitationStatus status  = InvitationStatus.PENDING;

    @Column(name="expires_at",nullable = false)
    private LocalDateTime expiresAt;

    @Column(name="token_hash",unique = true,length = 64)
    private String tokenHash;
}
