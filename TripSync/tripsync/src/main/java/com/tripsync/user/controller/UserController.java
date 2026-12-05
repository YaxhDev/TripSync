package com.tripsync.user.controller;

import org.jspecify.annotations.Nullable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tripsync.user.dto.ChangePasswordRequest;
import com.tripsync.user.dto.RegisterRequest;
import com.tripsync.user.dto.UpdateUserStatusRequest;
import com.tripsync.user.dto.UserResponse;
import com.tripsync.user.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

//3 58 14
@RestController 
@RequiredArgsConstructor 
@RequestMapping("/auth")
public class UserController {
    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody  RegisterRequest request) {

        UserResponse response =userService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<@Nullable Object> updateUserStatus(@PathVariable Long id ,@Valid  @RequestBody UpdateUserStatusRequest request){
        return ResponseEntity.ok(UserService.updateUserStatus(id,request));
    }
    
    public ResponseEntity<Void> changePassword(@AuthenticationPrincipal UserDetails userDetails,@Valid @RequestBody ChangePasswordRequest request){
        userService.changePassword(userDetails.getUsername(), request);
        return ResponseEntity.noContent().build();
    }
    
}
