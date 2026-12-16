
package com.pgfinder.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.pgfinder.dto.NotificationResponse;
import com.pgfinder.service.NotificationService;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public List<NotificationResponse> getNotifications(
            Principal principal) {
        return notificationService.getNotifications(
                principal.getName());
    }

    @GetMapping("/unread")
    public List<NotificationResponse> getUnreadNotifications(
            Principal principal) {
        return notificationService.getUnreadNotifications(
                principal.getName());
    }

    @GetMapping("/unread/count")
    public long getUnreadCount(Principal principal) {
        return notificationService.getUnreadCount(
                principal.getName());
    }

    @PutMapping("/{notificationId}/read")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void markAsRead(
            @PathVariable Long notificationId,
            Principal principal) {
        notificationService.markAsRead(
                notificationId, principal.getName());
    }
}
