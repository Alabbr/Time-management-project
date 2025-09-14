package tn.esprit.stage_project.services;

import tn.esprit.stage_project.entities.SyncMetadata;

import java.util.List;

public interface ISyncMetadataService {
    SyncMetadata createSyncMetadata(SyncMetadata syncMetadata);
    SyncMetadata getSyncMetadataById(Long id);
    List<SyncMetadata> getAllSyncMetadata();
    SyncMetadata updateSyncMetadata(Long id, SyncMetadata syncMetadata);
    void deleteSyncMetadata(Long id);
}
