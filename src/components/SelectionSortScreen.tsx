import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { Colors } from '../styles/Colors';
import { AppStyles } from '../styles/AppStyles';
import { selectionSort, generateRandomArray, getSelectionSortInfo, SortStep } from '../utils/SelectionSortAlgorithm';
import { AnimatedArrayVisualization } from './AnimatedArrayVisualization';
import { ControlButtons } from './ControlButtons';
import { AlgorithmInfo } from './AlgorithmInfo';
import { SelectionSortQuiz } from './SelectionSortQuiz';
import { QuizResults } from './QuizResults';

interface SelectionSortScreenProps {
  onBack: () => void;
}

/**
 * Selection Sort Learning Screen
 * 
 * Features:
 * - Interactive visualization of Selection Sort algorithm
 * - Step-by-step animation with detailed explanations
 * - Control buttons for generating arrays and stepping through the algorithm
 * - Algorithm information and Python code examples
 * - Interactive quiz system for learning assessment
 */
export const SelectionSortScreen: React.FC<SelectionSortScreenProps> = ({ onBack }) => {
  // Main algorithm state
  const [array, setArray] = useState<number[]>([]);
  const [sortingSteps, setSortingSteps] = useState<SortStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Quiz state
  const [showQuiz, setShowQuiz] = useState(false);
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);

  /**
   * Initialize with a random array on component mount
   */
  useEffect(() => {
    handleGenerateArray();
  }, []);

  /**
   * Generate a new random array for sorting
   */
  const handleGenerateArray = () => {
    const newArray = generateRandomArray(8, 5, 95);
    setArray(newArray);
    setSortingSteps([]);
    setCurrentStep(0);
    setIsVisualizing(false);
    setIsCompleted(false);
  };

  /**
   * Start the visualization process
   */
  const handleStartVisualization = () => {
    const steps = selectionSort(array);
    setSortingSteps(steps);
    setCurrentStep(0);
    setIsVisualizing(true);
    setIsCompleted(false);
  };

  /**
   * Move to the next step in the visualization
   */
  const handleNextStep = () => {
    if (currentStep < sortingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  /**
   * Reset the visualization to the beginning
   */
  const handleReset = () => {
    setCurrentStep(0);
    setIsVisualizing(false);
    setIsCompleted(false);
  };

  /**
   * Start the interactive quiz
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
   * Close quiz and return to main screen
   */
  const handleCloseQuiz = () => {
    setShowQuiz(false);
    setShowQuizResults(false);
  };

  /**
   * Retake the quiz
   */
  const handleRetakeQuiz = () => {
    setShowQuizResults(false);
    setShowQuiz(true);
  };

  /**
   * Continue learning after quiz
   */
  const handleContinueLearning = () => {
    setShowQuizResults(false);
  };

  // Get current step data for visualization
  const currentStepData = sortingSteps[currentStep];
  const algorithmInfo = getSelectionSortInfo();

  // Render Quiz if active
  if (showQuiz) {
    return (
      <SelectionSortQuiz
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
        algorithmName="Selection Sort"
        onRetakeQuiz={handleRetakeQuiz}
        onContinueLearning={handleContinueLearning}
        onClose={handleCloseQuiz}
      />
    );
  }

  return (
    <SafeAreaView style={AppStyles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Selection Sort</Text>
        <TouchableOpacity style={styles.quizButton} onPress={handleStartQuiz}>
          <Text style={styles.quizButtonText}>🧠 Quiz</Text>
        </TouchableOpacity>
      </View>

      {/* Array Visualization */}
      <AnimatedArrayVisualization
        array={currentStepData ? currentStepData.array : array}
        comparing={currentStepData?.comparing}
        swapped={currentStepData?.swapped}
        minIndex={currentStepData?.minIndex}
        currentIndex={currentStepData?.currentIndex}
        sortedBoundary={currentStepData?.sortedBoundary}
        currentStep={currentStepData}
        isSelectionSort={true} // Flag to indicate this is Selection Sort
      />

      {/* Step Information */}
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
            Selection sort has finished! The array is now sorted in ascending order.
          </Text>
        </View>
      )}

      {/* Control Buttons */}
      <ControlButtons
        isVisualizing={isVisualizing}
        onGenerateArray={handleGenerateArray}
        onStartVisualization={handleStartVisualization}
        onNextStep={handleNextStep}
        onReset={handleReset}
      />

      {/* Algorithm Information */}
      <AlgorithmInfo
        title={algorithmInfo.title}
        timeComplexity={algorithmInfo.timeComplexity}
        spaceComplexity={algorithmInfo.spaceComplexity}
        description={algorithmInfo.description}
        pythonCode={algorithmInfo.pythonCode}
        advantages={algorithmInfo.advantages}
        disadvantages={algorithmInfo.disadvantages}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.gray100,
    borderRadius: 8,
    minWidth: 80,
  },
  
  backButtonText: {
    color: Colors.gray700,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gray900,
    flex: 1,
    textAlign: 'center',
  },
  
  quizButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.secondary,
    borderRadius: 8,
    minWidth: 80,
  },
  
  quizButtonText: {
    color: Colors.gray900,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  stepContainer: {
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },

  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 8,
  },

  stepDescription: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },

  completionContainer: {
    backgroundColor: Colors.successLight,
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.success,
    alignItems: 'center',
  },

  completionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.success,
    marginBottom: 8,
    textAlign: 'center',
  },

  completionDescription: {
    fontSize: 14,
    color: Colors.gray700,
    textAlign: 'center',
    lineHeight: 20,
  },
});
