/**
 * Control Buttons Component
 * 
 * Provides control buttons for the sorting visualization
 * including generate, start, next step, and reset functionality
 */

import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { AppStyles } from '../styles/AppStyles';

interface ControlButtonsProps {
  isVisualizing: boolean;
  onGenerateArray: () => void;
  onStartVisualization: () => void;
  onNextStep: () => void;
  onReset: () => void;
}

/**
 * Control Buttons Component
 */
export const ControlButtons: React.FC<ControlButtonsProps> = ({
  isVisualizing,
  onGenerateArray,
  onStartVisualization,
  onNextStep,
  onReset,
}) => {
  return (
    <View style={AppStyles.controlsContainer}>
      <TouchableOpacity
        style={AppStyles.button}
        onPress={onGenerateArray}>
        <Text style={AppStyles.buttonText}>🎲 Generate New Array</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[AppStyles.button, AppStyles.primaryButton]}
        onPress={onStartVisualization}
        disabled={isVisualizing}>
        <Text style={[AppStyles.buttonText, AppStyles.primaryButtonText]}>
          ▶️ Start Sorting
        </Text>
      </TouchableOpacity>

      {isVisualizing && (
        <>
          <TouchableOpacity
            style={AppStyles.button}
            onPress={onNextStep}>
            <Text style={AppStyles.buttonText}>⏭ Next Step</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[AppStyles.button, AppStyles.dangerButton]}
            onPress={onReset}>
            <Text style={[AppStyles.buttonText, AppStyles.primaryButtonText]}>
              🔄 Reset
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};
