import React from 'react';
import { Bell, BellOff, AlertTriangle, Clock, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NotificationCenter: React.FC = () => {
  const { notifications, dispatch, components } = useApp();

  const unreadNotifications = notifications.filter(n => !n.read);
  const readNotifications = notifications.filter(n => n.read);

  const markAsRead = (notificationId: string) => {
    dispatch({ type: 'MARK_NOTIFICATION_READ', payload: notificationId });
  };

  const markAllAsRead = () => {
    unreadNotifications.forEach(notification => {
      dispatch({ type: 'MARK_NOTIFICATION_READ', payload: notification.id });
    });
  };

  const getComponent = (componentId: string) => {
    return components.find(c => c.id === componentId);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'low-stock':
        return <AlertTriangle size={20} className="text-red-500" />;
      case 'old-stock':
        return <Clock size={20} className="text-yellow-500" />;
      default:
        return <Bell size={20} className="text-blue-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">
            {unreadNotifications.length} unread notifications
          </p>
        </div>
        {unreadNotifications.length > 0 && (
          <button
            onClick={markAllAsRead}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Check size={16} className="mr-2" />
            Mark All Read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
          <BellOff className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Notifications</h3>
          <p className="text-gray-600">You're all caught up! Notifications will appear here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Unread Notifications */}
          {unreadNotifications.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Unread ({unreadNotifications.length})
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {unreadNotifications.map((notification) => {
                  const component = getComponent(notification.componentId);
                  return (
                    <div key={notification.id} className="p-6 bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mr-4">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900">
                                {notification.componentName}
                              </h4>
                              <p className="text-sm text-gray-700 mt-1">
                                {notification.message}
                              </p>
                              {component && (
                                <div className="mt-2 text-xs text-gray-600">
                                  <span>Location: {component.location}</span>
                                  <span className="mx-2">•</span>
                                  <span>Current Stock: {component.quantity}</span>
                                  {notification.type === 'low-stock' && (
                                    <>
                                      <span className="mx-2">•</span>
                                      <span>Threshold: {component.criticalLowThreshold}</span>
                                    </>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center ml-4">
                              <span className="text-xs text-gray-500">
                                {formatDate(notification.createdAt)}
                              </span>
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="ml-3 p-1 text-blue-600 hover:text-blue-800 transition-colors duration-200"
                                title="Mark as read"
                              >
                                <Check size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Read Notifications */}
          {readNotifications.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Read ({readNotifications.length})
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {readNotifications.slice(0, 10).map((notification) => {
                  const component = getComponent(notification.componentId);
                  return (
                    <div key={notification.id} className="p-6 opacity-60 hover:opacity-80 transition-opacity duration-200">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mr-4">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-sm font-medium text-gray-900">
                                {notification.componentName}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">
                                {notification.message}
                              </p>
                              {component && (
                                <div className="mt-2 text-xs text-gray-500">
                                  <span>Location: {component.location}</span>
                                  <span className="mx-2">•</span>
                                  <span>Current Stock: {component.quantity}</span>
                                </div>
                              )}
                            </div>
                            <span className="text-xs text-gray-400 ml-4">
                              {formatDate(notification.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;