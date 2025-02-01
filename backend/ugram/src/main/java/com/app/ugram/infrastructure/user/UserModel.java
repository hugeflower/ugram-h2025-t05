package com.app.ugram.infrastructure.user;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "user")
public class UserModel {
    @Id
    private String id;
    private String name;
    private String email;

    public UserModel(String id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    public UserModel() { }

    public String getId() {
        return id;
    }
}
