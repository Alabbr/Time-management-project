package tn.esprit.stage_project.entities;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "sync_metadata")
@Data
public class SyncMetadata {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long syncId;

    @ManyToOne
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    @Column
    private String outlookEventId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column
    private LocalDateTime lastSynced;

    @Enumerated(EnumType.STRING)
    private SyncStatus status;

    public enum SyncStatus {
        EN_ATTENTE, SYNCHRONISÉ, ÉCHOUÉ
    }
}