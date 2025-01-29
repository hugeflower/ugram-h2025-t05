package com.app.ugram.infrastructure;

import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserRepository;
import com.app.ugram.domain.utils.Email;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public class InMemoryUserRepository implements UserRepository {
    @Override
    public List<User> findAll() {
        //à modifier un coup qu'on va avoir la bd
        Email email = new Email("email@email.com");
        User user = User.create("test", email);

        return List.of(user);
    }

    @Override
    public User findById(UUID id) {
        //à modifier un coup qu'on va avoir la bd
        Email email = new Email("email@email.com");
        User user = User.create("test", email);

        return user;
    }
}
