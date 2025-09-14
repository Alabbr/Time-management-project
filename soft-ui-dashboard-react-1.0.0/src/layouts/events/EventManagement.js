import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSoftUIController } from "context";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import { Select, MenuItem } from "@mui/material";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import ICAL from "ical.js"; // Ajout de l'importation de ical.js

const EventManagement = () => {
    const [controller] = useSoftUIController();
    const { sidenavColor } = controller;
    const [events, setEvents] = useState([]);
    const [newEvent, setNewEvent] = useState({
        title: "",
        description: "",
        startTime: "",
        endTime: "",
        location: "",
        type: "COURS",
        createdBy: { userId: 1 },
    });
    const [error, setError] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);

    const API_URL = "http://localhost:8089/api";
    const OUTLOOK_ICS_URL = "https://outlook.office365.com/owa/calendar/c191e958feac43a3912ae9163d67ed58@esprit.tn/32cecdf0c2254d36bbb7e0c4998a49612626494156591609665/calendar.ics";

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await axios.get(`${API_URL}/events`);
                if (response.data && Array.isArray(response.data)) {
                    setEvents(response.data);
                } else {
                    setEvents([]);
                    setError("Les données des événements sont mal formatées ou absentes");
                }
            } catch (err) {
                setError("Erreur lors du chargement des événements : " + (err.message || "Connexion au serveur échouée"));
                setEvents([]);
            }
        };
        fetchEvents();

        // Importer et parser les événements depuis Outlook ICS
        fetch(OUTLOOK_ICS_URL)
            .then((response) => response.text())
            .then((data) => {
                const jcalData = ICAL.parse(data);
                const comp = new ICAL.Component(jcalData);
                const vevents = comp.getAllSubcomponents("vevent");
                const outlookEvents = vevents.map((vevent) => {
                    const summary = vevent.getFirstPropertyValue("summary");
                    const start = vevent.getFirstPropertyValue("dtstart").toJSDate();
                    const end = vevent.getFirstPropertyValue("dtend") ? vevent.getFirstPropertyValue("dtend").toJSDate() : start; // Gestion si end est absent
                    return { title: summary || "Sans titre", start, end, allDay: !vevent.getFirstPropertyValue("dtend") }; // Ajout de allDay si nécessaire
                });
                setEvents((prevEvents) => [...prevEvents, ...outlookEvents]);
            })
            .catch((err) => console.error("Erreur ICS : ", err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${API_URL}/events`, {
                ...newEvent,
                startTime: new Date(newEvent.startTime).toISOString(),
                endTime: new Date(newEvent.endTime).toISOString(),
            });
            if (response.data) {
                setEvents([...events, response.data]);
                setNewEvent({
                    title: "",
                    description: "",
                    startTime: "",
                    endTime: "",
                    location: "",
                    type: "COURS",
                    createdBy: { userId: 1 },
                });
            } else {
                setError("Réponse inattendue du serveur lors de la création");
            }
        } catch (err) {
            setError("Erreur lors de la création de l'événement : " + (err.message || "Problème de connexion"));
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!selectedEvent) return;
        try {
            const response = await axios.put(`${API_URL}/events/${selectedEvent.eventId}`, {
                ...selectedEvent,
                startTime: new Date(selectedEvent.startTime).toISOString(),
                endTime: new Date(selectedEvent.endTime).toISOString(),
            });
            if (response.data) {
                setEvents(events.map((event) => (event.eventId === selectedEvent.eventId ? response.data : event)));
                setSelectedEvent(null);
            } else {
                setError("Réponse inattendue du serveur lors de la modification");
            }
        } catch (err) {
            setError("Erreur lors de la modification de l'événement : " + (err.message || "Problème de connexion"));
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}/events/${id}`);
            setEvents(events.filter((event) => event.eventId !== id));
        } catch (err) {
            setError("Erreur lors de la suppression de l'événement : " + (err.message || "Problème de connexion"));
        }
    };

    const handleEdit = (event) => {
        setSelectedEvent({ ...event });
    };

    const handleEventClick = (info) => {
        const event = events.find((e) => e.eventId === info.event.id);
        if (event) {
            setSelectedEvent(event);
        }
    };

    const calendarEvents = events.map((event) => ({
        id: event.eventId,
        title: event.title,
        start: new Date(event.startTime).toISOString(),
        end: new Date(event.endTime).toISOString(),
        allDay: !event.endTime || new Date(event.startTime).toDateString() === new Date(event.endTime).toDateString(), // Détection des événements d'une journée
    }));

    return (
        <SoftBox p={3}>
            <SoftTypography variant="h4" color={sidenavColor}>
                Gestion des événements
            </SoftTypography>
            {error && <SoftTypography color="error" mb={2}>{error}</SoftTypography>}

            <SoftBox component="form" onSubmit={handleSubmit} mt={3}>
                <SoftBox mb={2}>
                    <SoftTypography variant="caption">Titre</SoftTypography>
                    <SoftInput
                        type="text"
                        value={newEvent.title}
                        onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                        required
                    />
                </SoftBox>
                <SoftBox mb={2}>
                    <SoftTypography variant="caption">Description</SoftTypography>
                    <SoftInput
                        multiline
                        rows={4}
                        value={newEvent.description}
                        onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    />
                </SoftBox>
                <SoftBox mb={2}>
                    <SoftTypography variant="caption">Date de début</SoftTypography>
                    <SoftInput
                        type="datetime-local"
                        value={newEvent.startTime}
                        onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })}
                        required
                    />
                </SoftBox>
                <SoftBox mb={2}>
                    <SoftTypography variant="caption">Date de fin</SoftTypography>
                    <SoftInput
                        type="datetime-local"
                        value={newEvent.endTime}
                        onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })}
                        required
                    />
                </SoftBox>
                <SoftBox mb={2}>
                    <SoftTypography variant="caption">Lieu</SoftTypography>
                    <SoftInput
                        type="text"
                        value={newEvent.location}
                        onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    />
                </SoftBox>
                <SoftBox mb={2}>
                    <SoftTypography variant="caption">Type</SoftTypography>
                    <Select
                        value={newEvent.type}
                        onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                        fullWidth
                        variant="outlined"
                        sx={{ height: "2.5rem" }}
                    >
                        <MenuItem value="COURS">Cours</MenuItem>
                        <MenuItem value="EXAMEN">Examen</MenuItem>
                        <MenuItem value="RÉUNION">Réunion</MenuItem>
                    </Select>
                </SoftBox>
                <SoftButton type="submit" variant="gradient" color={sidenavColor}>
                    Créer lévénement
                </SoftButton>
            </SoftBox>

            {selectedEvent && (
                <SoftBox component="form" onSubmit={handleUpdate} mt={3}>
                    <SoftBox mb={2}>
                        <SoftTypography variant="caption">Titre</SoftTypography>
                        <SoftInput
                            type="text"
                            value={selectedEvent.title}
                            onChange={(e) => setSelectedEvent({ ...selectedEvent, title: e.target.value })}
                            required
                        />
                    </SoftBox>
                    <SoftBox mb={2}>
                        <SoftTypography variant="caption">Description</SoftTypography>
                        <SoftInput
                            multiline
                            rows={4}
                            value={selectedEvent.description}
                            onChange={(e) => setSelectedEvent({ ...selectedEvent, description: e.target.value })}
                        />
                    </SoftBox>
                    <SoftBox mb={2}>
                        <SoftTypography variant="caption">Date de début</SoftTypography>
                        <SoftInput
                            type="datetime-local"
                            value={selectedEvent.startTime}
                            onChange={(e) => setSelectedEvent({ ...selectedEvent, startTime: e.target.value })}
                            required
                        />
                    </SoftBox>
                    <SoftBox mb={2}>
                        <SoftTypography variant="caption">Date de fin</SoftTypography>
                        <SoftInput
                            type="datetime-local"
                            value={selectedEvent.endTime}
                            onChange={(e) => setSelectedEvent({ ...selectedEvent, endTime: e.target.value })}
                            required
                        />
                    </SoftBox>
                    <SoftBox mb={2}>
                        <SoftTypography variant="caption">Lieu</SoftTypography>
                        <SoftInput
                            type="text"
                            value={selectedEvent.location}
                            onChange={(e) => setSelectedEvent({ ...selectedEvent, location: e.target.value })}
                        />
                    </SoftBox>
                    <SoftBox mb={2}>
                        <SoftTypography variant="caption">Type</SoftTypography>
                        <Select
                            value={selectedEvent.type}
                            onChange={(e) => setSelectedEvent({ ...selectedEvent, type: e.target.value })}
                            fullWidth
                            variant="outlined"
                            sx={{ height: "2.5rem" }}
                        >
                            <MenuItem value="COURS">Cours</MenuItem>
                            <MenuItem value="EXAMEN">Examen</MenuItem>
                            <MenuItem value="RÉUNION">Réunion</MenuItem>
                        </Select>
                    </SoftBox>
                    <SoftButton type="submit" variant="gradient" color="info">
                        Sauvegarder les modifications
                    </SoftButton>
                    <SoftButton
                        variant="gradient"
                        color="error"
                        onClick={() => setSelectedEvent(null)}
                        sx={{ ml: 2 }}
                    >
                        Annuler
                    </SoftButton>
                </SoftBox>
            )}

            <SoftBox mt={4}>
                <SoftTypography variant="h5">Calendrier des événements</SoftTypography>
                <FullCalendar
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    events={calendarEvents}
                    eventClick={handleEventClick}
                    height="auto"
                />
            </SoftBox>
        </SoftBox>
    );
};

export default EventManagement;