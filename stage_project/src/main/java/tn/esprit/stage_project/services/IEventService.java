package tn.esprit.stage_project.services;

import tn.esprit.stage_project.entities.Event;

import java.util.List;

public interface IEventService {
    Event createEvent(Event event);
    Event getEventById(Long id);
    List<Event> getAllEvents();
    Event updateEvent(Long id, Event event);
    void deleteEvent(Long id);

}
