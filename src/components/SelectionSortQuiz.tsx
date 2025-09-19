import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { Colors } from '../styles/Colors';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface SelectionSortQuizProps {
  onQuizComplete: (score: number, total: number) => void;
  onClose: () => void;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the basic principle of Selection Sort?",
    options: [
      "Compare adjacent elements and swap if needed",
      "Find the minimum element and place it at the beginning of unsorted portion",
      "Insert each element into its correct position",
      "Divide the array into smaller subarrays"
    ],
    correctAnswer: 1,
    explanation: "Selection Sort works by repeatedly finding the minimum element from the unsorted portion and placing it at the beginning of that portion.",
    difficulty: 'easy'
  },
  {
    id: 2,
    question: "What is the time complexity of Selection Sort in the worst case?",
    options: [
      "O(n)",
      "O(n log n)",
      "O(n²)",
      "O(2ⁿ)"
    ],
    correctAnswer: 2,
    explanation: "Selection Sort has O(n²) time complexity in all cases because it always performs n(n-1)/2 comparisons regardless of the initial order of elements.",
    difficulty: 'medium'
  },
  {
    id: 3,
    question: "In Selection Sort, after the first pass through an array of 5 elements, how many elements are guaranteed to be in their final sorted position?",
    options: [
      "0 elements",
      "1 element",
      "2 elements",
      "All 5 elements"
    ],
    correctAnswer: 1,
    explanation: "After the first pass, the minimum element is placed at the first position, so exactly 1 element is guaranteed to be in its final sorted position.",
    difficulty: 'medium'
  },
  {
    id: 4,
    question: "What is the space complexity of Selection Sort?",
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    correctAnswer: 0,
    explanation: "Selection Sort is an in-place sorting algorithm that only uses a constant amount of extra space, making its space complexity O(1).",
    difficulty: 'easy'
  },
  {
    id: 5,
    question: "Given the array [64, 25, 12, 22, 11], what will be the array after the first complete pass of Selection Sort?",
    options: [
      "[11, 25, 12, 22, 64]",
      "[11, 64, 25, 12, 22]",
      "[25, 12, 22, 11, 64]",
      "[64, 25, 12, 22, 11]"
    ],
    correctAnswer: 0,
    explanation: "In the first pass, we find the minimum element (11) and swap it with the first element (64), resulting in [11, 25, 12, 22, 64].",
    difficulty: 'hard'
  },
  {
    id: 6,
    question: "Is Selection Sort a stable sorting algorithm?",
    options: [
      "Yes, it always maintains the relative order of equal elements",
      "No, it may change the relative order of equal elements",
      "It depends on the implementation",
      "Stability doesn't apply to Selection Sort"
    ],
    correctAnswer: 1,
    explanation: "Selection Sort is not stable because when we swap the minimum element with the first element of the unsorted portion, we might change the relative order of equal elements.",
    difficulty: 'hard'
  },
  {
    id: 7,
    question: "How many swaps does Selection Sort perform on an array of n elements?",
    options: [
      "Exactly n swaps",
      "At most n-1 swaps",
      "At most n²/2 swaps",
      "It varies greatly with input"
    ],
    correctAnswer: 1,
    explanation: "Selection Sort performs at most n-1 swaps because in each pass, we might perform one swap to place the minimum element in its correct position.",
    difficulty: 'medium'
  },
  {
    id: 8,
    question: "Which statement about Selection Sort is TRUE?",
    options: [
      "It performs better on nearly sorted arrays",
      "It has the same time complexity regardless of input order",
      "It uses divide-and-conquer strategy",
      "It requires additional memory proportional to input size"
    ],
    correctAnswer: 1,
    explanation: "Selection Sort always performs O(n²) comparisons regardless of whether the input is sorted, reverse sorted, or random. This makes it predictable but not adaptive.",
    difficulty: 'hard'
  }
];

/**
 * Interactive Quiz Component for Selection Sort
 * 
 * Features:
 * - Multiple choice questions with different difficulty levels
 * - Progress tracking and scoring
 * - Detailed explanations for each answer
 * - Visual feedback for correct/incorrect answers
 */
export const SelectionSortQuiz: React.FC<SelectionSortQuizProps> = ({
  onQuizComplete,
  onClose,
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentQuestion];
  const isLastQuestion = currentQuestion === QUIZ_QUESTIONS.length - 1;

  /**
   * Handle answer selection
   */
  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return; // Prevent changing answer after showing explanation

    const newSelectedAnswers = [...selectedAnswers];
    newSelectedAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newSelectedAnswers);
  };

  /**
   * Show explanation for current question
   */
  const handleShowExplanation = () => {
    const selectedAnswer = selectedAnswers[currentQuestion];
    if (selectedAnswer === undefined) return;

    setShowExplanation(true);
    
    // Update score if answer is correct
    if (selectedAnswer === currentQ.correctAnswer) {
      setScore(score + 1);
    }
  };

  /**
   * Move to next question or complete quiz
   */
  const handleNext = () => {
    if (isLastQuestion) {
      setQuizCompleted(true);
      onQuizComplete(score, QUIZ_QUESTIONS.length);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(false);
    }
  };

  /**
   * Get difficulty color
   */
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return Colors.success;
      case 'medium': return Colors.secondary;
      case 'hard': return Colors.accent;
      default: return Colors.gray500;
    }
  };

  /**
   * Get answer option style
   */
  const getOptionStyle = (optionIndex: number) => {
    const isSelected = selectedAnswers[currentQuestion] === optionIndex;
    const isCorrect = optionIndex === currentQ.correctAnswer;
    
    if (!showExplanation) {
      return isSelected ? styles.selectedOption : styles.option;
    }
    
    // Show explanation state
    if (isCorrect) {
      return styles.correctOption;
    } else if (isSelected && !isCorrect) {
      return styles.incorrectOption;
    } else {
      return styles.disabledOption;
    }
  };

  /**
   * Get answer option text style
   */
  const getOptionTextStyle = (optionIndex: number) => {
    const isSelected = selectedAnswers[currentQuestion] === optionIndex;
    const isCorrect = optionIndex === currentQ.correctAnswer;
    
    if (!showExplanation) {
      return isSelected ? styles.selectedOptionText : styles.optionText;
    }
    
    // Show explanation state
    if (isCorrect) {
      return styles.correctOptionText;
    } else if (isSelected && !isCorrect) {
      return styles.incorrectOptionText;
    } else {
      return styles.disabledOptionText;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Selection Sort Quiz</Text>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {currentQuestion + 1} / {QUIZ_QUESTIONS.length}
          </Text>
        </View>

        {/* Question */}
        <View style={styles.questionContainer}>
          <View style={styles.questionHeader}>
            <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(currentQ.difficulty) }]}>
              <Text style={styles.difficultyText}>{currentQ.difficulty.toUpperCase()}</Text>
            </View>
          </View>
          
          <Text style={styles.questionText}>{currentQ.question}</Text>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {currentQ.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={getOptionStyle(index)}
              onPress={() => handleAnswerSelect(index)}
              disabled={showExplanation}
            >
              <View style={styles.optionContent}>
                <View style={styles.optionNumber}>
                  <Text style={getOptionTextStyle(index)}>
                    {String.fromCharCode(65 + index)}
                  </Text>
                </View>
                <Text style={getOptionTextStyle(index)}>{option}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Explanation */}
        {showExplanation && (
          <View style={styles.explanationContainer}>
            <Text style={styles.explanationTitle}>
              {selectedAnswers[currentQuestion] === currentQ.correctAnswer ? '🎉 Correct!' : '❌ Incorrect'}
            </Text>
            <Text style={styles.explanationText}>{currentQ.explanation}</Text>
          </View>
        )}
      </ScrollView>

      {/* Action Button */}
      <View style={styles.actionContainer}>
        {!showExplanation ? (
          <TouchableOpacity
            style={[
              styles.actionButton,
              selectedAnswers[currentQuestion] !== undefined ? styles.actionButtonEnabled : styles.actionButtonDisabled
            ]}
            onPress={handleShowExplanation}
            disabled={selectedAnswers[currentQuestion] === undefined}
          >
            <Text style={[
              styles.actionButtonText,
              selectedAnswers[currentQuestion] !== undefined ? styles.actionButtonTextEnabled : styles.actionButtonTextDisabled
            ]}>
              Check Answer
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.actionButtonEnabled}
            onPress={handleNext}
          >
            <Text style={styles.actionButtonTextEnabled}>
              {isLastQuestion ? 'Complete Quiz' : 'Next Question'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingTop: 50,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gray900,
    flex: 1,
    textAlign: 'center',
  },

  closeButton: {
    position: 'absolute',
    right: 20,
    top: 50,
    padding: 8,
    backgroundColor: Colors.gray100,
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeButtonText: {
    fontSize: 16,
    color: Colors.gray700,
    fontWeight: 'bold',
  },

  content: {
    flex: 1,
    padding: 20,
  },

  progressContainer: {
    marginBottom: 24,
  },

  progressBar: {
    height: 6,
    backgroundColor: Colors.gray200,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },

  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },

  progressText: {
    fontSize: 14,
    color: Colors.gray600,
    textAlign: 'center',
    fontWeight: '600',
  },

  questionContainer: {
    marginBottom: 24,
  },

  questionHeader: {
    marginBottom: 16,
  },

  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },

  difficultyText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: 'bold',
  },

  questionText: {
    fontSize: 18,
    color: Colors.gray900,
    fontWeight: '600',
    lineHeight: 26,
  },

  optionsContainer: {
    marginBottom: 24,
  },

  option: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.gray200,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },

  selectedOption: {
    backgroundColor: Colors.primary + '10',
    borderColor: Colors.primary,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },

  correctOption: {
    backgroundColor: Colors.success + '10',
    borderColor: Colors.success,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },

  incorrectOption: {
    backgroundColor: Colors.error + '10',
    borderColor: Colors.error,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },

  disabledOption: {
    backgroundColor: Colors.gray100,
    borderColor: Colors.gray200,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    opacity: 0.6,
  },

  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.gray200,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  optionText: {
    fontSize: 16,
    color: Colors.gray700,
    flex: 1,
    lineHeight: 22,
  },

  selectedOptionText: {
    fontSize: 16,
    color: Colors.primary,
    flex: 1,
    lineHeight: 22,
    fontWeight: '600',
  },

  correctOptionText: {
    fontSize: 16,
    color: Colors.success,
    flex: 1,
    lineHeight: 22,
    fontWeight: '600',
  },

  incorrectOptionText: {
    fontSize: 16,
    color: Colors.error,
    flex: 1,
    lineHeight: 22,
    fontWeight: '600',
  },

  disabledOptionText: {
    fontSize: 16,
    color: Colors.gray500,
    flex: 1,
    lineHeight: 22,
  },

  explanationContainer: {
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
    marginBottom: 20,
  },

  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.gray900,
    marginBottom: 8,
  },

  explanationText: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },

  actionContainer: {
    padding: 20,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
  },

  actionButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },

  actionButtonEnabled: {
    backgroundColor: Colors.primary,
  },

  actionButtonDisabled: {
    backgroundColor: Colors.gray200,
  },

  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },

  actionButtonTextEnabled: {
    color: Colors.white,
  },

  actionButtonTextDisabled: {
    color: Colors.gray500,
  },
});
