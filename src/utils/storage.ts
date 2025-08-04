import { Component, InventoryMovement, User, Notification } from '../types';

const STORAGE_KEYS = {
  COMPONENTS: 'lims_components',
  MOVEMENTS: 'lims_movements',
  USERS: 'lims_users',
  NOTIFICATIONS: 'lims_notifications',
  CURRENT_USER: 'lims_current_user',
};

export const storage = {
  // Components
  getComponents: (): Component[] => {
    const data = localStorage.getItem(STORAGE_KEYS.COMPONENTS);
    return data ? JSON.parse(data) : [];
  },

  setComponents: (components: Component[]) => {
    localStorage.setItem(STORAGE_KEYS.COMPONENTS, JSON.stringify(components));
  },

  // Inventory Movements
  getMovements: (): InventoryMovement[] => {
    const data = localStorage.getItem(STORAGE_KEYS.MOVEMENTS);
    return data ? JSON.parse(data) : [];
  },

  setMovements: (movements: InventoryMovement[]) => {
    localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify(movements));
  },

  // Users
  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  },

  setUsers: (users: User[]) => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  // Notifications
  getNotifications: (): Notification[] => {
    const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return data ? JSON.parse(data) : [];
  },

  setNotifications: (notifications: Notification[]) => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  },

  // Current User
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  // Clear all data
  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};