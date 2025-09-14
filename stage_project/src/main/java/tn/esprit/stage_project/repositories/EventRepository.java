package tn.esprit.stage_project.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.stage_project.entities.Event;

public interface EventRepository extends JpaRepository<Event, Long> {
}
