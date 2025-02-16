package com.app.ugram.domain.user;

import java.util.regex.Pattern;

public class UserName {
    private static final String USERNAME_REGEX = "^[a-z0-9]+\\.[a-z0-9]+$";
    private static final Pattern USERNAME_PATTERN = Pattern.compile(USERNAME_REGEX);
    private final String username;

    public UserName(String username) {
        if (!isValidUsername(username)) {
            throw new IllegalArgumentException("Invalid username format : abc.def (max length 100)");
        }
        this.username = username;
    }

    public String toString() {
        return username;
    }

    private boolean isValidUsername(String username) {
        return USERNAME_PATTERN.matcher(username).matches() && username.length() <= 100 && username.length() >= 3;
    }
}
