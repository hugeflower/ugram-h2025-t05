package com.app.ugram.api.user;

import com.app.ugram.api.user.mapper.UserResponseMapper;
import com.app.ugram.api.user.response.UserResponse;
import com.app.ugram.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/users")
public class UserResource {
    private final UserService service;

    @Autowired
    public UserResource(UserService service) {
        this.service = service;
    }

    @GetMapping("/health")
    public String healthCheck() {
        return service.healthCheck();
    }

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        List<UserResponse> response = UserResponseMapper.from(service.getAllUsers());

        return ResponseEntity.ok().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(UUID id) {
        UserResponse response = UserResponseMapper.from(service.getUserById(id));

        return ResponseEntity.ok().body(response);
    }

    @PostMapping()
    public void save() {
        // TODO: not implemented yet
    }
}
