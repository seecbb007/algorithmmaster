/**
 * Coding Challenges Data
 * 
 * Python coding challenges for sorting algorithms
 */

export interface TestCase {
  input: number[];
  expected: number[];
  description: string;
}

export interface CodeChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  algorithm: string;
  starterCode: string;
  testCases: TestCase[];
  hints: string[];
  expectedOutput: string[];
}

export const sortingChallenges: CodeChallenge[] = [
  {
    id: 'bubble-sort-basic',
    title: 'Implement Bubble Sort',
    description: `Implement the bubble sort algorithm to sort an array of integers in ascending order.

Bubble Sort works by:
1. Comparing adjacent elements in the array
2. Swapping them if they are in the wrong order
3. Repeating this process until no more swaps are needed

Your function should modify the array in-place and return the sorted array.`,
    difficulty: 'easy',
    algorithm: 'bubble',
    starterCode: `def bubble_sort(arr):
    """
    Sort an array using bubble sort algorithm.
    
    Args:
        arr: List of integers to sort
    
    Returns:
        List of integers sorted in ascending order
    """
    # Your code here
    n = len(arr)
    
    # TODO: Implement bubble sort
    # Hint: Use nested loops
    # Outer loop: number of passes
    # Inner loop: comparisons and swaps
    
    return arr

# Test your function
if __name__ == "__main__":
    test_arr = [64, 34, 25, 12, 22, 11]
    print("Original:", test_arr)
    result = bubble_sort(test_arr.copy())
    print("Sorted:", result)`,
    testCases: [
      {
        input: [64, 34, 25, 12, 22, 11],
        expected: [11, 12, 22, 25, 34, 64],
        description: 'Basic unsorted array'
      },
      {
        input: [5, 2, 8, 1, 9],
        expected: [1, 2, 5, 8, 9],
        description: 'Random order array'
      },
      {
        input: [1, 2, 3, 4, 5],
        expected: [1, 2, 3, 4, 5],
        description: 'Already sorted array'
      },
      {
        input: [5, 4, 3, 2, 1],
        expected: [1, 2, 3, 4, 5],
        description: 'Reverse sorted array'
      },
      {
        input: [42],
        expected: [42],
        description: 'Single element array'
      }
    ],
    hints: [
      'Start with a nested loop structure: for i in range(n-1): for j in range(n-i-1):',
      'Compare adjacent elements: if arr[j] > arr[j+1]:',
      'Swap elements using Python tuple assignment: arr[j], arr[j+1] = arr[j+1], arr[j]',
      'The outer loop controls the number of passes, the inner loop does comparisons',
      'After each pass, the largest element "bubbles up" to its correct position'
    ],
    expectedOutput: [
      'Original: [64, 34, 25, 12, 22, 11]',
      'Sorted: [11, 12, 22, 25, 34, 64]'
    ]
  },
  {
    id: 'bubble-sort-optimized',
    title: 'Optimized Bubble Sort',
    description: `Implement an optimized version of bubble sort that can detect when the array is already sorted.

The optimization:
- Add a flag to track if any swaps were made during a pass
- If no swaps are made, the array is already sorted and we can stop early
- This improves best-case time complexity from O(n²) to O(n)

Your function should return both the sorted array and the number of passes made.`,
    difficulty: 'medium',
    algorithm: 'bubble',
    starterCode: `def optimized_bubble_sort(arr):
    """
    Sort an array using optimized bubble sort algorithm.
    
    Args:
        arr: List of integers to sort
    
    Returns:
        Tuple: (sorted_array, number_of_passes)
    """
    n = len(arr)
    passes = 0
    
    # TODO: Implement optimized bubble sort
    # Use a flag to detect when no swaps are made
    
    return arr, passes

# Test your function
if __name__ == "__main__":
    test_cases = [
        [64, 34, 25, 12, 22, 11],  # Unsorted
        [1, 2, 3, 4, 5],           # Already sorted
        [5, 4, 3, 2, 1]            # Reverse sorted
    ]
    
    for test_arr in test_cases:
        original = test_arr.copy()
        result, passes = optimized_bubble_sort(test_arr.copy())
        print(f"Original: {original}")
        print(f"Sorted: {result}, Passes: {passes}")
        print()`,
    testCases: [
      {
        input: [64, 34, 25, 12, 22, 11],
        expected: [11, 12, 22, 25, 34, 64],
        description: 'Unsorted array - should take multiple passes'
      },
      {
        input: [1, 2, 3, 4, 5],
        expected: [1, 2, 3, 4, 5],
        description: 'Already sorted - should take only 1 pass'
      },
      {
        input: [2, 1, 3, 4, 5],
        expected: [1, 2, 3, 4, 5],
        description: 'Nearly sorted - should take few passes'
      }
    ],
    hints: [
      'Use a boolean flag like "swapped = True" before the outer loop',
      'Set the flag to False at the start of each pass',
      'Set the flag to True whenever you make a swap',
      'Break out of the outer loop if no swaps were made in a pass',
      'Count the number of passes and return it along with the sorted array'
    ],
    expectedOutput: [
      'Original: [64, 34, 25, 12, 22, 11]',
      'Sorted: [11, 12, 22, 25, 34, 64], Passes: 6',
      'Original: [1, 2, 3, 4, 5]',
      'Sorted: [1, 2, 3, 4, 5], Passes: 1'
    ]
  },
  {
    id: 'selection-sort-basic',
    title: 'Implement Selection Sort',
    description: `Implement the selection sort algorithm to sort an array of integers in ascending order.

Selection Sort works by:
1. Finding the minimum element in the unsorted portion
2. Swapping it with the first element of the unsorted portion
3. Moving the boundary of the sorted portion one position to the right
4. Repeating until the entire array is sorted

Your function should sort the array in-place and return it.`,
    difficulty: 'easy',
    algorithm: 'selection',
    starterCode: `def selection_sort(arr):
    """
    Sort an array using selection sort algorithm.
    
    Args:
        arr: List of integers to sort
    
    Returns:
        List of integers sorted in ascending order
    """
    n = len(arr)
    
    # TODO: Implement selection sort
    # Hint: For each position, find the minimum in remaining array
    
    return arr

# Test your function
if __name__ == "__main__":
    test_arr = [64, 25, 12, 22, 11]
    print("Original:", test_arr)
    result = selection_sort(test_arr.copy())
    print("Sorted:", result)`,
    testCases: [
      {
        input: [64, 25, 12, 22, 11],
        expected: [11, 12, 22, 25, 64],
        description: 'Basic unsorted array'
      },
      {
        input: [3, 1, 4, 1, 5],
        expected: [1, 1, 3, 4, 5],
        description: 'Array with duplicates'
      },
      {
        input: [9, 8, 7, 6, 5],
        expected: [5, 6, 7, 8, 9],
        description: 'Reverse sorted array'
      }
    ],
    hints: [
      'Use an outer loop: for i in range(n):',
      'For each i, assume arr[i] is the minimum: min_idx = i',
      'Use inner loop to find actual minimum: for j in range(i+1, n):',
      'Update min_idx if arr[j] < arr[min_idx]',
      'Swap arr[i] with arr[min_idx] after finding minimum'
    ],
    expectedOutput: [
      'Original: [64, 25, 12, 22, 11]',
      'Sorted: [11, 12, 22, 25, 64]'
    ]
  },
  {
    id: 'selection-sort-advanced',
    title: 'Selection Sort with Statistics',
    description: `Implement selection sort and track detailed statistics about the sorting process.

Your function should:
1. Sort the array using selection sort
2. Count the total number of comparisons made
3. Count the total number of swaps performed
4. Return both the sorted array and the statistics

This will help you understand the algorithm's behavior and performance characteristics.`,
    difficulty: 'medium',
    algorithm: 'selection',
    starterCode: `def selection_sort_with_stats(arr):
    """
    Sort an array using selection sort and track statistics.
    
    Args:
        arr: List of integers to sort
    
    Returns:
        Tuple: (sorted_array, comparisons, swaps)
    """
    n = len(arr)
    comparisons = 0
    swaps = 0
    
    # TODO: Implement selection sort with statistics tracking
    # Count every comparison and swap operation
    
    return arr, comparisons, swaps

# Test your function
if __name__ == "__main__":
    test_cases = [
        [64, 25, 12, 22, 11],
        [5, 4, 3, 2, 1],
        [1, 2, 3, 4, 5]
    ]
    
    for test_arr in test_cases:
        original = test_arr.copy()
        result, comps, swaps = selection_sort_with_stats(test_arr.copy())
        print(f"Original: {original}")
        print(f"Sorted: {result}")
        print(f"Comparisons: {comps}, Swaps: {swaps}")
        print()`,
    testCases: [
      {
        input: [64, 25, 12, 22, 11],
        expected: [11, 12, 22, 25, 64],
        description: 'Unsorted array - track comparisons and swaps'
      },
      {
        input: [5, 4, 3, 2, 1],
        expected: [1, 2, 3, 4, 5],
        description: 'Reverse sorted - maximum swaps needed'
      },
      {
        input: [1, 2, 3, 4, 5],
        expected: [1, 2, 3, 4, 5],
        description: 'Already sorted - no swaps needed'
      }
    ],
    hints: [
      'Initialize counters: comparisons = 0, swaps = 0',
      'Increment comparisons every time you compare two elements',
      'Increment swaps only when you actually swap elements (min_idx != i)',
      'For array of size n, expect (n-1) + (n-2) + ... + 1 = n(n-1)/2 comparisons',
      'Number of swaps varies based on input, but never exceeds n-1'
    ],
    expectedOutput: [
      'Original: [64, 25, 12, 22, 11]',
      'Sorted: [11, 12, 22, 25, 64]',
      'Comparisons: 10, Swaps: 4'
    ]
  },
  {
    id: 'insertion-sort-basic',
    title: 'Implement Insertion Sort',
    description: `Implement the insertion sort algorithm to sort an array of integers in ascending order.

Insertion Sort works by:
1. Starting with the second element (index 1)
2. Comparing it with elements before it
3. Shifting larger elements to the right
4. Inserting the current element at the correct position
5. Repeating for all elements

Think of it like sorting playing cards in your hand - you pick up each card and insert it in the right position.`,
    difficulty: 'medium',
    algorithm: 'insertion',
    starterCode: `def insertion_sort(arr):
    """
    Sort an array using insertion sort algorithm.
    
    Args:
        arr: List of integers to sort
    
    Returns:
        List of integers sorted in ascending order
    """
    # TODO: Implement insertion sort
    # Start from the second element (index 1)
    
    return arr

# Test your function
if __name__ == "__main__":
    test_arr = [12, 11, 13, 5, 6]
    print("Original:", test_arr)
    result = insertion_sort(test_arr.copy())
    print("Sorted:", result)`,
    testCases: [
      {
        input: [12, 11, 13, 5, 6],
        expected: [5, 6, 11, 12, 13],
        description: 'Basic unsorted array'
      },
      {
        input: [5, 2, 4, 6, 1, 3],
        expected: [1, 2, 3, 4, 5, 6],
        description: 'Random order array'
      },
      {
        input: [1, 2, 3, 4, 5],
        expected: [1, 2, 3, 4, 5],
        description: 'Already sorted (best case)'
      }
    ],
    hints: [
      'Start with: for i in range(1, len(arr)):',
      'Store current element: key = arr[i]',
      'Initialize: j = i - 1',
      'Shift elements: while j >= 0 and arr[j] > key:',
      'Insert key at correct position: arr[j + 1] = key'
    ],
    expectedOutput: [
      'Original: [12, 11, 13, 5, 6]',
      'Sorted: [5, 6, 11, 12, 13]'
    ]
  }
];
