package com.app.ugram.domain.user;

import java.util.List;
import java.util.UUID;

public interface UserRepository {
    List<User> findAll();

    User findById(UUID id);

    void create(User user);

    void update(User user);
}
