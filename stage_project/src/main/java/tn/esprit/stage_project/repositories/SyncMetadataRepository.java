package tn.esprit.stage_project.repositories;


import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.stage_project.entities.SyncMetadata;

public interface SyncMetadataRepository extends JpaRepository<SyncMetadata, Long> {
}
