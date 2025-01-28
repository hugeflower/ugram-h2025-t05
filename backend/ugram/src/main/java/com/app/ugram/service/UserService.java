package com.app.ugram.service;

import org.springframework.stereotype.Service;

@Service
public class UserService {
    public String healthCheck() {
        return "Azathoth is lurking in the shadows... Be on your guard!";
    }
}
