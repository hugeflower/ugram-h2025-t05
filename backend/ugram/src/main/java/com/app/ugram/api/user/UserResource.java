package com.app.ugram.api.user;

import com.app.ugram.api.user.builder.UserBuilder;
import com.app.ugram.api.user.mapper.UserMapper;
import com.app.ugram.api.user.request.UpdateUserRequest;
import com.app.ugram.api.user.request.UserRequest;
import com.app.ugram.api.user.response.UserResponse;
import com.app.ugram.domain.user.User;
import com.app.ugram.service.PublicationService;
import com.app.ugram.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.Nullable;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/users")
public class UserResource {
    private final UserService service;
    private final PublicationService publicationService;

    @Autowired
    public UserResource(UserService service, PublicationService publicationService) {
        this.service = service;
        this.publicationService = publicationService;
    }

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers(
        @Nullable @RequestParam(value = "page", defaultValue = "0") int page,
        @Nullable @RequestParam(value = "limit", defaultValue = "10") int limit) {
        List<User> users = service.getAllUsers(page, limit);
        List<UserResponse> response = UserMapper.from(users);

        return ResponseEntity.ok().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(
        @PathVariable UUID id) {
        UserResponse response = UserMapper.from(service.getUserById(id));

        return ResponseEntity.ok().body(response);
    }

    @GetMapping("/searchByUsername")
    public ResponseEntity<List<UserResponse>> getUsersByUserName(
        @RequestParam(value = "username") String username,
        @Nullable @RequestParam(value = "page", defaultValue = "0") int page,
        @Nullable @RequestParam(value = "limit", defaultValue = "10") int limit) {

        List<User> users = service.getAllUsersByUserame(username, page, limit);
        List<UserResponse> response = UserMapper.from(users);

        return ResponseEntity.ok().body(response);
    }

    @PostMapping()
    public ResponseEntity<String> create(@RequestBody UserRequest request) {
        User user = UserBuilder.build(request);
        service.create(user);
        URI location = URI.create(String.format("/users/%s", user.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @PutMapping()
    public ResponseEntity<Void> update(
        @RequestBody UpdateUserRequest request) {
        User currentUser = service.getCurrentUser();
        UserBuilder.updateFields(currentUser, request);
        service.updateUser(currentUser);

        return ResponseEntity.noContent().build();
    }

    @DeleteMapping()
    public ResponseEntity<Void> delete() {
        User currentUser = service.getCurrentUser();
        publicationService.deletePublicationsByUserId(currentUser.getId());
        service.deleteUser(currentUser.getId());

        return ResponseEntity.noContent().build();
    }
}
