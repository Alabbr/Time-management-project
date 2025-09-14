package tn.esprit.stage_project.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.stage_project.entities.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
}
