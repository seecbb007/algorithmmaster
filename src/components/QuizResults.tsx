/**
 * Quiz Results Component
 * 
 * Shows quiz completion results with score and encouragement
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors } from '../styles/Colors';

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  algorithmName?: string;
  onRetakeQuiz: () => void;
  onContinueLearning: () => void;
  onClose: () => void;
}

/**
 * Quiz Results Component
 */
export const QuizResults: React.FC<QuizResultsProps> = ({
  score,
  totalQuestions,
  algorithmName = 'Algorithm',
  onRetakeQuiz,
  onContinueLearning,
  onClose,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getPerformanceData = () => {
    if (percentage >= 90) {
      return {
        emoji: '🏆',
        title: 'Excellent!',
        message: `Outstanding! You have mastered ${algorithmName} concepts!`,
        color: Colors.success,
        bgColor: Colors.successLight,
      };
    } else if (percentage >= 70) {
      return {
        emoji: '🎉',
        title: 'Great Job!',
        message: `Well done! You have a solid understanding of ${algorithmName}.`,
        color: Colors.primary,
        bgColor: Colors.primaryLight,
      };
    } else if (percentage >= 50) {
      return {
        emoji: '📚',
        title: 'Good Effort!',
        message: 'You\'re on the right track! Review the concepts and try again.',
        color: Colors.warning,
        bgColor: '#FFF8E1',
      };
    } else {
      return {
        emoji: '💪',
        title: 'Keep Learning!',
        message: 'Don\'t give up! Practice makes perfect. Review the algorithm and try again.',
        color: Colors.accent,
        bgColor: Colors.errorLight,
      };
    }
  };

  const performance = getPerformanceData();

  const achievements = [];
  if (score === totalQuestions) achievements.push('🎯 Perfect Score');
  if (percentage >= 80) achievements.push('⭐ Algorithm Master');
  if (percentage >= 60) achievements.push('🧠 Quick Learner');
  if (score > 0) achievements.push('🚀 Getting Started');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎯 Quiz Complete!</Text>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Score Display */}
        <View style={[styles.scoreContainer, { backgroundColor: performance.bgColor }]}>
          <Text style={styles.emoji}>{performance.emoji}</Text>
          <Text style={[styles.performanceTitle, { color: performance.color }]}>
            {performance.title}
          </Text>
          <View style={styles.scoreDisplay}>
            <Text style={styles.scoreText}>{score}</Text>
            <Text style={styles.scoreDivider}>/</Text>
            <Text style={styles.totalText}>{totalQuestions}</Text>
          </View>
          <Text style={styles.percentageText}>{percentage}%</Text>
          <Text style={styles.performanceMessage}>{performance.message}</Text>
        </View>

        {/* Achievements */}
        {achievements.length > 0 && (
          <View style={styles.achievementsContainer}>
            <Text style={styles.achievementsTitle}>🏅 Achievements Unlocked</Text>
            <View style={styles.achievementsList}>
              {achievements.map((achievement, index) => (
                <View key={index} style={styles.achievementItem}>
                  <Text style={styles.achievementText}>{achievement}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Detailed Breakdown */}
        <View style={styles.breakdownContainer}>
          <Text style={styles.breakdownTitle}>📊 Performance Breakdown</Text>
          
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Correct Answers:</Text>
            <Text style={[styles.statValue, { color: Colors.success }]}>{score}</Text>
          </View>
          
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Incorrect Answers:</Text>
            <Text style={[styles.statValue, { color: Colors.error }]}>{totalQuestions - score}</Text>
          </View>
          
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Accuracy Rate:</Text>
            <Text style={[styles.statValue, { color: Colors.primary }]}>{percentage}%</Text>
          </View>
        </View>

        {/* Learning Tips */}
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Learning Tips</Text>
          <View style={styles.tipsList}>
            {percentage < 70 && (
              <Text style={styles.tipItem}>
                • Review the ${algorithmName} visualization step by step
              </Text>
            )}
            <Text style={styles.tipItem}>
              • Practice with different array sizes and patterns
            </Text>
            <Text style={styles.tipItem}>
              • Try to trace through the algorithm manually
            </Text>
            <Text style={styles.tipItem}>
              • Compare ${algorithmName} with other sorting algorithms
            </Text>
            {percentage >= 80 && (
              <Text style={styles.tipItem}>
                • Ready to learn Selection Sort and Insertion Sort!
              </Text>
            )}
          </View>
        </View>

        {/* Next Steps */}
        <View style={styles.nextStepsContainer}>
          <Text style={styles.nextStepsTitle}>🎯 What's Next?</Text>
          
          {percentage < 70 ? (
            <View style={styles.suggestion}>
              <Text style={styles.suggestionTitle}>📚 Recommended Action:</Text>
              <Text style={styles.suggestionText}>
                Review the ${algorithmName} concepts and visualization, then retake the quiz to improve your score.
              </Text>
            </View>
          ) : percentage < 90 ? (
            <View style={styles.suggestion}>
              <Text style={styles.suggestionTitle}>🚀 Great Progress:</Text>
              <Text style={styles.suggestionText}>
                You understand the basics well! Practice with more examples or try the quiz again for a perfect score.
              </Text>
            </View>
          ) : (
            <View style={styles.suggestion}>
              <Text style={styles.suggestionTitle}>🏆 Mastery Achieved:</Text>
              <Text style={styles.suggestionText}>
                Excellent work! You're ready to explore other sorting algorithms like Selection Sort and Insertion Sort.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={styles.retakeButton}
          onPress={onRetakeQuiz}
        >
          <Text style={styles.retakeButtonText}>🔄 Retake Quiz</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.continueButton}
          onPress={onContinueLearning}
        >
          <Text style={styles.continueButtonText}>📚 Continue Learning</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,  // Increased vertical padding to move button down
    paddingTop: 50,       // Increased top padding to avoid status bar
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gray200,
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeButtonText: {
    fontSize: 18,
    color: Colors.gray700,
    fontWeight: 'bold',
  },

  content: {
    flex: 1,
    padding: 20,
  },

  scoreContainer: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },

  emoji: {
    fontSize: 48,
    marginBottom: 8,
  },

  performanceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },

  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  scoreDivider: {
    fontSize: 32,
    color: Colors.gray500,
    marginHorizontal: 8,
  },

  totalText: {
    fontSize: 32,
    color: Colors.gray600,
  },

  percentageText: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.gray700,
    marginBottom: 12,
  },

  performanceMessage: {
    fontSize: 16,
    color: Colors.gray700,
    textAlign: 'center',
    lineHeight: 22,
  },

  achievementsContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },

  achievementsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 12,
  },

  achievementsList: {
    gap: 8,
  },

  achievementItem: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
    padding: 12,
  },

  achievementText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },

  breakdownContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },

  breakdownTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 16,
  },

  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  statLabel: {
    fontSize: 16,
    color: Colors.gray700,
  },

  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  tipsContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },

  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 12,
  },

  tipsList: {
    gap: 8,
  },

  tipItem: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },

  nextStepsContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },

  nextStepsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 12,
  },

  suggestion: {
    padding: 16,
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },

  suggestionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 8,
  },

  suggestionText: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },

  actionContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
    gap: 12,
  },

  retakeButton: {
    flex: 1,
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },

  retakeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
  },

  continueButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },

  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
  },
});
