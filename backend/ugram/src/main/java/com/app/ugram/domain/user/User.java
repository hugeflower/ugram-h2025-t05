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
    private final UTCDateTime registrationDate;
    private Email email;
    private Name lastName;
    private Name firstName;
    private PhoneNumber phoneNumber;
    private Url profilePictureUrl;

    private User(UUID id, UserName userName, Email email, Name lastName, Name firstName, PhoneNumber phoneNumber, UTCDateTime registrationDate,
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

    public static User createNew(UserName userName, Email email, Name lastName, Name firstName, PhoneNumber phoneNumber) {
        UUID id = UUID.randomUUID();
        UTCDateTime registrationDate = new UTCDateTime(Instant.now());
        return new User(id, userName, email, lastName, firstName, phoneNumber, registrationDate, null);
    }

    public static User createWithId(UUID id, UserName userName, Email email, Name lastName, Name firstName, PhoneNumber phoneNumber,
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

    public void setEmail(Email email) {
        this.email = email;
    }

    public Name getLastName() {
        return lastName;
    }

    public void setLastName(Name lastName) {
        this.lastName = lastName;
    }

    public Name getFirstName() {
        return firstName;
    }

    public void setFirstName(Name firstName) {
        this.firstName = firstName;
    }

    public PhoneNumber getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(PhoneNumber phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public UTCDateTime getRegistrationDate() {
        return registrationDate;
    }

    public Url getProfilePictureUrl() {
        return profilePictureUrl;
    }

    public void setProfilePictureUrl(Url profilePictureUrl) {
        this.profilePictureUrl = profilePictureUrl;
    }
}
