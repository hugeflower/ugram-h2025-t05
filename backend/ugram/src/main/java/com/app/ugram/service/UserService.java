package com.app.ugram.service;

import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class UserService {
    private final UserRepository userRepository;

    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllUsers(int page, int limit) {
        return userRepository.findAll(page, limit);
    }

    public List<User> getUsersByName(String name, int page, int limit) {
        String[] values = name.trim().split("\\s+");
        return userRepository.findByName(values, page, limit);
    }

    public List<User> getAllUsersByUserame(String username, int page, int limit) {
        return userRepository.findByUsername(username, page, limit);
    }

    public User getUserById(UUID id) {
        return userRepository.findById(id);
    }

    public void create(User user) {
        userRepository.create(user);
    }

    public void updateUser(User user) {
        userRepository.update(user);
    }
}
