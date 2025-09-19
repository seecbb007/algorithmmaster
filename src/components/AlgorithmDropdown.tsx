/**
 * Algorithm Dropdown Component
 * 
 * Provides a dropdown menu for selecting sorting algorithms
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';
import { Colors } from '../styles/Colors';

interface AlgorithmOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: string;
  comingSoon: boolean;
}

interface AlgorithmDropdownProps {
  selectedAlgorithm?: AlgorithmOption;
  onSelectAlgorithm: (algorithm: AlgorithmOption) => void;
}

const sortingAlgorithms: AlgorithmOption[] = [
  {
    id: 'bubble',
    title: 'Bubble Sort',
    description: 'Compares adjacent elements and swaps them if they are in the wrong order.',
    icon: '🫧',
    difficulty: 'Beginner',
    comingSoon: false,
  },
  {
    id: 'selection',
    title: 'Selection Sort',
    description: 'Finds the minimum element from the unsorted part and puts it at the beginning.',
    icon: '🎯',
    difficulty: 'Beginner',
    comingSoon: false,
  },
  {
    id: 'insertion',
    title: 'Insertion Sort',
    description: 'Builds the final sorted array one item at a time.',
    icon: '📍',
    difficulty: 'Beginner',
    comingSoon: true,
  },
  {
    id: 'merge',
    title: 'Merge Sort',
    description: 'Divides the array into halves, sorts them, and then merges them.',
    icon: '🔀',
    difficulty: 'Intermediate',
    comingSoon: true,
  },
  {
    id: 'quick',
    title: 'Quick Sort',
    description: 'Uses a pivot element to partition the array and sorts recursively.',
    icon: '⚡',
    difficulty: 'Intermediate',
    comingSoon: true,
  },
];

/**
 * Algorithm Dropdown Component for selecting sorting algorithms
 */
export const AlgorithmDropdown: React.FC<AlgorithmDropdownProps> = ({
  selectedAlgorithm,
  onSelectAlgorithm,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSelectAlgorithm = (algorithm: AlgorithmOption) => {
    if (!algorithm.comingSoon) {
      onSelectAlgorithm(algorithm);
      setIsDropdownOpen(false);
    }
  };

  const renderAlgorithmItem = ({ item }: { item: AlgorithmOption }) => (
    <TouchableOpacity
      style={[
        styles.algorithmItem,
        item.comingSoon && styles.comingSoonItem,
        selectedAlgorithm?.id === item.id && styles.selectedItem,
      ]}
      onPress={() => handleSelectAlgorithm(item)}
      disabled={item.comingSoon}
    >
      <View style={styles.algorithmHeader}>
        <Text style={styles.algorithmIcon}>{item.icon}</Text>
        <View style={styles.algorithmInfo}>
          <Text style={[
            styles.algorithmTitle,
            item.comingSoon && styles.comingSoonText,
          ]}>
            {item.title}
            {item.comingSoon && ' (Coming Soon)'}
          </Text>
          <Text style={styles.algorithmDifficulty}>{item.difficulty}</Text>
        </View>
      </View>
      <Text style={[
        styles.algorithmDescription,
        item.comingSoon && styles.comingSoonText,
      ]}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Dropdown Trigger */}
      <TouchableOpacity
        style={styles.dropdownTrigger}
        onPress={() => setIsDropdownOpen(true)}
      >
        <View style={styles.triggerContent}>
          <Text style={styles.triggerIcon}>
            {selectedAlgorithm?.icon || '📋'}
          </Text>
          <Text style={styles.triggerText}>
            {selectedAlgorithm?.title || 'Select Sorting Algorithm'}
          </Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </View>
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal
        visible={isDropdownOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsDropdownOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsDropdownOpen(false)}
        >
          <View style={styles.dropdownContent}>
            <View style={styles.dropdownHeader}>
              <Text style={styles.dropdownTitle}>Choose Sorting Algorithm</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setIsDropdownOpen(false)}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={sortingAlgorithms}
              renderItem={renderAlgorithmItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              style={styles.algorithmList}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  
  dropdownTrigger: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.primary,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  triggerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  
  triggerIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  
  triggerText: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
  },
  
  dropdownArrow: {
    fontSize: 16,
    color: Colors.primary,
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  
  dropdownContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    maxHeight: '80%',
    width: '100%',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  
  dropdownTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.gray200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  closeButtonText: {
    fontSize: 16,
    color: Colors.gray700,
    fontWeight: 'bold',
  },
  
  algorithmList: {
    padding: 16,
  },
  
  algorithmItem: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.gray200,
  },
  
  selectedItem: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  
  comingSoonItem: {
    opacity: 0.6,
    backgroundColor: Colors.gray100,
  },
  
  algorithmHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  
  algorithmIcon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  
  algorithmInfo: {
    flex: 1,
  },
  
  algorithmTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gray900,
    marginBottom: 4,
  },
  
  algorithmDifficulty: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  
  algorithmDescription: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },
  
  comingSoonText: {
    color: Colors.gray500,
  },
});
