import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export interface ActivityLog {
  id: string;
  type: 'post' | 'comment' | 'like' | 'follow' | 'save' | 'unlike' | 'unsave' | 'unfollow';
  title: string;
  description: string;
  timestamp: Date;
  relatedId?: string; // ID of the post/comment/user
}

interface ActivityContextType {
  activities: ActivityLog[];
  addActivity: (activity: Omit<ActivityLog, 'id' | 'timestamp'>) => void;
  clearActivities: () => void;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export function ActivityProvider({ children }: { children: ReactNode }) {
  const [activities, setActivities] = useState<ActivityLog[]>([]);

  const addActivity = useCallback((activity: Omit<ActivityLog, 'id' | 'timestamp'>) => {
    const newActivity: ActivityLog = {
      ...activity,
      id: generateId(),
      timestamp: new Date(),
    };
    setActivities(prev => [newActivity, ...prev]);
  }, []);

  const clearActivities = useCallback(() => {
    setActivities([]);
  }, []);

  const value: ActivityContextType = {
    activities,
    addActivity,
    clearActivities,
  };

  return (
    <ActivityContext.Provider value={value}>
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const context = useContext(ActivityContext);
  if (context === undefined) {
    throw new Error('useActivity must be used within an ActivityProvider');
  }
  return context;
}
