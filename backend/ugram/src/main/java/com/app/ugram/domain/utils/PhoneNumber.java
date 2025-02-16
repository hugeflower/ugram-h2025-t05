package com.app.ugram.domain.utils;

public class PhoneNumber {
    private final String phoneNumber;

    public PhoneNumber(String phoneNumber) {
        String cleanedPhoneNumber = phoneNumber.replaceAll("\\D", "");
        if (phoneNumber.replaceAll("\\D", "").length() != 10) {
            throw new IllegalArgumentException("Phone number must contains 10 digits");
        }

        this.phoneNumber = cleanedPhoneNumber;
    }

    public String toString() {
        return phoneNumber; // todo: format phone number
    }

    @Override
    public int hashCode() {
        return super.hashCode();
    }

    public boolean equals(Object obj) {
        if (obj == this) {
            return true;
        }

        if (!(obj instanceof PhoneNumber phoneNumber)) {
            return false;
        }
        return phoneNumber.phoneNumber.equals(this.phoneNumber);
    }
}
