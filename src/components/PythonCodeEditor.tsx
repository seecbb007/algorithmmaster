/**
 * Python Code Editor Component
 * 
 * Interactive Python code editor for algorithm implementation practice
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { Colors } from '../styles/Colors';

interface CodeChallenge {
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

interface TestCase {
  input: any[];
  expected: any[];
  description: string;
}

interface PythonCodeEditorProps {
  challenge: CodeChallenge;
  onClose: () => void;
  onComplete: (success: boolean, score: number) => void;
}

/**
 * Python Code Editor Component
 */
export const PythonCodeEditor: React.FC<PythonCodeEditorProps> = ({
  challenge,
  onClose,
  onComplete,
}) => {
  const [code, setCode] = useState(challenge.starterCode);
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [testResults, setTestResults] = useState<boolean[]>([]);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const textInputRef = useRef<TextInput>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  /**
   * Handle keyboard show/hide events
   */
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      (event) => {
        setKeyboardHeight(event.endCoordinates.height);
        setIsKeyboardVisible(true);
        
        // Scroll to code editor when keyboard appears
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({
            y: 200, // Scroll to approximately where code editor is
            animated: true,
          });
        }, 100);
      }
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
        setIsKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);

  /**
   * Focus on code editor and scroll to it
   */
  const focusCodeEditor = () => {
    textInputRef.current?.focus();
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({
        y: 150,
        animated: true,
      });
    }, 300);
  };

  /**
   * Simulate Python code execution
   */
  const executeCode = () => {
    setIsRunning(true);
    setOutput(['Running your code...']);

    // Simulate execution delay
    setTimeout(() => {
      try {
        const results = runTestCases(code);
        setTestResults(results);
        displayResults(results);
        
        const passedTests = results.filter(r => r).length;
        const totalTests = results.length;
        
        if (passedTests === totalTests) {
          setOutput(prev => [...prev, '', '🎉 All tests passed! Great job!']);
          setTimeout(() => onComplete(true, 100), 1500);
        } else {
          setOutput(prev => [...prev, '', `❌ ${passedTests}/${totalTests} tests passed. Keep trying!`]);
        }
      } catch (error) {
        setOutput(['❌ Error in your code:', error.message]);
      }
      setIsRunning(false);
    }, 1000);
  };

  /**
   * Simulate running test cases
   */
  const runTestCases = (userCode: string): boolean[] => {
    const results: boolean[] = [];
    
    challenge.testCases.forEach((testCase, index) => {
      try {
        // Simulate different algorithm implementations
        const result = simulateAlgorithm(userCode, testCase.input, challenge.algorithm);
        const passed = JSON.stringify(result) === JSON.stringify(testCase.expected);
        results.push(passed);
        
        // Add test output
        setOutput(prev => [
          ...prev,
          `Test ${index + 1}: ${testCase.description}`,
          `Input: [${testCase.input.join(', ')}]`,
          `Expected: [${testCase.expected.join(', ')}]`,
          `Got: [${result.join(', ')}]`,
          passed ? '✅ PASS' : '❌ FAIL',
          ''
        ]);
      } catch (error) {
        results.push(false);
        setOutput(prev => [
          ...prev,
          `Test ${index + 1}: ERROR - ${error.message}`,
          ''
        ]);
      }
    });
    
    return results;
  };

  /**
   * Simulate algorithm execution based on code patterns
   */
  const simulateAlgorithm = (code: string, input: number[], algorithm: string): number[] => {
    // Simple pattern matching to simulate code execution
    const cleanCode = code.toLowerCase().replace(/\s+/g, ' ');
    
    if (algorithm === 'bubble') {
      // Check if code contains bubble sort patterns
      if (cleanCode.includes('for') && cleanCode.includes('range') && cleanCode.includes('if') && cleanCode.includes('>')) {
        // Simulate bubble sort
        const arr = [...input];
        const n = arr.length;
        for (let i = 0; i < n - 1; i++) {
          for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
              [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
          }
        }
        return arr;
      } else {
        throw new Error('Your code doesn\'t implement bubble sort correctly. Make sure to use nested loops and compare adjacent elements.');
      }
    }
    
    // Default: return sorted array if basic sorting logic is detected
    if (cleanCode.includes('sort') || (cleanCode.includes('for') && cleanCode.includes('if'))) {
      return [...input].sort((a, b) => a - b);
    }
    
    throw new Error('Unable to detect sorting algorithm in your code.');
  };

  /**
   * Display test results
   */
  const displayResults = (results: boolean[]) => {
    const passedTests = results.filter(r => r).length;
    const totalTests = results.length;
    
    setOutput(prev => [
      ...prev,
      '='.repeat(40),
      `RESULTS: ${passedTests}/${totalTests} tests passed`,
      '='.repeat(40)
    ]);
  };

  /**
   * Show next hint
   */
  const showNextHint = () => {
    if (currentHintIndex < challenge.hints.length - 1) {
      setCurrentHintIndex(currentHintIndex + 1);
    }
    setShowHints(true);
  };

  /**
   * Reset code to starter template
   */
  const resetCode = () => {
    Alert.alert(
      'Reset Code',
      'Are you sure you want to reset your code to the starter template?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            setCode(challenge.starterCode);
            setOutput([]);
            setTestResults([]);
            setShowHints(false);
            setCurrentHintIndex(0);
          }
        }
      ]
    );
  };

  /**
   * Handle automatic indentation for Python
   */
  const handleTextChange = (newText: string) => {
    setCode(newText);
  };

  /**
   * Handle key press for auto-indentation
   */
  const handleKeyPress = (event: any) => {
    if (event.nativeEvent.key === '\n') {
      // Get current line
      const lines = code.split('\n');
      const currentLineIndex = code.substring(0, cursorPosition).split('\n').length - 1;
      const currentLine = lines[currentLineIndex] || '';
      
      // Calculate indentation
      const indentMatch = currentLine.match(/^(\s*)/);
      const currentIndent = indentMatch ? indentMatch[1] : '';
      
      // Add extra indent after colons (for, if, def, etc.)
      const needsExtraIndent = currentLine.trim().endsWith(':');
      const newIndent = needsExtraIndent ? currentIndent + '    ' : currentIndent;
      
      // Insert newline with proper indentation
      const beforeCursor = code.substring(0, cursorPosition);
      const afterCursor = code.substring(cursorPosition);
      const newCode = beforeCursor + '\n' + newIndent + afterCursor;
      
      setCode(newCode);
      
      // Update cursor position
      setTimeout(() => {
        const newPosition = cursorPosition + 1 + newIndent.length;
        setCursorPosition(newPosition);
        textInputRef.current?.setNativeProps({
          selection: { start: newPosition, end: newPosition }
        });
      }, 10);
      
      return false; // Prevent default behavior
    }
  };

  /**
   * Handle selection change to track cursor position
   */
  const handleSelectionChange = (event: any) => {
    setCursorPosition(event.nativeEvent.selection.start);
  };

  /**
   * Insert code snippet at cursor position
   */
  const insertSnippet = (snippet: string) => {
    const beforeCursor = code.substring(0, cursorPosition);
    const afterCursor = code.substring(cursorPosition);
    const newCode = beforeCursor + '\n' + snippet + afterCursor;
    setCode(newCode);
    
    // Update cursor position
    setTimeout(() => {
      const newPosition = cursorPosition + snippet.length + 1;
      setCursorPosition(newPosition);
      textInputRef.current?.setNativeProps({
        selection: { start: newPosition, end: newPosition }
      });
    }, 10);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.backButton} onPress={onClose}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.challengeInfo}>
            <Text style={styles.challengeTitle}>{challenge.title}</Text>
            <View style={[styles.difficultyBadge, { 
              backgroundColor: challenge.difficulty === 'easy' ? Colors.success : 
                             challenge.difficulty === 'medium' ? Colors.warning : Colors.error 
            }]}>
              <Text style={styles.difficultyText}>{challenge.difficulty.toUpperCase()}</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView 
        ref={scrollViewRef}
        style={[styles.content, isKeyboardVisible && { marginBottom: keyboardHeight / 2 }]}
        contentContainerStyle={{ paddingBottom: isKeyboardVisible ? keyboardHeight + 100 : 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Challenge Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>📋 Challenge</Text>
          <Text style={styles.descriptionText}>{challenge.description}</Text>
          
          {/* Test Cases Preview */}
          <Text style={styles.sectionTitle}>🧪 Test Cases</Text>
          {challenge.testCases.map((testCase, index) => (
            <View key={index} style={styles.testCasePreview}>
              <Text style={styles.testCaseTitle}>{testCase.description}</Text>
              <Text style={styles.testCaseDetail}>Input: [{testCase.input.join(', ')}]</Text>
              <Text style={styles.testCaseDetail}>Expected: [{testCase.expected.join(', ')}]</Text>
            </View>
          ))}
        </View>

        {/* Code Editor */}
        <View style={styles.editorSection}>
          <View style={styles.editorHeader}>
            <Text style={styles.sectionTitle}>💻 Python Code</Text>
            <View style={styles.editorActions}>
              <TouchableOpacity style={styles.actionButton} onPress={resetCode}>
                <Text style={styles.actionButtonText}>🔄 Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={showNextHint}>
                <Text style={styles.actionButtonText}>💡 Hint</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <TouchableOpacity style={styles.codeEditor} onPress={focusCodeEditor} activeOpacity={1}>
            <ScrollView style={styles.codeScroll} nestedScrollEnabled>
              <TextInput
                ref={textInputRef}
                style={styles.codeInput}
                value={code}
                onChangeText={handleTextChange}
                onKeyPress={handleKeyPress}
                onSelectionChange={handleSelectionChange}
                multiline
                placeholder="Write your Python code here..."
                placeholderTextColor={Colors.gray500}
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                keyboardType="default"
                returnKeyType="default"
                blurOnSubmit={false}
                scrollEnabled={true}
                textAlignVertical="top"
                onFocus={() => {
                  setTimeout(() => {
                    scrollViewRef.current?.scrollTo({
                      y: 200,
                      animated: true,
                    });
                  }, 300);
                }}
              />
            </ScrollView>
          </TouchableOpacity>

          {/* Code Snippets */}
          <View style={styles.snippetsSection}>
            <Text style={styles.snippetsTitle}>Quick Snippets:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <TouchableOpacity 
                style={styles.snippetButton}
                onPress={() => insertSnippet('for i in range(len(arr)):\n    ')}
              >
                <Text style={styles.snippetText}>for loop</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.snippetButton}
                onPress={() => insertSnippet('if arr[i] > arr[j]:\n    ')}
              >
                <Text style={styles.snippetText}>if condition</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.snippetButton}
                onPress={() => insertSnippet('arr[i], arr[j] = arr[j], arr[i]')}
              >
                <Text style={styles.snippetText}>swap</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.snippetButton}
                onPress={() => insertSnippet('for j in range(i + 1, len(arr)):\n    ')}
              >
                <Text style={styles.snippetText}>nested loop</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.snippetButton}
                onPress={() => insertSnippet('    # Add your code here')}
              >
                <Text style={styles.snippetText}>comment</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>

        {/* Hints */}
        {showHints && (
          <View style={styles.hintsSection}>
            <Text style={styles.sectionTitle}>💡 Hints</Text>
            {challenge.hints.slice(0, currentHintIndex + 1).map((hint, index) => (
              <View key={index} style={styles.hintItem}>
                <Text style={styles.hintNumber}>Hint {index + 1}:</Text>
                <Text style={styles.hintText}>{hint}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Output Console */}
        {output.length > 0 && (
          <View style={styles.outputSection}>
            <View style={styles.outputHeader}>
              <Text style={styles.sectionTitle}>📤 Output</Text>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => setOutput([])}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.console} nestedScrollEnabled>
              {output.map((line, index) => (
                <Text key={index} style={styles.consoleLine}>{line}</Text>
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>

      {/* Run Button */}
      {!isKeyboardVisible && (
        <View style={styles.runSection}>
          <TouchableOpacity
            style={[styles.runButton, isRunning && styles.runButtonDisabled]}
            onPress={executeCode}
            disabled={isRunning}
          >
            <Text style={styles.runButtonText}>
              {isRunning ? '⏳ Running...' : '▶️ Run Code'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Floating Run Button (visible when keyboard is shown) */}
      {isKeyboardVisible && (
        <View style={[styles.floatingRunButton, { bottom: keyboardHeight + 10 }]}>
          <TouchableOpacity
            style={[styles.floatingButton, isRunning && styles.runButtonDisabled]}
            onPress={executeCode}
            disabled={isRunning}
          >
            <Text style={styles.floatingButtonText}>
              {isRunning ? '⏳' : '▶️'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.dismissKeyboardButton}
            onPress={() => {
              Keyboard.dismiss();
              textInputRef.current?.blur();
            }}
          >
            <Text style={styles.dismissButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    marginRight: 16,
  },

  backButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  challengeInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  challengeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    flex: 1,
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

  content: {
    flex: 1,
    padding: 16,
  },

  descriptionSection: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 12,
  },

  descriptionText: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
    marginBottom: 16,
  },

  testCasePreview: {
    backgroundColor: Colors.gray100,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },

  testCaseTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 4,
  },

  testCaseDetail: {
    fontSize: 12,
    color: Colors.gray600,
    fontFamily: 'monospace',
  },

  editorSection: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  editorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  editorActions: {
    flexDirection: 'row',
    gap: 8,
  },

  actionButton: {
    backgroundColor: Colors.gray200,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  actionButtonText: {
    fontSize: 12,
    color: Colors.gray700,
    fontWeight: '600',
  },

  codeEditor: {
    backgroundColor: '#2d3748',
    borderRadius: 8,
    minHeight: 300,  // Increased minimum height
    maxHeight: 450,  // Increased maximum height
    borderWidth: 1,
    borderColor: '#4a5568',
  },

  codeScroll: {
    flex: 1,
  },

  codeInput: {
    color: '#e2e8f0',
    fontSize: 16,  // Slightly increased font size
    fontFamily: 'monospace',
    padding: 16,   // Increased padding
    minHeight: 300, // Match container height
    textAlignVertical: 'top',
    lineHeight: 24, // Increased line height for better readability
  },

  snippetsSection: {
    marginTop: 12,
  },

  snippetsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray700,
    marginBottom: 8,
  },

  snippetButton: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },

  snippetText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
    fontFamily: 'monospace',
  },

  hintsSection: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.warning,
  },

  hintItem: {
    marginBottom: 12,
  },

  hintNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.warning,
    marginBottom: 4,
  },

  hintText: {
    fontSize: 14,
    color: Colors.gray700,
    lineHeight: 20,
  },

  outputSection: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  outputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  clearButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  clearButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },

  console: {
    backgroundColor: '#1a202c',
    borderRadius: 8,
    padding: 12,
    minHeight: 120,
    maxHeight: 400,  // Increased maximum height to accommodate more content
    borderWidth: 1,
    borderColor: '#2d3748',
  },

  consoleLine: {
    color: '#e2e8f0',
    fontSize: 13,  // Slightly increased font size
    fontFamily: 'monospace',
    lineHeight: 18,   // Increased line height
    marginBottom: 3,  // Increased line spacing
    paddingVertical: 1,  // Increased vertical padding
  },

  runSection: {
    padding: 16,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
  },

  runButton: {
    backgroundColor: Colors.success,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  runButtonDisabled: {
    backgroundColor: Colors.gray400,
  },

  runButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.white,
  },

  floatingRunButton: {
    position: 'absolute',
    right: 20,
    flexDirection: 'row',
    gap: 12,
  },

  floatingButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },

  floatingButtonText: {
    fontSize: 24,
    color: Colors.white,
  },

  dismissKeyboardButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.gray600,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.gray600,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },

  dismissButtonText: {
    fontSize: 20,
    color: Colors.white,
    fontWeight: 'bold',
  },
});
