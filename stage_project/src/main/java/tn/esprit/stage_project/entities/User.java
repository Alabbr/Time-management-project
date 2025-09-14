package tn.esprit.stage_project.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long userId;

    @Column(nullable = false, unique = true)
    private String email;

    @Column
    private String outlookEmail;

    @Enumerated(EnumType.STRING)
    private Role role;

    @Column
    private String accessToken;

    @Column
    private String refreshToken;

    public enum Role {
        ENSEIGNANT, ÉTUDIANT, PERSONNEL
    }
}