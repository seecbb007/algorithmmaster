/**
 * Bubble Sort Interactive Quiz Component
 * 
 * Provides interactive quizzes to test understanding of Bubble Sort
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Colors } from '../styles/Colors';

interface QuizQuestion {
  id: number;
  type: 'multiple-choice' | 'true-false' | 'drag-predict' | 'step-count';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  array?: number[];
  difficulty: 'easy' | 'medium' | 'hard';
}

interface BubbleSortQuizProps {
  onQuizComplete: (score: number, totalQuestions: number) => void;
  onClose: () => void;
}

/**
 * Bubble Sort Quiz Component
 */
export const BubbleSortQuiz: React.FC<BubbleSortQuizProps> = ({
  onQuizComplete,
  onClose,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | number | null)[]>([]);

  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      type: 'multiple-choice',
      question: 'What is the time complexity of Bubble Sort in the worst case?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      correctAnswer: 'O(n²)',
      explanation: 'Bubble Sort has O(n²) time complexity in the worst case because it needs to compare each element with every other element. With n elements, this results in roughly n²/2 comparisons.',
      difficulty: 'easy',
    },
    {
      id: 2,
      type: 'true-false',
      question: 'Bubble Sort is a stable sorting algorithm.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Bubble Sort is stable because it only swaps adjacent elements when the left element is strictly greater than the right element. Equal elements maintain their relative order.',
      difficulty: 'medium',
    },
    {
      id: 3,
      type: 'multiple-choice',
      question: 'Given the array [64, 34, 25], how many swaps will Bubble Sort perform?',
      array: [64, 34, 25],
      options: ['1 swap', '2 swaps', '3 swaps', '4 swaps'],
      correctAnswer: '3 swaps',
      explanation: 'Bubble Sort will perform 3 swaps: 1) Swap 64 and 34 → [34, 64, 25], 2) Swap 64 and 25 → [34, 25, 64], 3) Swap 34 and 25 → [25, 34, 64]',
      difficulty: 'medium',
    },
    {
      id: 4,
      type: 'multiple-choice',
      question: 'What happens in the first pass of Bubble Sort on array [5, 2, 8, 1]?',
      array: [5, 2, 8, 1],
      options: [
        'The largest element moves to the end',
        'The smallest element moves to the beginning', 
        'The array gets completely sorted',
        'Nothing changes'
      ],
      correctAnswer: 'The largest element moves to the end',
      explanation: 'In the first pass, Bubble Sort compares adjacent elements and swaps them if needed. The largest element (8) will "bubble up" to the end: [5,2,8,1] → [2,5,8,1] → [2,5,1,8]',
      difficulty: 'easy',
    },
    {
      id: 5,
      type: 'step-count',
      question: 'How many comparison steps are needed to sort [3, 1, 4, 2] using Bubble Sort?',
      array: [3, 1, 4, 2],
      options: ['4', '5', '6', '7'],
      correctAnswer: '6',
      explanation: 'Bubble Sort needs 6 comparisons: Pass 1: (3,1), (3,4), (4,2) = 3 comparisons. Pass 2: (1,3), (3,2) = 2 comparisons. Pass 3: (1,2) = 1 comparison. Total: 6 comparisons.',
      difficulty: 'hard',
    },
    {
      id: 6,
      type: 'true-false',
      question: 'Bubble Sort can be optimized to detect if the array is already sorted.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Yes! We can add a flag to detect if no swaps occurred in a pass. If no swaps happen, the array is already sorted and we can stop early. This optimizes the best-case time complexity to O(n).',
      difficulty: 'medium',
    },
    {
      id: 7,
      type: 'multiple-choice',
      question: 'What is the space complexity of Bubble Sort?',
      options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
      correctAnswer: 'O(1)',
      explanation: 'Bubble Sort has O(1) space complexity because it only uses a constant amount of extra space for variables like loop counters and temporary swap variables. It sorts in-place.',
      difficulty: 'easy',
    },
    {
      id: 8,
      type: 'multiple-choice',
      question: 'Which array would be sorted fastest by Bubble Sort?',
      options: [
        '[5, 4, 3, 2, 1] (reverse sorted)',
        '[1, 2, 3, 4, 5] (already sorted)',
        '[3, 1, 4, 2, 5] (random order)',
        'All take the same time'
      ],
      correctAnswer: '[1, 2, 3, 4, 5] (already sorted)',
      explanation: 'An already sorted array is the best case for Bubble Sort. With optimization, it can detect no swaps are needed in the first pass and finish in O(n) time instead of O(n²).',
      difficulty: 'medium',
    }
  ];

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;

  const handleAnswerSelect = (answer: string | number) => {
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestionIndex] = selectedAnswer;
    setUserAnswers(newUserAnswers);

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      // Quiz completed
      onQuizComplete(score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0), quizQuestions.length);
    } else {
      // Move to next question
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const renderArrayVisualization = (array: number[]) => {
    return (
      <View style={styles.arrayContainer}>
        <Text style={styles.arrayLabel}>Array:</Text>
        <View style={styles.arrayDisplay}>
          {array.map((value, index) => (
            <View key={index} style={styles.arrayItem}>
              <Text style={styles.arrayItemText}>{value}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderQuestion = () => {
    return (
      <View style={styles.questionContainer}>
        <View style={styles.questionHeader}>
          <Text style={styles.questionNumber}>
            Question {currentQuestionIndex + 1} of {quizQuestions.length}
          </Text>
          <View style={[styles.difficultyBadge, { 
            backgroundColor: currentQuestion.difficulty === 'easy' ? Colors.success : 
                           currentQuestion.difficulty === 'medium' ? Colors.warning : Colors.error 
          }]}>
            <Text style={styles.difficultyText}>
              {currentQuestion.difficulty.toUpperCase()}
            </Text>
          </View>
        </View>

        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        {currentQuestion.array && renderArrayVisualization(currentQuestion.array)}

        <View style={styles.optionsContainer}>
          {currentQuestion.options?.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedAnswer === option && styles.selectedOption,
                showExplanation && option === currentQuestion.correctAnswer && styles.correctOption,
                showExplanation && selectedAnswer === option && selectedAnswer !== currentQuestion.correctAnswer && styles.incorrectOption,
              ]}
              onPress={() => !showExplanation && handleAnswerSelect(option)}
              disabled={showExplanation}
            >
              <Text style={[
                styles.optionText,
                selectedAnswer === option && styles.selectedOptionText,
                showExplanation && option === currentQuestion.correctAnswer && styles.correctOptionText,
              ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {showExplanation && (
          <View style={styles.explanationContainer}>
            <Text style={styles.explanationTitle}>
              {selectedAnswer === currentQuestion.correctAnswer ? '🎉 Correct!' : '❌ Incorrect'}
            </Text>
            <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧠 Bubble Sort Quiz</Text>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>
          Progress: {currentQuestionIndex + 1}/{quizQuestions.length}
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderQuestion()}
      </ScrollView>

      <View style={styles.actionContainer}>
        {!showExplanation ? (
          <TouchableOpacity
            style={[styles.submitButton, selectedAnswer === null && styles.disabledButton]}
            onPress={handleSubmitAnswer}
            disabled={selectedAnswer === null}
          >
            <Text style={styles.submitButtonText}>Submit Answer</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleNextQuestion}
          >
            <Text style={styles.nextButtonText}>
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'} →
            </Text>
          </TouchableOpacity>
        )}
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

  progressContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
  },

  progressBar: {
    height: 6,
    backgroundColor: Colors.gray200,
    borderRadius: 3,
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
  },

  content: {
    flex: 1,
    padding: 20,
  },

  questionContainer: {
    marginBottom: 20,
  },

  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  questionNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },

  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },

  difficultyText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.white,
  },

  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.black,
    lineHeight: 26,
    marginBottom: 20,
  },

  arrayContainer: {
    marginBottom: 20,
  },

  arrayLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray700,
    marginBottom: 8,
  },

  arrayDisplay: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
  },

  arrayItem: {
    width: 36,
    height: 36,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },

  arrayItemText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },

  optionsContainer: {
    marginBottom: 20,
  },

  optionButton: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.gray200,
  },

  selectedOption: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },

  correctOption: {
    borderColor: Colors.success,
    backgroundColor: Colors.successLight,
  },

  incorrectOption: {
    borderColor: Colors.error,
    backgroundColor: Colors.errorLight,
  },

  optionText: {
    fontSize: 16,
    color: Colors.gray700,
    textAlign: 'center',
  },

  selectedOptionText: {
    color: Colors.primary,
    fontWeight: '600',
  },

  correctOptionText: {
    color: Colors.success,
    fontWeight: '600',
  },

  explanationContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },

  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: Colors.black,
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

  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },

  disabledButton: {
    backgroundColor: Colors.gray300,
  },

  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
  },

  nextButton: {
    backgroundColor: Colors.success,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },

  nextButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
  },
});
