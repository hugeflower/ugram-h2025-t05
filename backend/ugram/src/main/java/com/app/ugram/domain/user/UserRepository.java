package com.app.ugram.domain.user;

import java.util.List;
import java.util.UUID;

public interface UserRepository {
    List<User> findAll(int page, int limit);

    List<User> findByName(String[] values, int page, int limit);

    List<User> findByUsername(String username, int page, int limit);

    User findById(UUID id);

    void create(User user);

    void update(User user);
}
