/**
 * Selection Sort Algorithm Implementation
 * 
 * Selection Sort works by finding the minimum element in the unsorted portion
 * and placing it at the beginning of the sorted portion.
 */

export interface SortStep {
  array: number[];
  comparing?: number[];
  swapped?: number[];
  minIndex?: number;
  currentIndex?: number;
  sortedBoundary?: number;
  description: string;
}

/**
 * Generate a random array for sorting visualization
 * @param length - Length of the array to generate
 * @param min - Minimum value for array elements
 * @param max - Maximum value for array elements
 * @returns Random array of numbers
 */
export const generateRandomArray = (length: number = 8, min: number = 5, max: number = 95): number[] => {
  const array: number[] = [];
  for (let i = 0; i < length; i++) {
    array.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return array;
};

/**
 * Selection Sort Algorithm with step-by-step visualization data
 * 
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 * 
 * Algorithm Steps:
 * 1. Find the minimum element in the unsorted portion
 * 2. Swap it with the first element of the unsorted portion
 * 3. Move the boundary between sorted and unsorted portions
 * 4. Repeat until the entire array is sorted
 * 
 * @param arr - Array to be sorted
 * @returns Array of steps showing the sorting process
 */
export const selectionSort = (arr: number[]): SortStep[] => {
  const sortedArray = [...arr];
  const steps: SortStep[] = [];
  const n = sortedArray.length;

  // Add initial state
  steps.push({
    array: [...sortedArray],
    sortedBoundary: 0,
    description: 'Starting Selection Sort. We will find the minimum element in each pass.',
  });

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    
    // Show the start of a new pass
    steps.push({
      array: [...sortedArray],
      currentIndex: i,
      minIndex: minIndex,
      sortedBoundary: i,
      description: `Pass ${i + 1}: Looking for the minimum element starting from position ${i}`,
    });

    // Find the minimum element in the remaining unsorted array
    for (let j = i + 1; j < n; j++) {
      // Show comparison
      steps.push({
        array: [...sortedArray],
        comparing: [minIndex, j],
        currentIndex: i,
        minIndex: minIndex,
        sortedBoundary: i,
        description: `Comparing ${sortedArray[minIndex]} at position ${minIndex} with ${sortedArray[j]} at position ${j}`,
      });

      // If we found a smaller element, update minIndex
      if (sortedArray[j] < sortedArray[minIndex]) {
        minIndex = j;
        steps.push({
          array: [...sortedArray],
          minIndex: minIndex,
          currentIndex: i,
          sortedBoundary: i,
          description: `Found smaller element ${sortedArray[minIndex]} at position ${minIndex}. New minimum!`,
        });
      }
    }

    // Swap if needed
    if (minIndex !== i) {
      // Show the swap
      steps.push({
        array: [...sortedArray],
        swapped: [i, minIndex],
        currentIndex: i,
        sortedBoundary: i,
        description: `Swapping ${sortedArray[i]} at position ${i} with minimum ${sortedArray[minIndex]} at position ${minIndex}`,
      });

      // Perform the swap
      [sortedArray[i], sortedArray[minIndex]] = [sortedArray[minIndex], sortedArray[i]];

      // Show result after swap
      steps.push({
        array: [...sortedArray],
        sortedBoundary: i + 1,
        description: `After swap: ${sortedArray[i]} is now in its correct position`,
      });
    } else {
      // Element was already in correct position
      steps.push({
        array: [...sortedArray],
        sortedBoundary: i + 1,
        description: `Element ${sortedArray[i]} was already in its correct position`,
      });
    }
  }

  // Final step - array is completely sorted
  steps.push({
    array: [...sortedArray],
    sortedBoundary: n,
    description: 'Selection Sort complete! All elements are now in their correct positions.',
  });

  return steps;
};

/**
 * Get algorithm information for educational purposes
 */
export const getSelectionSortInfo = () => {
  return {
    title: 'Selection Sort',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    description: 'Selection Sort finds the minimum element and places it at the beginning of the unsorted portion.',
    advantages: [
      'Simple to understand and implement',
      'In-place sorting (O(1) space complexity)',
      'Performs well on small datasets',
      'Number of swaps is minimized (at most n-1 swaps)'
    ],
    disadvantages: [
      'Poor performance on large datasets (O(n²) time complexity)',
      'Not stable (relative order of equal elements may change)',
      'Always performs O(n²) comparisons regardless of input'
    ],
    pythonCode: `def selection_sort(arr):
    """
    Selection Sort Algorithm
    Time Complexity: O(n²)
    Space Complexity: O(1)
    """
    n = len(arr)
    
    # Traverse through all array elements
    for i in range(n - 1):
        # Find the minimum element in remaining unsorted array
        min_index = i
        
        for j in range(i + 1, n):
            if arr[j] < arr[min_index]:
                min_index = j
        
        # Swap the found minimum element with the first element
        if min_index != i:
            arr[i], arr[min_index] = arr[min_index], arr[i]
    
    return arr

# Example usage:
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_numbers = selection_sort(numbers)
print(sorted_numbers)  # Output: [11, 12, 22, 25, 34, 64, 90]`
  };
};
