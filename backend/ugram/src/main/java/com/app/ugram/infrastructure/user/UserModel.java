package com.app.ugram.infrastructure.user;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.springframework.lang.Nullable;

@Entity
@Table(name = "user")
public class UserModel {
    @Id
    private String id;
    private String userName;
    private String email;
    private String lastName;
    private String firstName;
    private String phoneNumber;
    private String registrationDate;
    @Nullable
    private String profilePictureUrl;

    public UserModel(String id, String userName, String email, String lastName, String firstName, String phoneNumber, String registrationDate,
                     String profilePictureUrl) {
        this.id = id;
        this.userName = userName;
        this.email = email;
        this.lastName = lastName;
        this.firstName = firstName;
        this.phoneNumber = phoneNumber;
        this.registrationDate = registrationDate;
        this.profilePictureUrl = profilePictureUrl;
    }

    public UserModel() {
    }

    public String getId() {
        return id;
    }

    public String getUserName() {
        return userName;
    }

    public String getEmail() {
        return email;
    }

    public String getLastName() {
        return lastName;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getRegistrationDate() {
        return registrationDate;
    }

    public String getProfilePictureUrl() {
        return profilePictureUrl;
    }
}
