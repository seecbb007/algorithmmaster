/**
 * Bubble Sort Learning Screen Component
 * 
 * Interactive bubble sort learning experience with visualization
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors } from '../styles/Colors';
import { AnimatedArrayVisualization } from './AnimatedArrayVisualization';
import { ControlButtons } from './ControlButtons';
import { AlgorithmInfo } from './AlgorithmInfo';
import { BubbleSortQuiz } from './BubbleSortQuiz';
import { QuizResults } from './QuizResults';
import { 
  bubbleSort, 
  generateRandomArray, 
  getBubbleSortInfo,
  SortStep 
} from '../utils/BubbleSortAlgorithm';

interface BubbleSortScreenProps {
  onBack: () => void;
}

/**
 * Bubble Sort Learning Screen Component
 */
export const BubbleSortScreen: React.FC<BubbleSortScreenProps> = ({ onBack }) => {
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11]);
  const [currentStep, setCurrentStep] = useState(0);
  const [sortingSteps, setSortingSteps] = useState<SortStep[]>([]);
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);

  /**
   * Generate a new random array for sorting
   */
  const handleGenerateArray = () => {
    const newArray = generateRandomArray(6, 10, 99);
    setArray(newArray);
    setCurrentStep(0);
    setSortingSteps([]);
    setIsVisualizing(false);
    setIsCompleted(false);
  };

  /**
   * Start the sorting visualization
   */
  const handleStartVisualization = () => {
    const steps = bubbleSort(array);
    setSortingSteps(steps);
    setCurrentStep(0);
    setIsVisualizing(true);
    setIsCompleted(false);
  };

  /**
   * Move to the next step in visualization
   */
  const handleNextStep = () => {
    if (currentStep < sortingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  /**
   * Reset the visualization
   */
  const handleReset = () => {
    setCurrentStep(0);
    setSortingSteps([]);
    setIsVisualizing(false);
    setIsCompleted(false);
  };

  /**
   * Handle starting the quiz
   */
  const handleStartQuiz = () => {
    setShowQuiz(true);
  };

  /**
   * Handle quiz completion
   */
  const handleQuizComplete = (score: number, total: number) => {
    setQuizScore(score);
    setQuizTotal(total);
    setShowQuiz(false);
    setShowQuizResults(true);
  };

  /**
   * Handle retaking the quiz
   */
  const handleRetakeQuiz = () => {
    setShowQuizResults(false);
    setShowQuiz(true);
  };

  /**
   * Handle continuing learning (close quiz results)
   */
  const handleContinueLearning = () => {
    setShowQuizResults(false);
  };

  /**
   * Handle closing quiz
   */
  const handleCloseQuiz = () => {
    setShowQuiz(false);
    setShowQuizResults(false);
  };

  const currentStepData = sortingSteps[currentStep];
  const algorithmInfo = getBubbleSortInfo();

  // Render Quiz if active
  if (showQuiz) {
    return (
      <BubbleSortQuiz
        onQuizComplete={handleQuizComplete}
        onClose={handleCloseQuiz}
      />
    );
  }

  // Render Quiz Results if active
  if (showQuizResults) {
    return (
      <QuizResults
        score={quizScore}
        totalQuestions={quizTotal}
        algorithmName="Bubble Sort"
        onRetakeQuiz={handleRetakeQuiz}
        onContinueLearning={handleContinueLearning}
        onClose={handleCloseQuiz}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bubble Sort</Text>
        <TouchableOpacity style={styles.quizButton} onPress={handleStartQuiz}>
          <Text style={styles.quizButtonText}>🧠 Quiz</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Algorithm Introduction */}
        <View style={styles.introSection}>
          <Text style={styles.introTitle}>Bubble Sort</Text>
          <Text style={styles.introDescription}>
            Bubble Sort is a simple sorting algorithm that repeatedly compares adjacent elements 
            and swaps them if they're in the wrong order. Watch the visualization below to see how it works!
          </Text>
        </View>

        {/* Animated Array Visualization Component */}
        <AnimatedArrayVisualization
          array={array}
          currentStep={currentStepData}
          isVisualizing={isVisualizing}
        />

        {/* Step Description */}
        {isVisualizing && currentStepData && !isCompleted && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>
              Step {currentStep + 1} / {sortingSteps.length}
            </Text>
            <Text style={styles.stepDescription}>
              {currentStepData.description}
            </Text>
          </View>
        )}

        {/* Completion Message */}
        {isCompleted && (
          <View style={styles.completionContainer}>
            <Text style={styles.completionTitle}>🎉 Sorting Complete!</Text>
            <Text style={styles.completionDescription}>
              Bubble sort has finished! The array is now sorted in ascending order.
            </Text>
          </View>
        )}

        {/* Control Buttons Component */}
        <ControlButtons
          isVisualizing={isVisualizing}
          onGenerateArray={handleGenerateArray}
          onStartVisualization={handleStartVisualization}
          onNextStep={handleNextStep}
          onReset={handleReset}
        />

        {/* Algorithm Information Component */}
        <AlgorithmInfo
          title={algorithmInfo.title}
          timeComplexity={algorithmInfo.timeComplexity}
          spaceComplexity={algorithmInfo.spaceComplexity}
          description={algorithmInfo.description}
          pythonCode={algorithmInfo.pythonCode}
          advantages={algorithmInfo.advantages}
          disadvantages={algorithmInfo.disadvantages}
        />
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
  
  quizButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.secondary,
  },
  
  quizButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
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
    fontSize: 22,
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
  
  stepContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 8,
  },
  
  stepDescription: {
    fontSize: 16,
    color: Colors.gray700,
    lineHeight: 22,
  },
  
  completionContainer: {
    backgroundColor: Colors.success,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  
  completionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 8,
    textAlign: 'center',
  },
  
  completionDescription: {
    fontSize: 16,
    color: Colors.white,
    lineHeight: 22,
    textAlign: 'center',
  },
});
