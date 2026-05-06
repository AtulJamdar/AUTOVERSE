package com.autoverse.showroom.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "verification_tokens")
public class VerificationToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String token;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private LocalDateTime expiresAt;

    public VerificationToken() {}

    public VerificationToken(Long id, String token, User user, LocalDateTime expiresAt) {
        this.id = id;
        this.token = token;
        this.user = user;
        this.expiresAt = expiresAt;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(LocalDateTime expiresAt) {
        this.expiresAt = expiresAt;
    }

    public static VerificationTokenBuilder builder() {
        return new VerificationTokenBuilder();
    }

    public static class VerificationTokenBuilder {
        private Long id;
        private String token;
        private User user;
        private LocalDateTime expiresAt;

        public VerificationTokenBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public VerificationTokenBuilder token(String token) {
            this.token = token;
            return this;
        }

        public VerificationTokenBuilder user(User user) {
            this.user = user;
            return this;
        }

        public VerificationTokenBuilder expiresAt(LocalDateTime expiresAt) {
            this.expiresAt = expiresAt;
            return this;
        }

        public VerificationToken build() {
            return new VerificationToken(id, token, user, expiresAt);
        }
    }
}