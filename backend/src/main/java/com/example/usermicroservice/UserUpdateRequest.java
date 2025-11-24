package com.example.usermicroservice;

import lombok.Data;

@Data
public class UserUpdateRequest {
    private String name;
    private String email;
    private String role;
    private String status;
}
