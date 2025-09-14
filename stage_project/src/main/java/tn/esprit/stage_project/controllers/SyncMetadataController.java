package tn.esprit.stage_project.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.stage_project.entities.SyncMetadata;
import tn.esprit.stage_project.services.ISyncMetadataService;

import java.util.List;

@RestController
@RequestMapping("/api/sync-metadata")
@RequiredArgsConstructor
@Tag(name = "SyncMetadata Management", description = "APIs for managing sync metadata")
public class SyncMetadataController {
    private final ISyncMetadataService syncMetadataService;

    @PostMapping
    @Operation(summary = "Create a new sync metadata")
    public ResponseEntity<SyncMetadata> createSyncMetadata(@RequestBody SyncMetadata syncMetadata) {
        return new ResponseEntity<>(syncMetadataService.createSyncMetadata(syncMetadata), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get sync metadata by ID")
    public ResponseEntity<SyncMetadata> getSyncMetadataById(@PathVariable Long id) {
        return ResponseEntity.ok(syncMetadataService.getSyncMetadataById(id));
    }

    @GetMapping
    @Operation(summary = "Get all sync metadata")
    public ResponseEntity<List<SyncMetadata>> getAllSyncMetadata() {
        return ResponseEntity.ok(syncMetadataService.getAllSyncMetadata());
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update sync metadata")
    public ResponseEntity<SyncMetadata> updateSyncMetadata(@PathVariable Long id, @RequestBody SyncMetadata syncMetadata) {
        return ResponseEntity.ok(syncMetadataService.updateSyncMetadata(id, syncMetadata));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete sync metadata")
    public ResponseEntity<Void> deleteSyncMetadata(@PathVariable Long id) {
        syncMetadataService.deleteSyncMetadata(id);
        return ResponseEntity.noContent().build();
    }
}