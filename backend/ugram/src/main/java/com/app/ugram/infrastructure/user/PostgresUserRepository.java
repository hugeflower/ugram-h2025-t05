package com.app.ugram.infrastructure.user;

import com.app.ugram.domain.exceptions.user.UserNotFoundException;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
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
    public List<User> findAll(int page, int limit) {
        Pageable pageable = PageRequest.of(page, limit, Sort.by("userName"));
        List<UserModel> models = client.findAll(pageable).getContent();

        return UserModelMapper.from(models);
    }

    @Override
    public List<User> findByUsername(String username, int page, int limit) {
        Pageable pageable = PageRequest.of(page, limit, Sort.by("userName"));
        List<UserModel> models = client.findByUserNameContainingIgnoreCase(username, pageable).getContent();

        return UserModelMapper.from(models);
    }

    @Override
    public User findByEmail(String email) {
        UserModel model = client.findByEmail(email);
        return UserModelMapper.from(model);
    }

    @Override
    public User findById(UUID id) {
        Optional<UserModel> model = client.findById(id.toString());
        return model.map(UserModelMapper::from)
            .orElseThrow(() -> new UserNotFoundException(id));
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

    @Override
    public void deleteAll() {
        client.deleteAll();
    }

    public void delete(UUID id) {
        client.deleteById(id.toString());
    }
}
