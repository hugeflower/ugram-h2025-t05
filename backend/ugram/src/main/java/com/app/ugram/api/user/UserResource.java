package com.app.ugram.api.user;

import com.app.ugram.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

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

    @GetMapping
    public ResponseEntity<List<UserResponseDto>>  getAllUsers() {

        List<UserResponseDto> userResponseDtosList = service.getAllUsers();

        return ResponseEntity
                .ok()
                .body(userResponseDtosList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDto>  getUserById(UUID id) {

        UserResponseDto userResponseDto = service.getUserById(id);

        return ResponseEntity
                .ok()
                .body(userResponseDto);
    }
}
