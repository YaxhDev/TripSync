package com.tripsync.user.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AdminResetPasswordRequest(
    @NotBlank 
    @Size(min = 8,max=72,message = "password must be btw 8 to 72")
    String newPassword
) {
    
}
