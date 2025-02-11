package com.app.ugram.api.user;

import com.app.ugram.api.user.builder.UserBuilder;
import com.app.ugram.api.user.mapper.UserMapper;
import com.app.ugram.api.user.request.UpdateUserRequest;
import com.app.ugram.api.user.request.UserRequest;
import com.app.ugram.api.user.response.UserResponse;
import com.app.ugram.domain.user.User;
import com.app.ugram.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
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

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        List<UserResponse> response = UserMapper.from(service.getAllUsers());

        return ResponseEntity.ok().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(
        @PathVariable UUID id) {
        UserResponse response = UserMapper.from(service.getUserById(id));

        return ResponseEntity.ok().body(response);
    }

    @PostMapping()
    public ResponseEntity<String> create(@RequestBody UserRequest request) {
        User user = UserBuilder.build(request);
        service.create(user);
        URI location = URI.create(String.format("/users/%s", user.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserResponse> update(
        @RequestBody UpdateUserRequest request,
        @PathVariable UUID id) {
        User user = service.getUserById(id);
        if (user != null) {
            UserBuilder.update(user, request);
            service.update(user);
        }
        UserResponse response = UserMapper.from(user);
        return ResponseEntity.ok().body(response);
    }
}
