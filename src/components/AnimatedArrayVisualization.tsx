/**
 * Animated Array Visualization Component
 * 
 * Enhanced version with smooth swap animations
 * Shows elements moving smoothly when swapping positions
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions } from 'react-native';
import { Colors } from '../styles/Colors';
import { AppStyles } from '../styles/AppStyles';
import { SortStep as BubbleSortStep } from '../utils/BubbleSortAlgorithm';
import { SortStep as SelectionSortStep } from '../utils/SelectionSortAlgorithm';

type SortStep = BubbleSortStep | SelectionSortStep;

interface AnimatedArrayVisualizationProps {
  array: number[];
  currentStep?: SortStep;
  isVisualizing?: boolean;
  comparing?: number[];
  swapped?: number[];
  minIndex?: number;
  currentIndex?: number;
  sortedBoundary?: number;
  isSelectionSort?: boolean;
}

interface AnimatedItem {
  value: number;
  originalIndex: number;
  currentIndex: number;
  animatedPosition: Animated.Value;
  animatedScale: Animated.Value;
  animatedOpacity: Animated.Value;
}

const ITEM_WIDTH = 40;  // Reduced box size
const ITEM_SPACING = 8;

/**
 * Get color for array item based on current step and algorithm type
 */
const getItemColor = (
  index: number, 
  currentStep?: SortStep, 
  isSelectionSort: boolean = false,
  minIndex?: number,
  currentIndex?: number,
  sortedBoundary?: number,
  comparing?: number[],
  swapped?: number[]
): string => {
  if (!currentStep && !isSelectionSort) return Colors.primary;
  
  // Handle Selection Sort specific coloring
  if (isSelectionSort) {
    // Sorted portion (before sortedBoundary)
    if (sortedBoundary !== undefined && index < sortedBoundary) {
      return Colors.success; // Green for sorted elements
    }
    
    // Current minimum element
    if (minIndex !== undefined && index === minIndex) {
      return Colors.accent; // Orange for current minimum
    }
    
    // Current position being processed
    if (currentIndex !== undefined && index === currentIndex) {
      return Colors.secondary; // Yellow for current position
    }
    
    // Elements being compared
    if (comparing && comparing.includes(index)) {
      return Colors.comparing; // Blue for comparison
    }
    
    // Elements being swapped
    if (swapped && swapped.includes(index)) {
      return Colors.swapping; // Red for swapping
    }
    
    // Default unsorted element
    return Colors.primary; // Default blue
  }
  
  // Handle Bubble Sort (original logic)
  if (currentStep?.comparing?.includes(index)) return Colors.comparing;
  if (currentStep?.swapped?.includes(index)) return Colors.swapping;
  return Colors.primary;
};

/**
 * Animated Array Visualization Component
 */
export const AnimatedArrayVisualization: React.FC<AnimatedArrayVisualizationProps> = ({
  array,
  currentStep,
  isVisualizing = false,
  comparing = [],
  swapped = [],
  minIndex,
  currentIndex,
  sortedBoundary,
  isSelectionSort = false
}) => {
  const animatedItemsRef = useRef<AnimatedItem[]>([]);
  const previousStepRef = useRef<SortStep | undefined>();
  const containerWidth = Dimensions.get('window').width - 40; // Account for padding

  // Initialize animated values for each item
  useEffect(() => {
    animatedItemsRef.current = array.map((value, index) => ({
      value,
      originalIndex: index,
      currentIndex: index,
      animatedPosition: new Animated.Value(index * (ITEM_WIDTH + ITEM_SPACING)),
      animatedScale: new Animated.Value(1),
      animatedOpacity: new Animated.Value(1),
    }));
  }, [array]);

  // Handle step changes and animations
  useEffect(() => {
    if (!currentStep || !isVisualizing || !animatedItemsRef.current.length) return;

    const previousStep = previousStepRef.current;
    
    // Check if this is a swap step
    if (currentStep.swapped && currentStep.swapped.length === 2) {
      const [index1, index2] = currentStep.swapped;
      animateSwap(index1, index2);
    }
    // Check if this is a comparison step
    else if (currentStep.comparing && currentStep.comparing.length === 2) {
      const [index1, index2] = currentStep.comparing;
      animateComparison(index1, index2);
    }
    // Reset animations for other steps
    else {
      resetAnimations();
    }

    previousStepRef.current = currentStep;
  }, [currentStep, isVisualizing]);

  /**
   * Animate swap between two elements
   */
  const animateSwap = (index1: number, index2: number) => {
    if (!currentStep || !currentStep.array) return;
    
    // Find items by their values in the current array state
    const value1 = currentStep.array[index1];
    const value2 = currentStep.array[index2];
    
    const item1 = animatedItemsRef.current.find(item => item.value === value1);
    const item2 = animatedItemsRef.current.find(item => item.value === value2);
    
    if (!item1 || !item2) return;

    // Calculate target positions - these are relative to the centered container
    const targetPos1 = index2 * (ITEM_WIDTH + ITEM_SPACING);
    const targetPos2 = index1 * (ITEM_WIDTH + ITEM_SPACING);

    // Create smooth swap animation with better timing
    const moveAnimations = [
      // Move item1 to item2's position
      Animated.timing(item1.animatedPosition, {
        toValue: targetPos1,
        duration: 600,  // Slightly faster
        useNativeDriver: false,
      }),
      // Move item2 to item1's position  
      Animated.timing(item2.animatedPosition, {
        toValue: targetPos2,
        duration: 600,  // Slightly faster
        useNativeDriver: false,
      }),
    ];

    // Scale animation for visual feedback
    const scaleAnimations = [
      // Scale up both items
      Animated.parallel([
        Animated.timing(item1.animatedScale, {
          toValue: 1.15,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(item2.animatedScale, {
          toValue: 1.15,
          duration: 300,
          useNativeDriver: false,
        }),
      ]),
      // Scale back down
      Animated.parallel([
        Animated.timing(item1.animatedScale, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(item2.animatedScale, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
      ]),
    ];

    // Run move and scale animations in parallel
    Animated.parallel([
      Animated.parallel(moveAnimations),
      Animated.sequence(scaleAnimations),
    ]).start(() => {
      // Update current indices after animation completes
      item1.currentIndex = index2;
      item2.currentIndex = index1;
    });
  };

  /**
   * Animate comparison between two elements
   */
  const animateComparison = (index1: number, index2: number) => {
    const item1 = animatedItemsRef.current.find(item => item.currentIndex === index1);
    const item2 = animatedItemsRef.current.find(item => item.currentIndex === index2);
    
    if (!item1 || !item2) return;

    // Subtle bounce animation for comparison
    const bounceAnimation = (item: AnimatedItem) => 
      Animated.sequence([
        Animated.timing(item.animatedScale, {
          toValue: 1.1,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(item.animatedScale, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
      ]);

    Animated.parallel([
      bounceAnimation(item1),
      bounceAnimation(item2),
    ]).start();
  };

  /**
   * Reset all animations to default state
   */
  const resetAnimations = () => {
    animatedItemsRef.current.forEach(item => {
      Animated.parallel([
        Animated.timing(item.animatedScale, {
          toValue: 1,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.timing(item.animatedOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: false,
        }),
      ]).start();
    });
  };

  /**
   * Update positions based on current array state (for non-animated updates)
   */
  const updatePositions = () => {
    if (!currentStep || !isVisualizing) return;

    currentStep.array.forEach((value, index) => {
      const item = animatedItemsRef.current.find(item => item.value === value);
      if (item) {
        // Always update position to match current array state
        const targetPosition = index * (ITEM_WIDTH + ITEM_SPACING);
        item.animatedPosition.setValue(targetPosition);
        item.currentIndex = index;
      }
    });
  };

  // Update positions when step changes (but not for swaps, which are handled by animations)
  useEffect(() => {
    if (currentStep && !currentStep.swapped) {
      updatePositions();
    }
  }, [currentStep]);

  const displayArray = isVisualizing && currentStep ? currentStep.array : array;

  // Calculate total width of all items to center them
  const totalArrayWidth = (ITEM_WIDTH * array.length) + (ITEM_SPACING * (array.length - 1));
  
  return (
    <View style={AppStyles.arrayContainer}>
      <Text style={AppStyles.sectionTitle}>Array Visualization</Text>
      <View style={[AppStyles.arrayDisplay, { 
        height: 80,
        justifyContent: 'center',  // Horizontal centering
        alignItems: 'center',      // Vertical centering
      }]}>
        <View style={{
          position: 'relative',
          width: totalArrayWidth,
          height: ITEM_WIDTH,
        }}>
        {animatedItemsRef.current.map((item, index) => {
          const itemIndex = displayArray.findIndex(val => val === item.value);
          const color = getItemColor(
            itemIndex, 
            currentStep, 
            isSelectionSort,
            minIndex,
            currentIndex,
            sortedBoundary,
            comparing,
            swapped
          );
          
          return (
            <Animated.View
              key={`${item.value}-${item.originalIndex}`}
              style={[
                {
                  position: 'absolute',
                  width: ITEM_WIDTH,
                  height: ITEM_WIDTH,
                  backgroundColor: color,
                  borderRadius: 8,
                  justifyContent: 'center',
                  alignItems: 'center',
                  display: 'flex',
                  shadowColor: Colors.black,
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
                  elevation: 5,
                },
                {
                  left: item.animatedPosition,
                  transform: [
                    { scale: item.animatedScale },
                  ],
                  opacity: item.animatedOpacity,
                },
              ]}
            >
              <Text style={[AppStyles.arrayItemText, {
                textAlign: 'center',
                textAlignVertical: 'center',
                includeFontPadding: false,  // Remove font padding
                textAlign: 'center',
              }]}>{item.value}</Text>
            </Animated.View>
          );
        })}
        </View>
      </View>
      
      {/* Animation Status Indicator */}
      {isVisualizing && currentStep && (
        <View style={styles.statusContainer}>
          {currentStep.swapped && (
            <Text style={styles.statusText}>🔄 Swapping elements...</Text>
          )}
          {currentStep.comparing && (
            <Text style={styles.statusText}>👀 Comparing elements...</Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = {
  statusContainer: {
    marginTop: 12,
    alignItems: 'center' as const,
  },
  statusText: {
    fontSize: 14,
    color: Colors.gray600,
    fontStyle: 'italic' as const,
  },
};
