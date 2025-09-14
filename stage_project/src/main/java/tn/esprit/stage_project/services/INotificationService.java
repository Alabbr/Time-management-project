package tn.esprit.stage_project.services;

import tn.esprit.stage_project.entities.Notification;

import java.util.List;

public interface INotificationService {
    Notification createNotification(Notification notification);
    Notification getNotificationById(Long id);
    List<Notification> getAllNotifications();
    Notification updateNotification(Long id, Notification notification);
    void deleteNotification(Long id);
}
