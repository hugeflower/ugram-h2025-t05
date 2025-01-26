package com.app.ugram.api.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.app.ugram.service.UserService;

@RestController
@RequestMapping("/users")
public class UserResource {
    private final UserService service;

    @Autowired // dependency injection
    public UserResource(UserService service) {
        this.service = service;
    }

    @GetMapping("/health")
    public String healthCheck() {
        return service.healthCheck();
    }
}