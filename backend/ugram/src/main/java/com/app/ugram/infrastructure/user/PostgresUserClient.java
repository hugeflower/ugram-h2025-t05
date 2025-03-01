package com.app.ugram.infrastructure.user;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostgresUserClient extends JpaRepository<UserModel, String> {
    Slice<UserModel> findByUserNameContaining(String username, Pageable pageable);
}
