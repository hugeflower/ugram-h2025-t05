package com.app.ugram.infrastructure.user;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PostgresUserClient extends JpaRepository<UserModel, String> {

    Slice<UserModel> findByUserNameContainingIgnoreCase(String username, Pageable pageable);
    UserModel findByEmail(String email);
}
