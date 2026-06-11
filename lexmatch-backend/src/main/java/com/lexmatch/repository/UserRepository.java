package com.lexmatch.repository;

import com.lexmatch.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    // Case-insensitive email lookup — used by UserService.loginUser()
    Optional<User> findByEmailIgnoreCase(String email);

    boolean existsByEmail(String email);
}