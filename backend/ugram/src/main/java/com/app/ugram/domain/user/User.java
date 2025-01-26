package com.app.ugram.domain.user;

import java.util.UUID;

import com.app.ugram.domain.utils.Email;

public class User {
    private UUID id;
    private String name;
    private Email email;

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
        if (!(obj instanceof User)) {
            return false;
        }
        User user = (User) obj;
        return user.id.equals(this.id);
    }
}


