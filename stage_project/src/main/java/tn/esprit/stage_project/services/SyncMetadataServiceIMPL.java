package tn.esprit.stage_project.services;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import tn.esprit.stage_project.entities.SyncMetadata;
import tn.esprit.stage_project.repositories.SyncMetadataRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class SyncMetadataServiceIMPL implements ISyncMetadataService {

    private final SyncMetadataRepository syncMetadataRepository;

    @Override
    public SyncMetadata createSyncMetadata(SyncMetadata syncMetadata) {
        log.info("Creating sync metadata for event ID: {}", syncMetadata.getEvent().getEventId());
        return syncMetadataRepository.save(syncMetadata);
    }

    @Override
    public SyncMetadata getSyncMetadataById(Long id) {
        log.info("Fetching sync metadata with ID: {}", id);
        return syncMetadataRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("SyncMetadata not found with ID: " + id));
    }

    @Override
    public List<SyncMetadata> getAllSyncMetadata() {
        log.info("Fetching all sync metadata");
        return syncMetadataRepository.findAll();
    }

    @Override
    public SyncMetadata updateSyncMetadata(Long id, SyncMetadata syncMetadata) {
        log.info("Updating sync metadata with ID: {}", id);
        SyncMetadata existingSyncMetadata = getSyncMetadataById(id);
        existingSyncMetadata.setEvent(syncMetadata.getEvent());
        existingSyncMetadata.setOutlookEventId(syncMetadata.getOutlookEventId());
        existingSyncMetadata.setUser(syncMetadata.getUser());
        existingSyncMetadata.setLastSynced(syncMetadata.getLastSynced());
        existingSyncMetadata.setStatus(syncMetadata.getStatus());
        return syncMetadataRepository.save(existingSyncMetadata);
    }

    @Override
    public void deleteSyncMetadata(Long id) {
        log.info("Deleting sync metadata with ID: {}", id);
        SyncMetadata syncMetadata = getSyncMetadataById(id);
        syncMetadataRepository.delete(syncMetadata);
    }}
