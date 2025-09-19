/**
 * Learning Progress Utilities
 * 
 * Manages user learning progress and recent activity tracking
 */

export interface LearningPath {
  id: string;
  name: string;
  lastAccessed: Date;
  progress: number;
  totalTopics: number;
  completedTopics: number;
}

export interface RecentActivity {
  pathId: string;
  pathName: string;
  activityType: 'visualization' | 'quiz' | 'coding' | 'checkin';
  timestamp: Date;
  score?: number;
}

// Mock data for demonstration
const mockLearningPaths: LearningPath[] = [
  {
    id: 'sorting',
    name: 'Sorting Algorithms',
    lastAccessed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    progress: 75,
    totalTopics: 3,
    completedTopics: 2,
  },
  {
    id: 'searching',
    name: 'Search Algorithms',
    lastAccessed: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    progress: 30,
    totalTopics: 2,
    completedTopics: 0,
  },
  {
    id: 'trees',
    name: 'Tree Algorithms',
    lastAccessed: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
    progress: 10,
    totalTopics: 4,
    completedTopics: 0,
  },
];

const mockRecentActivities: RecentActivity[] = [
  {
    pathId: 'sorting',
    pathName: 'Sorting Algorithms',
    activityType: 'quiz',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    score: 85,
  },
  {
    pathId: 'sorting',
    pathName: 'Sorting Algorithms',
    activityType: 'visualization',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    pathId: 'sorting',
    pathName: 'Sorting Algorithms',
    activityType: 'coding',
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    score: 90,
  },
];

/**
 * Get the most recently accessed learning path
 */
export const getLastAccessedPath = (): LearningPath | null => {
  if (mockLearningPaths.length === 0) return null;
  
  return mockLearningPaths.reduce((latest, current) => 
    current.lastAccessed > latest.lastAccessed ? current : latest
  );
};

/**
 * Get recent learning activities (last 7 days)
 */
export const getRecentActivities = (): RecentActivity[] => {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  return mockRecentActivities
    .filter(activity => activity.timestamp >= sevenDaysAgo)
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

/**
 * Get overall learning progress across all paths
 */
export const getOverallProgress = (): number => {
  if (mockLearningPaths.length === 0) return 0;
  
  const totalProgress = mockLearningPaths.reduce((sum, path) => sum + path.progress, 0);
  return Math.round(totalProgress / mockLearningPaths.length);
};

/**
 * Get current learning streak (consecutive days with activity)
 */
export const getStreakCount = (): number => {
  const activities = getRecentActivities();
  if (activities.length === 0) return 0;
  
  // Simple streak calculation - count consecutive days with activity
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < 30; i++) { // Check last 30 days
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    
    const hasActivity = activities.some(activity => {
      const activityDate = new Date(activity.timestamp);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate.getTime() === checkDate.getTime();
    });
    
    if (hasActivity) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

/**
 * Record a new learning activity
 */
export const recordActivity = (
  pathId: string,
  pathName: string,
  activityType: 'visualization' | 'quiz' | 'coding' | 'checkin',
  score?: number
): void => {
  const newActivity: RecentActivity = {
    pathId,
    pathName,
    activityType,
    timestamp: new Date(),
    score,
  };
  
  // In a real app, this would save to AsyncStorage or a database
  mockRecentActivities.unshift(newActivity);
  
  // Update the last accessed time for the learning path
  const path = mockLearningPaths.find(p => p.id === pathId);
  if (path) {
    path.lastAccessed = new Date();
  }
};

/**
 * Update learning path progress
 */
export const updatePathProgress = (pathId: string, progress: number): void => {
  const path = mockLearningPaths.find(p => p.id === pathId);
  if (path) {
    path.progress = Math.min(100, Math.max(0, progress));
  }
};

/**
 * Get learning statistics
 */
export const getLearningStats = () => {
  const lastPath = getLastAccessedPath();
  const recentActivities = getRecentActivities();
  const overallProgress = getOverallProgress();
  const streak = getStreakCount();
  
  return {
    lastAccessedPath: lastPath,
    recentActivities,
    overallProgress,
    streak,
    totalPaths: mockLearningPaths.length,
    totalActivities: mockRecentActivities.length,
  };
};
