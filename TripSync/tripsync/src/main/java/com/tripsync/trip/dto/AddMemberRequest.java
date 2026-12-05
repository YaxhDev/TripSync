package com.tripsync.trip.dto;

import jakarta.validation.constraints.NotNull;

public record AddMemberRequest(
        @NotNull
        Long userId
) {
}