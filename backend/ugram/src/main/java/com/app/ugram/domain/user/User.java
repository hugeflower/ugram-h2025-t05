package com.app.ugram.domain.user;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;
import com.app.ugram.domain.utils.Url;

import java.time.Instant;
import java.util.UUID;

public class User {
    private final UUID id;
    private final UserName userName;
    private Email email;
    private String lastName;
    private String firstName;
    private PhoneNumber phoneNumber;
    private final UTCDateTime registrationDate;
    private Url profilePictureUrl;

    private User(UUID id, UserName userName, Email email, String lastName, String firstName, PhoneNumber phoneNumber, UTCDateTime registrationDate,
                 Url profilePictureUrl) {
        this.id = id;
        this.userName = userName;
        this.email = email;
        this.lastName = lastName;
        this.firstName = firstName;
        this.phoneNumber = phoneNumber;
        this.registrationDate = registrationDate;
        this.profilePictureUrl = profilePictureUrl;
    }

    public static User createNew(UserName userName, Email email, String lastName, String firstName, PhoneNumber phoneNumber) {
        UUID id = UUID.randomUUID();
        UTCDateTime registrationDate = new UTCDateTime(Instant.now());
        return new User(id, userName, email, lastName, firstName, phoneNumber, registrationDate, null);
    }

    public static User createWithId(UUID id, UserName userName, Email email, String lastName, String firstName, PhoneNumber phoneNumber,
                                    UTCDateTime registrationDate, Url profilePictureUrl) {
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

    public void setEmail(Email email) {
        this.email = email;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }
    public void setPhoneNumber(PhoneNumber phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public void setProfilePictureUrl(Url profilePictureUrl) {
        this.profilePictureUrl = profilePictureUrl;
    }

    public Url getProfilePictureUrl() {
        return profilePictureUrl;
    }
}
