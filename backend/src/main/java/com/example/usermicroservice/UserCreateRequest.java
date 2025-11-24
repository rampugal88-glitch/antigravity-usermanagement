package com.example.usermicroservice;

import lombok.Data;

@Data
public class UserCreateRequest {
    private String name;
    private String email;
    private String password;
    private String role; // Optional, defaults to "User" if not provided
}
