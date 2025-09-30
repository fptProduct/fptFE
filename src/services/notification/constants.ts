export const NotificationEndPoints = {
  CreateNotification: "/client/teams/:id/notifications",
  GetNotification: "/client/teams/:id/notifications",
  GetNotificationDetail: "/client/teams/:id/notifications/:notificationId",
  UpdateNotification: "/client/teams/:id/notifications/:notificationId",
  DeleteNotification: "/client/teams/:id/notifications/:notificationId",
  CreateNotificationTemplate: "/client/teams/:id/notification-templates",
  GetNotificationTemplate: "/client/teams/:id/notification-templates",
  GetNotificationTemplateDetail:
    "/client/teams/:id/notification-templates/:templateId",
  UpdateNotificationTemplate:
    "/client/teams/:id/notification-templates/:templateId",
  DeleteNotificationTemplate:
    "/client/teams/:id/notification-templates/:templateId",
};
