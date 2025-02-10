package com.app.ugram.infrastructure.user;

import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
public class PostgresUserRepository implements UserRepository {
    private final PostgresUserClient client;

    @Autowired
    public PostgresUserRepository(PostgresUserClient client) {
        this.client = client;
    }

    @Override
    public List<User> findAll() {
        List<UserModel> models = client.findAll();
        // todo : map to domain object
        return null;
    }

    @Override
    public User findById(UUID id) {
        Optional<UserModel> model = client.findById(id.toString());
        // todo : map to domain object
        return null;
    }

    @Override
    public void create(User user) {
        UserModel model = UserModelMapper.from(user);
        client.save(model);
    }

    @Override
    public void update(User user) {
        UserModel model = UserModelMapper.from(user);
        client.save(model);
    }
}
