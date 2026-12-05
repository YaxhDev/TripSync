package com.tripsync.common.entity;

import java.time.LocalDateTime;
import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
//1
@MappedSuperclass 
public abstract class BaseEntity {
    @Column(name="created_at",nullable=false)
    private LocalDateTime createdAt;
    @Column(name="updated_at",nullable=false)
    private LocalDateTime updatedAt;

    @PrePersist 
    protected void onCreate(){
        LocalDateTime now =LocalDateTime.now();
        createdAt=now;
        updatedAt=now;
    }

    @PreUpdate 
    protected void onUpdate(){
        updatedAt=LocalDateTime.now();
    }

    public LocalDateTime getCreatedAt(){
        return createdAt;
    }

    public LocalDateTime getUpdatedAt(){
        return updatedAt;
    }
}
