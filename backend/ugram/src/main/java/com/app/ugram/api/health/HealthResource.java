package com.app.ugram.api.health;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/health")
public class HealthResource {
    @GetMapping()
    public String healthCheck() {
        return "Azathoth is lurking in the shadows... Be on your guard!";
    }
}
