/**
 * Algorithm Information Component
 * 
 * Displays information about the current algorithm including
 * complexity, description, and Python code implementation
 */

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { AppStyles } from '../styles/AppStyles';
import { Colors } from '../styles/Colors';

interface AlgorithmInfoProps {
  title: string;
  timeComplexity: string;
  spaceComplexity: string;
  description: string;
  pythonCode: string;
  advantages?: string[];
  disadvantages?: string[];
}

/**
 * Algorithm Information Component
 */
export const AlgorithmInfo: React.FC<AlgorithmInfoProps> = ({
  title,
  timeComplexity,
  spaceComplexity,
  description,
  pythonCode,
  advantages = [],
  disadvantages = []
}) => {
  return (
    <ScrollView style={AppStyles.infoContainer} showsVerticalScrollIndicator={false}>
      {/* Algorithm Info */}
      <View style={AppStyles.infoSection}>
        <Text style={AppStyles.infoTitle}>{title} Algorithm</Text>
        <Text style={AppStyles.infoText}>
          • Time Complexity: {timeComplexity}{'\n'}
          • Space Complexity: {spaceComplexity}{'\n'}
          • {description}
        </Text>
      </View>

      {/* Advantages */}
      {advantages.length > 0 && (
        <View style={AppStyles.infoSection}>
          <Text style={AppStyles.infoSubtitle}>✅ Advantages</Text>
          {advantages.map((advantage, index) => (
            <Text key={index} style={AppStyles.infoText}>• {advantage}</Text>
          ))}
        </View>
      )}

      {/* Disadvantages */}
      {disadvantages.length > 0 && (
        <View style={AppStyles.infoSection}>
          <Text style={AppStyles.infoSubtitle}>❌ Disadvantages</Text>
          {disadvantages.map((disadvantage, index) => (
            <Text key={index} style={AppStyles.infoText}>• {disadvantage}</Text>
          ))}
        </View>
      )}

      {/* Python Code */}
      <View style={AppStyles.codeContainer}>
        <Text style={AppStyles.codeTitle}>Python Implementation:</Text>
        <Text style={AppStyles.codeText}>{pythonCode}</Text>
      </View>
    </ScrollView>
  );
};
