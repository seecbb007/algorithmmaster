/**
 * Array Visualization Component
 * 
 * Displays the array elements with visual indicators for
 * comparison, swapping, and sorting states
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../styles/Colors';
import { AppStyles } from '../styles/AppStyles';
import { SortStep } from '../utils/BubbleSortAlgorithm';

interface ArrayVisualizationProps {
  array: number[];
  currentStep?: SortStep;
  isVisualizing: boolean;
}

/**
 * Get color for array item based on current step
 */
const getItemColor = (index: number, currentStep?: SortStep): string => {
  if (!currentStep) return Colors.primary;
  
  if (currentStep.comparing?.includes(index)) return Colors.comparing;
  if (currentStep.swapped?.includes(index)) return Colors.swapping;
  return Colors.primary;
};

/**
 * Array Visualization Component
 */
export const ArrayVisualization: React.FC<ArrayVisualizationProps> = ({
  array,
  currentStep,
  isVisualizing,
}) => {
  const displayArray = isVisualizing && currentStep ? currentStep.array : array;

  return (
    <View style={AppStyles.arrayContainer}>
      <Text style={AppStyles.sectionTitle}>Array Visualization</Text>
      <View style={AppStyles.arrayDisplay}>
        {displayArray.map((value, index) => (
          <View
            key={`${value}-${index}`}
            style={[
              AppStyles.arrayItem,
              { backgroundColor: getItemColor(index, currentStep) }
            ]}>
            <Text style={AppStyles.arrayItemText}>{value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
