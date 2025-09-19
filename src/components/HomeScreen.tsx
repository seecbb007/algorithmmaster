/**
 * Home Screen Component
 * 
 * Main landing screen of the algorithm learning app
 * Features algorithm categories and navigation options
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Colors } from '../styles/Colors';
import { getLearningStats, LearningPath, recordActivity } from '../utils/LearningProgress';

interface HomeScreenProps {
  onNavigateToAlgorithm: (algorithmType: string) => void;
}

/**
 * Home Screen Component
 */
export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigateToAlgorithm }) => {
  const [learningStats, setLearningStats] = useState(getLearningStats());
  const [checkedInToday, setCheckedInToday] = useState(false);

  // Load learning progress data
  useEffect(() => {
    const loadProgressData = () => {
      setLearningStats(getLearningStats());
      checkIfCheckedInToday();
    };
    
    loadProgressData();
  }, []);

  // Check if user has already checked in today
  const checkIfCheckedInToday = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const hasCheckedInToday = learningStats.recentActivities.some(activity => {
      const activityDate = new Date(activity.timestamp);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate.getTime() === today.getTime() && activity.activityType === 'checkin';
    });
    
    setCheckedInToday(hasCheckedInToday);
  };

  // Check if a specific day has been checked in
  const isDayCheckedIn = (dayIndex: number) => {
    const today = new Date();
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() - (today.getDay() - 1) + dayIndex); // Calculate the actual date for this day
    targetDate.setHours(0, 0, 0, 0);
    
    return learningStats.recentActivities.some(activity => {
      const activityDate = new Date(activity.timestamp);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate.getTime() === targetDate.getTime() && activity.activityType === 'checkin';
    });
  };

  // Handle check in
  const handleCheckIn = () => {
    if (checkedInToday) {
      Alert.alert('Already Checked In', 'You have already checked in today!');
      return;
    }

    // Record check-in activity
    recordActivity('general', 'Daily Check-in', 'checkin');
    
    // Update local state
    setLearningStats(getLearningStats());
    setCheckedInToday(true);
    
    Alert.alert(
      'Check-in Successful! 🎉',
      `Great job! You've maintained your ${learningStats.streak + 1} day streak!`,
      [{ text: 'Keep Learning!', style: 'default' }]
    );
  };

  const algorithmCategories = [
    {
      id: 'sorting',
      title: 'Sorting Algorithms',
      description: 'Master sorting algorithms with interactive visualization',
      icon: '🔄',
      color: Colors.primary,
      algorithms: ['Bubble Sort', 'Selection Sort'],
      difficulty: 'Beginner',
      estimatedTime: '15-30 min',
    },
    {
      id: 'searching',
      title: 'Search Algorithms',
      description: 'Master linear and binary search (Coming Soon)',
      icon: '🔍',
      color: Colors.secondary,
      algorithms: ['Linear Search', 'Binary Search'],
      difficulty: 'Beginner',
      estimatedTime: '15-25 min',
      comingSoon: true,
    },
    {
      id: 'trees',
      title: 'Tree Algorithms',
      description: 'Explore tree traversal algorithms (Coming Soon)',
      icon: '🌳',
      color: Colors.accent,
      algorithms: ['DFS', 'BFS', 'Tree Traversal'],
      difficulty: 'Intermediate',
      estimatedTime: '20-40 min',
      comingSoon: true,
    },
    {
      id: 'linkedlist',  
      title: 'Linked List',  
      description: 'Master linked list operations and traversal (Coming Soon)',  
      icon: '🔗', 
      color: Colors.success,  
      algorithms: ['Insert', 'Delete', 'Search', 'Reverse'],  
      difficulty: 'Beginner',  
      estimatedTime: '15-30 min',  
      comingSoon: true,
    },
  ];

  const renderCategoryCard = (category: any) => {
    return (
      <TouchableOpacity
        key={category.id}
        style={[styles.categoryCard, { borderLeftColor: category.color }]}
        onPress={() => !category.comingSoon && onNavigateToAlgorithm(category.id)}
        activeOpacity={category.comingSoon ? 1 : 0.8}
        disabled={category.comingSoon}
      >
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Text style={styles.cardIcon}>{category.icon}</Text>
          </View>
          <View style={styles.cardTitleContainer}>
            <Text style={styles.cardTitle}>{category.title}</Text>
            <View style={styles.cardMeta}>
              <View style={[styles.difficultyBadge, { backgroundColor: category.color }]}>
                <Text style={styles.difficultyText}>{category.difficulty}</Text>
              </View>
              <Text style={styles.timeText}>{category.estimatedTime}</Text>
            </View>
          </View>
          {category.comingSoon && (
            <View style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>Soon</Text>
            </View>
          )}
        </View>

        {/* Description */}
        <Text style={[styles.cardDescription, category.comingSoon && styles.disabledText]}>
          {category.description}
        </Text>

        {/* Algorithm Tags */}
        <View style={styles.algorithmTags}>
          {category.algorithms.map((algorithm: string, index: number) => (
            <View key={index} style={[styles.algorithmTag, category.comingSoon && styles.disabledTag]}>
              <Text style={[styles.algorithmText, category.comingSoon && styles.disabledText]}>
                {algorithm}
              </Text>
            </View>
          ))}
        </View>

        {/* Call to Action */}
        {!category.comingSoon && (
          <View style={styles.cardFooter}>
            <Text style={[styles.ctaText, { color: category.color }]}>
              Tap to start learning →
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Welcome Header */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Algorithm Master</Text>
          <Text style={styles.welcomeSubtitle}>
            Master algorithms through interactive visualization
          </Text>
        </View>

        {/* Learning Progress Section */}
        <View style={styles.progressSection}>
          <Text style={styles.sectionTitle}>📊 Learning Progress</Text>
          
          <View style={styles.progressContainer}>
            {/* Circular Progress */}
            <View style={styles.circularProgressContainer}>
              <View style={styles.circularProgress}>
                <Text style={styles.progressPercentage}>{learningStats.overallProgress}%</Text>
                <Text style={styles.progressLabel}>Overall</Text>
              </View>
            </View>
            
            {/* Recent Learning Path */}
            <View style={styles.topicProgressContainer}>
              <Text style={styles.topicTitle}>Recent Learning Path</Text>
              {learningStats.lastAccessedPath ? (
                <View style={styles.recentPathItem}>
                  <View style={styles.pathInfo}>
                    <Text style={styles.pathName}>{learningStats.lastAccessedPath.name}</Text>
                    <Text style={styles.pathProgress}>
                      {learningStats.lastAccessedPath.completedTopics}/{learningStats.lastAccessedPath.totalTopics} topics completed
                    </Text>
                  </View>
                  <View style={styles.pathProgressBar}>
                    <View style={[
                      styles.pathProgressFill, 
                      { width: `${learningStats.lastAccessedPath.progress}%` }
                    ]} />
                  </View>
                  <Text style={styles.pathPercentage}>{learningStats.lastAccessedPath.progress}%</Text>
                </View>
              ) : (
                <Text style={styles.noRecentActivity}>No recent learning activity</Text>
              )}
            </View>
            
            {/* Study Calendar */}
            <View style={styles.calendarContainer}>
              <Text style={styles.calendarTitle}>📅 Study Calendar</Text>
              <View style={styles.calendarGrid}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                  const isToday = index === new Date().getDay() - 1; // Adjust for Monday start
                  const isCompleted = isDayCheckedIn(index); // Only show green if actually checked in
                  
                  return (
                    <View key={day} style={styles.calendarDay}>
                      <Text style={styles.dayLabel}>{day}</Text>
                      <View style={[
                        styles.dayCircle,
                        isCompleted ? styles.dayCompleted : styles.dayPending,
                        isToday && !isCompleted && styles.dayToday
                      ]}>
                        <Text style={[
                          styles.dayNumber,
                          isCompleted ? styles.dayNumberCompleted : styles.dayNumberPending
                        ]}>
                          {index + 1}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>
              <Text style={styles.streakText}>🔥 {learningStats.streak} day streak!</Text>
              <TouchableOpacity 
                style={[
                  styles.checkInButton,
                  checkedInToday && styles.checkInButtonCompleted
                ]}
                onPress={handleCheckIn}
                disabled={checkedInToday}
              >
                <Text style={[
                  styles.checkInButtonText,
                  checkedInToday && styles.checkInButtonTextCompleted
                ]}>
                  {checkedInToday ? '✅ Checked In' : 'Check In'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Algorithm Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Choose Your Learning Path</Text>
          {algorithmCategories.map(renderCategoryCard)}
        </View>

        {/* Learning Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Learning Tips</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipItem}>• Start with sorting algorithms for a solid foundation</Text>
            <Text style={styles.tipItem}>• Practice with different array sizes and patterns</Text>
            <Text style={styles.tipItem}>• Study the Python code to reinforce learning</Text>
            <Text style={styles.tipItem}>• Take your time to understand each step</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  
  scrollView: {
    flex: 1,
  },
  
  scrollContent: {
    padding: 20,
  },
  
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
  },
  
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 8,
    textAlign: 'center',
  },
  
  welcomeSubtitle: {
    fontSize: 18,
    color: Colors.gray700,
    textAlign: 'center',
    marginBottom: 8,
  },
  
  progressSection: {
    marginVertical: 20,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gray900,
    marginBottom: 16,
    textAlign: 'center',
  },

  progressContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },

  // Circular Progress Styles
  circularProgressContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  circularProgress: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 8,
    borderColor: Colors.primary,
  },

  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  progressLabel: {
    fontSize: 12,
    color: Colors.gray600,
    marginTop: 4,
  },

  // Topic Progress Styles
  topicProgressContainer: {
    marginBottom: 20,
  },

  topicTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.gray800,
    marginBottom: 12,
  },

  recentPathItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary + '10',
    borderRadius: 12,
    padding: 16,
  },

  pathInfo: {
    flex: 1,
    marginRight: 12,
  },

  pathName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.gray800,
    marginBottom: 4,
  },

  pathProgress: {
    fontSize: 12,
    color: Colors.gray600,
  },

  pathProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.gray200,
    borderRadius: 4,
    marginRight: 12,
    overflow: 'hidden',
  },

  pathProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },

  pathPercentage: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    minWidth: 40,
    textAlign: 'right',
  },

  noRecentActivity: {
    fontSize: 14,
    color: Colors.gray500,
    fontStyle: 'italic',
    textAlign: 'center',
    padding: 20,
  },

  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  topicName: {
    fontSize: 14,
    color: Colors.gray700,
    width: 100,
    fontWeight: '500',
  },

  topicProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.gray200,
    borderRadius: 4,
    marginHorizontal: 12,
    overflow: 'hidden',
  },

  topicProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },

  topicPercentage: {
    fontSize: 12,
    color: Colors.gray600,
    width: 35,
    textAlign: 'right',
    fontWeight: '600',
  },

  // Calendar Styles
  calendarContainer: {
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
    paddingTop: 16,
  },

  calendarTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.gray800,
    marginBottom: 12,
    textAlign: 'center',
  },

  calendarGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  calendarDay: {
    alignItems: 'center',
    flex: 1,
  },

  dayLabel: {
    fontSize: 12,
    color: Colors.gray600,
    marginBottom: 6,
    fontWeight: '500',
  },

  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },

  dayCompleted: {
    backgroundColor: Colors.success,
  },

  dayPending: {
    backgroundColor: Colors.gray200,
  },

  dayNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.white,
  },

  streakText: {
    fontSize: 14,
    color: Colors.accent,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 16,
  },

  checkInButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },

  checkInButtonCompleted: {
    backgroundColor: Colors.success,
    shadowColor: Colors.success,
  },

  checkInButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  checkInButtonTextCompleted: {
    color: Colors.white,
  },

  dayToday: {
    borderWidth: 2,
    borderColor: Colors.accent,
  },

  dayNumberCompleted: {
    color: Colors.white,
  },

  dayNumberPending: {
    color: Colors.gray500,
  },
  
  categoriesSection: {
    marginBottom: 30,
  },
  
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 20,
    textAlign: 'center',
  },
  
  categoryCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  
  cardIcon: {
    fontSize: 24,
  },
  
  cardTitleContainer: {
    flex: 1,
  },
  
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 6,
  },
  
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 12,
  },
  
  difficultyText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: 'bold',
  },
  
  timeText: {
    fontSize: 12,
    color: Colors.gray600,
  },
  
  comingSoonBadge: {
    backgroundColor: Colors.gray300,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  comingSoonText: {
    fontSize: 11,
    color: Colors.gray700,
    fontWeight: 'bold',
  },
  
  cardDescription: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
    marginBottom: 16,
  },
  
  disabledText: {
    color: Colors.gray500,
  },
  
  algorithmTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  
  algorithmTag: {
    backgroundColor: Colors.gray100,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  
  disabledTag: {
    backgroundColor: Colors.gray200,
  },
  
  algorithmText: {
    fontSize: 12,
    color: Colors.gray700,
    fontWeight: '500',
  },
  
  cardFooter: {
    alignItems: 'flex-end',
  },
  
  ctaText: {
    fontSize: 14,
    fontWeight: '600',
  },
  
  tipsSection: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 16,
  },
  
  tipsList: {
    gap: 8,
  },
  
  tipItem: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },
});