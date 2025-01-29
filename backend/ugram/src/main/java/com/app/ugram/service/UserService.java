package com.app.ugram.service;

import com.app.ugram.api.user.UserResponseDto;
import com.app.ugram.domain.user.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class UserService {
    private final UserAssembler userAssembler;
    private final UserRepository userRepository;

    public UserService(UserAssembler userAssembler, UserRepository userRepository) {
        this.userAssembler = userAssembler;
        this.userRepository = userRepository;
    }

    public String healthCheck() {
        return "Azathoth is lurking in the shadows... Be on your guard!";
    }

    public List<UserResponseDto> getAllUsers() {
        return userAssembler.createResponseDtoList(userRepository.findAll());
    }

    public UserResponseDto getUserById(UUID id) {
        return userAssembler.createResponseDto(userRepository.findById(id));
    }

}
