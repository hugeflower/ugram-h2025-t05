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

    @Query("SELECT u FROM UserModel u WHERE " +
        "(LOWER(u.firstName) LIKE LOWER(CONCAT('%', :searchTerm1, '%')) " +
        "OR LOWER(u.lastName) LIKE LOWER(CONCAT('%', :searchTerm1, '%'))) " +
        "AND (:searchTerm2 IS NULL OR LOWER(u.firstName) LIKE LOWER(CONCAT('%', :searchTerm2, '%')) " +
        "OR LOWER(u.lastName) LIKE LOWER(CONCAT('%', :searchTerm2, '%')))")
    List<UserModel> findByLastNameContainingOrFirstNameContaining(String[] searchTerm1, String[] searchTerm2, Pageable pageable);
}
