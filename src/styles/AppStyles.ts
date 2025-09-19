/**
 * Main App Styles
 * 
 * Centralized styling for the main App component
 */

import { StyleSheet } from 'react-native';
import { Colors } from './Colors';

export const AppStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  
  content: {
    padding: 16,
  },
  
  header: {
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: Colors.primary,
    padding: 20,
    borderRadius: 16,
  },
  
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 8,
  },
  
  subtitle: {
    fontSize: 16,
    color: Colors.white,
    opacity: 0.9,
  },
  
  arrayContainer: {
    marginBottom: 24,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gray800,
    marginBottom: 12,
  },
  
  arrayDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 16,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  arrayItem: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  
  arrayItemText: {
    color: Colors.white,
    fontSize: 14,  // Slightly reduced font size to fit smaller boxes
    fontWeight: 'bold',
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,  // Remove extra font padding on Android
  },
  
  stepContainer: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 8,
  },
  
  stepDescription: {
    fontSize: 14,
    color: Colors.gray800,
    lineHeight: 20,
  },
  
  controlsContainer: {
    marginBottom: 24,
  },
  
  button: {
    backgroundColor: Colors.gray200,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  
  dangerButton: {
    backgroundColor: Colors.error,
  },
  
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.gray800,
  },
  
  primaryButtonText: {
    color: Colors.white,
  },
  
  infoContainer: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gray800,
    marginBottom: 8,
  },
  
  infoText: {
    fontSize: 14,
    color: Colors.gray600,
    lineHeight: 20,
  },
  
  codeContainer: {
    backgroundColor: Colors.gray800,
    padding: 16,
    borderRadius: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  codeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 12,
  },
  
  codeText: {
    fontSize: 14,
    color: Colors.gray200,
    fontFamily: 'monospace',
    lineHeight: 20,
  },

  infoSection: {
    marginBottom: 16,
  },

  infoSubtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.gray800,
    marginBottom: 8,
  },
});
