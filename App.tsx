/**
 * Algorithm Learning App - Main Navigation
 * Interactive algorithm learning through visualization
 *
 * @format
 */

import React, { useState } from 'react';

// Import our modular components
import { HomeScreen } from './src/components/HomeScreen';
import { SortingCategoryScreen } from './src/components/SortingCategoryScreen';
import { BubbleSortScreen } from './src/components/BubbleSortScreen';
import { SelectionSortScreen } from './src/components/SelectionSortScreen';

// Navigation state type
type Screen = 'home' | 'sortingCategory' | 'bubbleSort' | 'selectionSort';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  /**
   * Navigate to algorithm category screen
   */
  const handleNavigateToAlgorithm = (algorithmType: string) => {
    if (algorithmType === 'sorting') {
      setCurrentScreen('sortingCategory');
    }
  };

  /**
   * Navigate to specific sorting algorithm
   */
  const handleSelectSortingAlgorithm = (algorithmId: string) => {
    if (algorithmId === 'bubble') {
      setCurrentScreen('bubbleSort');
    } else if (algorithmId === 'selection') {
      setCurrentScreen('selectionSort');
    }
    // Future: Add other sorting algorithms here
    // else if (algorithmId === 'insertion') {
    //   setCurrentScreen('insertionSort');
    // }
  };

  /**
   * Navigate back to home screen
   */
  const handleNavigateToHome = () => {
    setCurrentScreen('home');
  };

  /**
   * Navigate back to sorting category screen
   */
  const handleNavigateToSortingCategory = () => {
    setCurrentScreen('sortingCategory');
  };

  // Render current screen based on navigation state
  switch (currentScreen) {
    case 'home':
      return (
        <HomeScreen onNavigateToAlgorithm={handleNavigateToAlgorithm} />
      );
    case 'sortingCategory':
      return (
        <SortingCategoryScreen 
          onBack={handleNavigateToHome}
          onSelectAlgorithm={handleSelectSortingAlgorithm}
        />
      );
    case 'bubbleSort':
      return (
        <BubbleSortScreen onBack={handleNavigateToSortingCategory} />
      );
    case 'selectionSort':
      return (
        <SelectionSortScreen onBack={handleNavigateToSortingCategory} />
      );
    default:
      return (
        <HomeScreen onNavigateToAlgorithm={handleNavigateToAlgorithm} />
      );
  }
}

export default App;
