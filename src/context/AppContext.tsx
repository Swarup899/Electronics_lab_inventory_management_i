import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Component, InventoryMovement, User, Notification, DashboardMetrics } from '../types';
import { storage } from '../utils/storage';
import { initialComponents, initialUsers } from '../data/mockData';

interface AppState {
  components: Component[];
  movements: InventoryMovement[];
  users: User[];
  notifications: Notification[];
  currentUser: User | null;
  isAuthenticated: boolean;
}

type AppAction =
  | { type: 'SET_COMPONENTS'; payload: Component[] }
  | { type: 'ADD_COMPONENT'; payload: Component }
  | { type: 'UPDATE_COMPONENT'; payload: Component }
  | { type: 'DELETE_COMPONENT'; payload: string }
  | { type: 'ADD_MOVEMENT'; payload: InventoryMovement }
  | { type: 'SET_MOVEMENTS'; payload: InventoryMovement[] }
  | { type: 'SET_USERS'; payload: User[] }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'SET_NOTIFICATIONS'; payload: Notification[] }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'SET_CURRENT_USER'; payload: User | null }
  | { type: 'LOGOUT' };

const initialState: AppState = {
  components: [],
  movements: [],
  users: [],
  notifications: [],
  currentUser: null,
  isAuthenticated: false,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_COMPONENTS':
      return { ...state, components: action.payload };
    case 'ADD_COMPONENT':
      return { ...state, components: [...state.components, action.payload] };
    case 'UPDATE_COMPONENT':
      return {
        ...state,
        components: state.components.map(c => 
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case 'DELETE_COMPONENT':
      return {
        ...state,
        components: state.components.filter(c => c.id !== action.payload),
      };
    case 'SET_MOVEMENTS':
      return { ...state, movements: action.payload };
    case 'ADD_MOVEMENT':
      return { ...state, movements: [...state.movements, action.payload] };
    case 'SET_USERS':
      return { ...state, users: action.payload };
    case 'ADD_USER':
      return { ...state, users: [...state.users, action.payload] };
    case 'SET_NOTIFICATIONS':
      return { ...state, notifications: action.payload };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
      };
    case 'SET_CURRENT_USER':
      return {
        ...state,
        currentUser: action.payload,
        isAuthenticated: !!action.payload,
      };
    case 'LOGOUT':
      return {
        ...state,
        currentUser: null,
        isAuthenticated: false,
      };
    default:
      return state;
  }
};

interface AppContextType extends AppState {
  dispatch: React.Dispatch<AppAction>;
  login: (username: string, password: string) => boolean;
  signup: (username: string, password: string) => boolean;
  logout: () => void;
  addComponent: (component: Omit<Component, 'id' | 'createdAt'>) => void;
  updateComponent: (component: Component) => void;
  deleteComponent: (id: string) => void;
  addInventoryMovement: (movement: Omit<InventoryMovement, 'id' | 'dateTime'>) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  getDashboardMetrics: () => DashboardMetrics;
  checkAndGenerateNotifications: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize data on mount
  useEffect(() => {
    // Initialize components if empty
    let components = storage.getComponents();
    if (components.length === 0) {
      components = initialComponents;
      storage.setComponents(components);
    }
    dispatch({ type: 'SET_COMPONENTS', payload: components });

    // Initialize users if empty
    let users = storage.getUsers();
    if (users.length === 0) {
      users = initialUsers;
      storage.setUsers(users);
    }
    dispatch({ type: 'SET_USERS', payload: users });

    // Load other data
    dispatch({ type: 'SET_MOVEMENTS', payload: storage.getMovements() });
    dispatch({ type: 'SET_NOTIFICATIONS', payload: storage.getNotifications() });
    
    // Check for current user
    const currentUser = storage.getCurrentUser();
    if (currentUser) {
      dispatch({ type: 'SET_CURRENT_USER', payload: currentUser });
    }
  }, []);

  // Auto-save to localStorage when state changes
  useEffect(() => {
    if (state.components.length > 0) {
      storage.setComponents(state.components);
    }
  }, [state.components]);

  useEffect(() => {
    if (state.movements.length > 0) {
      storage.setMovements(state.movements);
    }
  }, [state.movements]);

  useEffect(() => {
    if (state.users.length > 0) {
      storage.setUsers(state.users);
    }
  }, [state.users]);

  useEffect(() => {
    storage.setNotifications(state.notifications);
  }, [state.notifications]);

  useEffect(() => {
    storage.setCurrentUser(state.currentUser);
  }, [state.currentUser]);

  // Check for notifications periodically
  useEffect(() => {
    const interval = setInterval(() => {
      checkAndGenerateNotifications();
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [state.components, state.movements]);

  const signup = (username: string, password: string): boolean => {
    // Check if username already exists
    const userExists = state.users.some(u => u.username === username);
    if (userExists) {
      return false;
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      username,
      role: 'user'
    };

    dispatch({ type: 'ADD_USER', payload: newUser });
    dispatch({ type: 'SET_CURRENT_USER', payload: newUser });
    return true;
  };

  const login = (username: string, password: string): boolean => {
    // Simple authentication - in real app, this would be secure
    const user = state.users.find(u => u.username === username);
    if (user && password === 'password') {
      dispatch({ type: 'SET_CURRENT_USER', payload: user });
      return true;
    }
    return false;
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const addComponent = (componentData: Omit<Component, 'id' | 'createdAt'>) => {
    const component: Component = {
      ...componentData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_COMPONENT', payload: component });
  };

  const updateComponent = (component: Component) => {
    dispatch({ type: 'UPDATE_COMPONENT', payload: component });
  };

  const deleteComponent = (id: string) => {
    dispatch({ type: 'DELETE_COMPONENT', payload: id });
  };

  const addInventoryMovement = (movementData: Omit<InventoryMovement, 'id' | 'dateTime'>) => {
    const movement: InventoryMovement = {
      ...movementData,
      id: Date.now().toString(),
      dateTime: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_MOVEMENT', payload: movement });

    // Update component quantity and last movement
    const component = state.components.find(c => c.id === movement.componentId);
    if (component) {
      const newQuantity = movement.type === 'inward' 
        ? component.quantity + movement.quantity
        : component.quantity - movement.quantity;
      
      const updatedComponent: Component = {
        ...component,
        quantity: Math.max(0, newQuantity),
        lastMovement: movement.dateTime,
      };
      dispatch({ type: 'UPDATE_COMPONENT', payload: updatedComponent });
    }
  };

  const addUser = (userData: Omit<User, 'id'>) => {
    const user: User = {
      ...userData,
      id: Date.now().toString(),
    };
    dispatch({ type: 'ADD_USER', payload: user });
  };

  const getDashboardMetrics = (): DashboardMetrics => {
    const totalComponents = state.components.length;
    const lowStockComponents = state.components.filter(c => c.quantity <= c.criticalLowThreshold);
    const oldStockComponents = state.components.filter(c => {
      if (!c.lastMovement) return true;
      const lastMovement = new Date(c.lastMovement);
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
      return lastMovement < threeMonthsAgo;
    });

    const totalValue = state.components.reduce((sum, c) => sum + (c.quantity * c.unitPrice), 0);

    // Generate monthly data for charts
    const now = new Date();
    const monthlyInward: { month: string; count: number; quantity: number }[] = [];
    const monthlyOutward: { month: string; count: number; quantity: number }[] = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthStr = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      
      const inwardMovements = state.movements.filter(m => {
        const movementDate = new Date(m.dateTime);
        return m.type === 'inward' && 
               movementDate.getMonth() === date.getMonth() && 
               movementDate.getFullYear() === date.getFullYear();
      });

      const outwardMovements = state.movements.filter(m => {
        const movementDate = new Date(m.dateTime);
        return m.type === 'outward' && 
               movementDate.getMonth() === date.getMonth() && 
               movementDate.getFullYear() === date.getFullYear();
      });

      monthlyInward.push({
        month: monthStr,
        count: inwardMovements.length,
        quantity: inwardMovements.reduce((sum, m) => sum + m.quantity, 0),
      });

      monthlyOutward.push({
        month: monthStr,
        count: outwardMovements.length,
        quantity: outwardMovements.reduce((sum, m) => sum + m.quantity, 0),
      });
    }

    return {
      totalComponents,
      lowStockCount: lowStockComponents.length,
      oldStockCount: oldStockComponents.length,
      totalValue,
      monthlyInward,
      monthlyOutward,
    };
  };

  const checkAndGenerateNotifications = () => {
    const now = new Date();
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    state.components.forEach(component => {
      // Check for low stock
      if (component.quantity <= component.criticalLowThreshold) {
        const existingNotification = state.notifications.find(n => 
          n.type === 'low-stock' && n.componentId === component.id && !n.read
        );

        if (!existingNotification) {
          const notification: Notification = {
            id: `low-${component.id}-${Date.now()}`,
            type: 'low-stock',
            componentId: component.id,
            componentName: component.name,
            message: `${component.name} is running low (${component.quantity} remaining)`,
            createdAt: now.toISOString(),
            read: false,
          };
          dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
        }
      }

      // Check for old stock
      if (!component.lastMovement || new Date(component.lastMovement) < threeMonthsAgo) {
        const existingNotification = state.notifications.find(n => 
          n.type === 'old-stock' && n.componentId === component.id && !n.read
        );

        if (!existingNotification) {
          const notification: Notification = {
            id: `old-${component.id}-${Date.now()}`,
            type: 'old-stock',
            componentId: component.id,
            componentName: component.name,
            message: `${component.name} hasn't been used in over 3 months`,
            createdAt: now.toISOString(),
            read: false,
          };
          dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
        }
      }
    });
  };

  const contextValue: AppContextType = {
    ...state,
    dispatch,
    login,
    signup,
    logout,
    addComponent,
    updateComponent,
    deleteComponent,
    addInventoryMovement,
    addUser,
    getDashboardMetrics,
    checkAndGenerateNotifications,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};