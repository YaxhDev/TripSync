package com.tripsync.auth.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.tripsync.auth.dto.AuthResponse;
import com.tripsync.auth.dto.LoginRequest;
import com.tripsync.auth.service.AuthService;
import org.springframework.security.core.AuthenticationException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController 
@RequiredArgsConstructor 
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request){
        try{
            AuthResponse response=authService.login(request);
            return ResponseEntity.ok(response);

        }
        catch(AuthenticationException ex){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                            .body("Invalid email or password, or account is disabled ");

        }
    }
}
