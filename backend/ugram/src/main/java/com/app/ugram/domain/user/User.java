package com.app.ugram.domain.user;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;

import java.util.UUID;

public class User {
    private final UUID id;
    private final UserName userName;
    private final Email email;
    private final String lastName;
    private final String firstName;
    private final PhoneNumber phoneNumber;
    private final UTCDateTime registrationDate;
    private final String profilePictureUrl;

    private User(UUID id, UserName userName, Email email, String lastName, String firstName, PhoneNumber phoneNumber, UTCDateTime registrationDate,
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

    public static User create(UserName userName, Email email, String lastName, String firstName, PhoneNumber phoneNumber, UTCDateTime registrationDate,
                              String profilePictureUrl) {
        UUID id = UUID.randomUUID();
        return new User(id, userName, email, lastName, firstName, phoneNumber, registrationDate, profilePictureUrl);
    }

    public static User rebuild(UUID id, UserName userName, Email email, String lastName, String firstName, PhoneNumber phoneNumber,
                               UTCDateTime registrationDate, String profilePictureUrl) {
        return new User(id, userName, email, lastName, firstName, phoneNumber, registrationDate, profilePictureUrl);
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

    public UserName getUserName() {
        return userName;
    }

    public Email getEmail() {
        return email;
    }

    public String getLastName() {
        return lastName;
    }

    public String getFirstName() {
        return firstName;
    }

    public PhoneNumber getPhoneNumber() {
        return phoneNumber;
    }

    public UTCDateTime getRegistrationDate() {
        return registrationDate;
    }

    public String getProfilePictureUrl() {
        return profilePictureUrl;
    }
}
