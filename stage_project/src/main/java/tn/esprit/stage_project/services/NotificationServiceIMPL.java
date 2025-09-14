package tn.esprit.stage_project.services;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import tn.esprit.stage_project.entities.Notification;
import tn.esprit.stage_project.repositories.NotificationRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationServiceIMPL  implements INotificationService {

    private final NotificationRepository notificationRepository;

    @Override
    public Notification createNotification(Notification notification) {
        log.info("Creating notification: {}", notification.getMessage());
        return notificationRepository.save(notification);
    }

    @Override
    public Notification getNotificationById(Long id) {
        log.info("Fetching notification with ID: {}", id);
        return notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found with ID: " + id));
    }

    @Override
    public List<Notification> getAllNotifications() {
        log.info("Fetching all notifications");
        return notificationRepository.findAll();
    }

    @Override
    public Notification updateNotification(Long id, Notification notification) {
        log.info("Updating notification with ID: {}", id);
        Notification existingNotification = getNotificationById(id);
        existingNotification.setMessage(notification.getMessage());
        existingNotification.setStatus(notification.getStatus());
        existingNotification.setUser(notification.getUser());
        existingNotification.setEvent(notification.getEvent());
        return notificationRepository.save(existingNotification);
    }

    @Override
    public void deleteNotification(Long id) {
        log.info("Deleting notification with ID: {}", id);
        Notification notification = getNotificationById(id);
        notificationRepository.delete(notification);
    }}
