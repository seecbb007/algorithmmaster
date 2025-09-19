/**
 * Sorting Category Screen Component
 * 
 * Shows different sorting algorithms for user to choose from using dropdown
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Colors } from '../styles/Colors';
import { AlgorithmDropdown } from './AlgorithmDropdown';
import { PythonCodeEditor } from './PythonCodeEditor';
import { sortingChallenges, CodeChallenge } from '../data/CodingChallenges';

interface AlgorithmOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: string;
  comingSoon: boolean;
}

interface SortingCategoryScreenProps {
  onBack: () => void;
  onSelectAlgorithm: (algorithmId: string) => void;
}

/**
 * Sorting Category Screen Component
 */
export const SortingCategoryScreen: React.FC<SortingCategoryScreenProps> = ({ 
  onBack, 
  onSelectAlgorithm 
}) => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmOption | undefined>();
  const [showCodeEditor, setShowCodeEditor] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<CodeChallenge | null>(null);

  const handleSelectAlgorithm = (algorithm: AlgorithmOption) => {
    setSelectedAlgorithm(algorithm);
  };

  const handleStartLearning = () => {
    if (selectedAlgorithm) {
      onSelectAlgorithm(selectedAlgorithm.id);
    }
  };

  const handleStartCoding = () => {
    if (selectedAlgorithm) {
      // Find corresponding coding challenge
      const challenge = sortingChallenges.find(c => c.algorithm === selectedAlgorithm.id);
      if (challenge) {
        setCurrentChallenge(challenge);
        setShowCodeEditor(true);
      }
    }
  };

  const handleCloseCodeEditor = () => {
    setShowCodeEditor(false);
    setCurrentChallenge(null);
  };

  const handleCodingComplete = (success: boolean, score: number) => {
    // Handle coding challenge completion
    console.log(`Coding challenge completed: ${success ? 'Success' : 'Failed'}, Score: ${score}`);
    // Could show results modal or update progress here
  };

  const algorithmDetails = [
    {
      id: 'bubble',
      name: 'Bubble Sort',
      description: 'Simple comparison-based algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      difficulty: 'Beginner',
      estimatedTime: '10-15 min',
      color: Colors.primary,
      icon: '🫧',
      available: true,
      features: ['Interactive visualization', 'Step-by-step explanation', 'Python code'],
      pros: ['Easy to understand', 'Simple implementation', 'Stable sorting'],
      cons: ['Poor performance on large datasets', 'Many unnecessary comparisons'],
    },
    {
      id: 'selection',
      name: 'Selection Sort',
      description: 'Finds the minimum element from the unsorted part and places it at the beginning of the sorted part.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      difficulty: 'Beginner',
      estimatedTime: '12-18 min',
      color: Colors.secondary,
      icon: '🎯',
      available: true,
      features: ['Find minimum visualization', 'Swap animation', 'Interactive quiz', 'Python coding challenges'],
      pros: ['Fewer swaps than bubble sort', 'Simple to implement', 'Good for small datasets', 'Predictable performance'],
      cons: ['Still O(n²) time complexity', 'Not stable', 'Not adaptive'],
    },
    {
      id: 'insertion',
      name: 'Insertion Sort',
      description: 'Builds the final sorted array one item at a time by inserting each element into its correct position.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      difficulty: 'Beginner',
      estimatedTime: '15-20 min',
      color: Colors.accent,
      icon: '📝',
      available: false,
      features: ['Insert element animation', 'Sorted portion growth', 'Best case O(n) demo'],
      pros: ['Efficient for small datasets', 'Adaptive algorithm', 'Stable sorting', 'Online algorithm'],
      cons: ['Poor performance on large datasets', 'More writes than selection sort'],
    },
    {
      id: 'merge',
      name: 'Merge Sort',
      description: 'Divide and conquer algorithm that divides the array into halves, sorts them, and merges them back.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      difficulty: 'Intermediate',
      estimatedTime: '25-35 min',
      color: Colors.success,
      icon: '🔀',
      available: false,
      features: ['Divide visualization', 'Merge process', 'Recursion tree'],
      pros: ['Guaranteed O(n log n)', 'Stable sorting', 'Predictable performance'],
      cons: ['Uses extra space O(n)', 'Not in-place', 'Slower for small datasets'],
    },
    {
      id: 'quick',
      name: 'Quick Sort',
      description: 'Efficient divide-and-conquer algorithm using a pivot element to partition the array.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(log n)',
      difficulty: 'Intermediate',
      estimatedTime: '30-40 min',
      color: Colors.error,
      icon: '⚡',
      available: false,
      features: ['Pivot selection', 'Partitioning animation', 'Performance comparison'],
      pros: ['Very fast in practice', 'In-place sorting', 'Cache efficient'],
      cons: ['Worst case O(n²)', 'Not stable', 'Poor performance on sorted data'],
    },
  ];

  const selectedDetails = selectedAlgorithm ? 
    algorithmDetails.find(alg => alg.id === selectedAlgorithm.id) : null;

  // Render Code Editor if active
  if (showCodeEditor && currentChallenge) {
    return (
      <PythonCodeEditor
        challenge={currentChallenge}
        onClose={handleCloseCodeEditor}
        onComplete={handleCodingComplete}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sorting Algorithms</Text>
        <View style={styles.placeholder} />
      </View>
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Introduction */}
        <View style={styles.introSection}>
          <Text style={styles.introTitle}>Sorting Algorithms</Text>
          <Text style={styles.introDescription}>
            Sorting algorithms are fundamental to computer science. Learn how different approaches 
            solve the same problem with varying efficiency and complexity.
          </Text>
        </View>

        {/* Algorithm Selection Dropdown */}
        <View style={styles.selectionSection}>
          <Text style={styles.sectionTitle}>Choose an Algorithm to Learn</Text>
          <AlgorithmDropdown
            selectedAlgorithm={selectedAlgorithm}
            onSelectAlgorithm={handleSelectAlgorithm}
          />
        </View>

        {/* Selected Algorithm Details */}
        {selectedAlgorithm && selectedDetails && (
          <View style={styles.detailsSection}>
            <View style={styles.detailsHeader}>
              <View style={[styles.detailsIconContainer, { backgroundColor: `${selectedDetails.color}20` }]}>
                <Text style={styles.detailsIcon}>{selectedDetails.icon}</Text>
              </View>
              <View style={styles.detailsHeaderContent}>
                <Text style={styles.detailsTitle}>{selectedDetails.name}</Text>
                <View style={styles.detailsMeta}>
                  <View style={[styles.difficultyBadge, { backgroundColor: selectedDetails.color }]}>
                    <Text style={styles.difficultyText}>{selectedDetails.difficulty}</Text>
                  </View>
                  <Text style={styles.timeText}>{selectedDetails.estimatedTime}</Text>
                </View>
              </View>
            </View>

            <Text style={styles.detailsDescription}>
              {selectedDetails.description}
            </Text>

            {/* Complexity Information */}
            <View style={styles.complexitySection}>
              <Text style={styles.complexityTitle}>⚡ Complexity Analysis</Text>
              <View style={styles.complexityGrid}>
                <View style={styles.complexityItem}>
                  <Text style={styles.complexityLabel}>Time Complexity:</Text>
                  <Text style={styles.complexityValue}>{selectedDetails.timeComplexity}</Text>
                </View>
                <View style={styles.complexityItem}>
                  <Text style={styles.complexityLabel}>Space Complexity:</Text>
                  <Text style={styles.complexityValue}>{selectedDetails.spaceComplexity}</Text>
                </View>
              </View>
            </View>

            {/* Features */}
            <View style={styles.featuresSection}>
              <Text style={styles.featuresTitle}>🎯 What You'll Learn</Text>
              <View style={styles.featuresList}>
                {selectedDetails.features.map((feature: string, index: number) => (
                  <View key={index} style={styles.featureItem}>
                    <Text style={styles.featureBullet}>•</Text>
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Pros and Cons */}
            <View style={styles.prosConsSection}>
              <View style={styles.prosSection}>
                <Text style={styles.prosTitle}>✅ Advantages</Text>
                {selectedDetails.pros.map((pro: string, index: number) => (
                  <Text key={index} style={styles.proItem}>• {pro}</Text>
                ))}
              </View>
              <View style={styles.consSection}>
                <Text style={styles.consTitle}>❌ Disadvantages</Text>
                {selectedDetails.cons.map((con: string, index: number) => (
                  <Text key={index} style={styles.conItem}>• {con}</Text>
                ))}
              </View>
            </View>

            {/* Action Buttons */}
            {selectedDetails.available ? (
              <View style={styles.actionButtonsContainer}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.learnButton, { backgroundColor: selectedDetails.color }]}
                  onPress={handleStartLearning}
                >
                  <Text style={styles.actionButtonText}>
                    📚 Learn Visually
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.actionButton, styles.codeButton]}
                  onPress={handleStartCoding}
                >
                  <Text style={styles.codeButtonText}>
                    💻 Code Challenge
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.comingSoonButton}>
                <Text style={styles.comingSoonButtonText}>
                  🔜 Coming Soon
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Learning Path */}
        <View style={styles.learningPathSection}>
          <Text style={styles.learningPathTitle}>📚 Recommended Learning Path</Text>
          <View style={styles.pathSteps}>
            <Text style={styles.pathStep}>1. Start with Bubble Sort (Simple & Visual)</Text>
            <Text style={styles.pathStep}>2. Learn Selection Sort (Understand Selection)</Text>
            <Text style={styles.pathStep}>3. Master Insertion Sort (Practical Algorithm)</Text>
            <Text style={styles.pathStep}>4. Explore Merge Sort (Divide & Conquer)</Text>
            <Text style={styles.pathStep}>5. Challenge Quick Sort (Most Used)</Text>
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
  
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  
  backButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.primary,
  },
  
  backButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.black,
  },
  
  placeholder: {
    width: 60,
  },
  
  scrollView: {
    flex: 1,
  },
  
  scrollContent: {
    padding: 20,
  },
  
  introSection: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  introTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 12,
    textAlign: 'center',
  },
  
  introDescription: {
    fontSize: 16,
    color: Colors.gray700,
    lineHeight: 24,
    textAlign: 'center',
  },

  selectionSection: {
    marginBottom: 20,
  },
  
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 16,
    textAlign: 'center',
  },

  detailsSection: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },

  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  detailsIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  detailsIcon: {
    fontSize: 32,
  },

  detailsHeaderContent: {
    flex: 1,
  },

  detailsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 6,
  },

  detailsMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 12,
  },

  difficultyText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },

  timeText: {
    fontSize: 14,
    color: Colors.gray600,
    fontWeight: '600',
  },

  detailsDescription: {
    fontSize: 16,
    color: Colors.gray700,
    lineHeight: 24,
    marginBottom: 20,
  },

  complexitySection: {
    marginBottom: 20,
  },

  complexityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 12,
  },

  complexityGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  complexityItem: {
    flex: 1,
    backgroundColor: Colors.gray100,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },

  complexityLabel: {
    fontSize: 12,
    color: Colors.gray600,
    marginBottom: 4,
    textAlign: 'center',
  },

  complexityValue: {
    fontSize: 16,
    color: Colors.black,
    fontFamily: 'monospace',
    fontWeight: 'bold',
  },

  featuresSection: {
    marginBottom: 20,
  },

  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 12,
  },

  featuresList: {
    gap: 8,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  featureBullet: {
    fontSize: 16,
    color: Colors.primary,
    marginRight: 8,
    marginTop: 2,
  },

  featureText: {
    flex: 1,
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },

  prosConsSection: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },

  prosSection: {
    flex: 1,
    backgroundColor: Colors.successLight,
    borderRadius: 12,
    padding: 16,
  },

  consSection: {
    flex: 1,
    backgroundColor: Colors.errorLight,
    borderRadius: 12,
    padding: 16,
  },

  prosTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.success,
    marginBottom: 8,
  },

  consTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.error,
    marginBottom: 8,
  },

  proItem: {
    fontSize: 12,
    color: Colors.gray700,
    lineHeight: 18,
    marginBottom: 4,
  },

  conItem: {
    fontSize: 12,
    color: Colors.gray700,
    lineHeight: 18,
    marginBottom: 4,
  },

  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
  },

  actionButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  learnButton: {
    // backgroundColor set dynamically based on algorithm color
  },

  codeButton: {
    backgroundColor: Colors.accent,
    shadowColor: Colors.accent,
  },

  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
    textAlign: 'center',
  },

  codeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
    textAlign: 'center',
  },

  comingSoonButton: {
    backgroundColor: Colors.gray300,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },

  comingSoonButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gray600,
  },
  
  learningPathSection: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  learningPathTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 16,
  },
  
  pathSteps: {
    gap: 8,
  },
  
  pathStep: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },
});