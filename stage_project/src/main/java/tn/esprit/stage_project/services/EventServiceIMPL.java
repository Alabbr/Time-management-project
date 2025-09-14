package tn.esprit.stage_project.services;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import tn.esprit.stage_project.entities.Event;
import tn.esprit.stage_project.repositories.EventRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class EventServiceIMPL implements IEventService {
    private final EventRepository eventRepository;

    @Override
    public Event createEvent(Event event) {
        log.info("Creating event: {}", event.getTitle());
        return eventRepository.save(event);
    }

    @Override
    public Event getEventById(Long id) {
        log.info("Fetching event with ID: {}", id);
        return eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with ID: " + id));
    }

    @Override
    public List<Event> getAllEvents() {
        log.info("Fetching all events");
        return eventRepository.findAll();
    }

    @Override
    public Event updateEvent(Long id, Event event) {
        log.info("Updating event with ID: {}", id);
        Event existingEvent = getEventById(id);
        existingEvent.setTitle(event.getTitle());
        existingEvent.setDescription(event.getDescription());
        existingEvent.setStartTime(event.getStartTime());
        existingEvent.setEndTime(event.getEndTime());
        existingEvent.setLocation(event.getLocation());
        existingEvent.setType(event.getType());
        existingEvent.setCreatedBy(event.getCreatedBy());
        return eventRepository.save(existingEvent);
    }

    @Override
    public void deleteEvent(Long id) {
        log.info("Deleting event with ID: {}", id);
        Event event = getEventById(id);
        eventRepository.delete(event);
    }
}
