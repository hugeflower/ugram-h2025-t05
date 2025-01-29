package com.app.ugram.domain.user;

import com.app.ugram.domain.utils.Email;

import java.util.UUID;

public class User {
    private final UUID id;
    private final String name;
    private final Email email;

    private User(UUID id, String name, Email email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    public static User create(String name, Email email) {
        UUID id = UUID.randomUUID();
        return new User(id, name, email);
    }

    public static User rebuild(UUID id, String name, Email email) {
        return new User(id, name, email);
    }

    @Override
    public int hashCode() {
        return super.hashCode();
    }

    public boolean equals(Object obj) {
        if (obj == this) {
            return true;
        }

        if (!(obj instanceof User user)) {
            return false;
        }
        return user.id.equals(this.id);
    }

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public Email getEmail() {
        return email;
    }
}
