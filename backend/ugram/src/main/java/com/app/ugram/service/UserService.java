package com.app.ugram.service;

import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserRepository;
import com.app.ugram.domain.utils.Email;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PublicationRepository publicationRepository;

    @Autowired
    public UserService(UserRepository userRepository, PublicationRepository publicationRepository) {
        this.userRepository = userRepository;
        this.publicationRepository = publicationRepository;
    }

    public List<User> getAllUsers(int page, int limit) {
        return userRepository.findAll(page, limit);
    }

    public List<User> getAllUsersByUserame(String username, int page, int limit) {
        return userRepository.findByUsername(username, page, limit);
    }

    public User getUserByEmail(Email email) {
        return userRepository.findByEmail(email.toString());
    }

    public User getCurrentUser() {
        Jwt jwt = (Jwt) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String email = jwt.getClaim("email");
        return userRepository.findByEmail(email);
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

    @Transactional
    public void deleteUser(UUID userId) {
        if(!(publicationRepository.findByUserId(userId, 0, 1)).isEmpty()) {
            publicationRepository.deleteByUserId(userId);
        }
        userRepository.delete(userId);
    }
}
