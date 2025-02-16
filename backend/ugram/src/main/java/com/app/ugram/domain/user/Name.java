package com.app.ugram.domain.user;

public class Name {
    private final String name;

    public Name(String name) {
        if (name.length() > 50 || name.length() < 3) {
            throw new IllegalArgumentException("Invalid name format : min length 3, max length 50");
        }
        this.name = name;
    }

    public String toString() {
        return name;
    }

    public int length() {
        return name.length();
    }
}
