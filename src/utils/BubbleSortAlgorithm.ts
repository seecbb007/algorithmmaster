/**
 * Bubble Sort Algorithm Implementation
 * 
 * Contains the bubble sort logic and step generation
 * for visualization purposes
 */

export interface SortStep {
  array: number[];
  comparing?: number[];
  swapped?: number[];
  description: string;
}

/**
 * Bubble Sort Algorithm Implementation
 * 
 * @param arr - Array of numbers to sort
 * @returns Array of steps for visualization
 */
export const bubbleSort = (arr: number[]): SortStep[] => {
  const sortedArray = [...arr];
  const steps: SortStep[] = [];
  const n = sortedArray.length;

  // Add initial state
  steps.push({
    array: [...sortedArray],
    description: 'Starting bubble sort algorithm',
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      // Add comparison step
      steps.push({
        array: [...sortedArray],
        comparing: [j, j + 1],
        description: `Comparing ${sortedArray[j]} and ${sortedArray[j + 1]}`,
      });

      if (sortedArray[j] > sortedArray[j + 1]) {
        // Perform swap
        [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
        swapped = true;

        // Add swap step
        steps.push({
          array: [...sortedArray],
          swapped: [j, j + 1],
          description: `Swapped ${sortedArray[j + 1]} and ${sortedArray[j]}`,
        });
      }
    }

    // Early termination if no swaps occurred
    if (!swapped) {
      steps.push({
        array: [...sortedArray],
        description: 'Array is now sorted! No more swaps needed.',
      });
      break;
    }
  }

  // Add final step
  steps.push({
    array: [...sortedArray],
    description: 'Bubble sort complete! Array is now sorted.',
  });

  return steps;
};

/**
 * Generate a random array for sorting practice
 * 
 * @param size - Size of the array
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns Random array of numbers
 */
export const generateRandomArray = (size: number = 6, min: number = 10, max: number = 99): number[] => {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);
};

/**
 * Check if an array is sorted in ascending order
 * 
 * @param array - Array to check
 * @returns True if sorted, false otherwise
 */
export const isSorted = (array: number[]): boolean => {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] > array[i + 1]) {
      return false;
    }
  }
  return true;
};

/**
 * Get algorithm information for educational purposes
 */
export const getBubbleSortInfo = () => {
  return {
    title: 'Bubble Sort',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    description: 'Bubble Sort is a simple sorting algorithm that repeatedly compares adjacent elements and swaps them if they are in the wrong order.',
    advantages: [
      'Simple to understand and implement',
      'In-place sorting (O(1) space complexity)',
      'Stable sorting algorithm',
      'Can detect if the list is already sorted (with optimization)'
    ],
    disadvantages: [
      'Poor performance on large datasets (O(n²) time complexity)',
      'Many unnecessary comparisons',
      'Not efficient for real-world applications',
      'Always performs O(n²) comparisons in worst case'
    ],
    pythonCode: `def bubble_sort(arr):
    """
    Bubble Sort Algorithm
    Time Complexity: O(n²)
    Space Complexity: O(1)
    """
    n = len(arr)
    
    # Traverse through all array elements
    for i in range(n):
        # Last i elements are already in place
        for j in range(0, n - i - 1):
            # Traverse the array from 0 to n-i-1
            # Swap if the element found is greater than the next element
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    
    return arr

# Example usage:
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_numbers = bubble_sort(numbers)
print(sorted_numbers)  # Output: [11, 12, 22, 25, 34, 64, 90]`
  };
};
