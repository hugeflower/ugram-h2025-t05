package com.app.ugram.service;

import com.app.ugram.api.user.mapper.UserResponseMapper;
import com.app.ugram.api.user.response.UserResponse;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class UserService {
    private final UserRepository userRepository;

    @Autowired // injection
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String healthCheck() {
        return "Azathoth is lurking in the shadows... Be on your guard!";
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(UUID id) {
        return userRepository.findById(id);
    }
}
