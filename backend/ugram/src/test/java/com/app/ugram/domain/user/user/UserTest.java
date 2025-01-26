package com.app.ugram.domain.user.user;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.app.ugram.domain.user.User;
import com.app.ugram.fixtures.UserFixture;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class UserTest {

    @Test
    public void givenTwoIdenticalUser_whenEquals_shouldReturnTrue() {
        User user1 = UserFixture.ANY_EXISTING_USER;
        User user2 = UserFixture.ANY_EXISTING_USER;

        boolean result = user1.equals(user2);

        assertTrue(result);
    }
    @Test
    public void givenTwoDifferentUser_whenEquals_shouldReturnFalse() {
        User user1 = UserFixture.ANY_EXISTING_USER;
        User user2 = UserFixture.ANY_NEW_USER;

        boolean result = user1.equals(user2);

        assertFalse(result);
    }
}
