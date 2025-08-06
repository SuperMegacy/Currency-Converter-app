// /components/ConversionHistory.jsx

import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CURRENCY_NAMES } from '../constants/currencies';

// This function formats the ISO date string into a more readable format.
// It converts the ISO string to a Date object and formats it to a locale string.
const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleString(); // e.g. "6/4/2025, 2:15:30 PM"
};

// ConversionHistory Component
// This component displays a list of conversion history entries.
const ConversionHistory = ({ history, onSelect, onDelete }) => {
  if (!Array.isArray(history) || history.length === 0) {
    return null;
  }
// If history is empty, return null to avoid rendering anything.
// This component expects a history prop which is an array of conversion entries.
  return (
    <ScrollView style={styles.container}>
      {history.map((entry) => (
        <View key={entry.id} style={styles.card}>
          <TouchableOpacity
            onPress={() => onSelect(entry)}
            style={styles.touchableRow}
            activeOpacity={0.7}
          >
            <View style={styles.rowLeft}>
              <Ionicons name="time-outline" size={18} color="#555" />
              <Text style={styles.timestamp}>{formatDate(entry.timestamp)}</Text>
            </View>

            <View style={styles.rowRight}>
              <TouchableOpacity onPress={() => onDelete(entry.id)}>
                <Text style={styles.deleteText}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>

          <Text style={styles.mainText}>
            {entry.amount} {entry.base} (
            {CURRENCY_NAMES[entry.base] || entry.base})
          </Text>
          {/* Displaying the conversions for the entry */}
          {/* This section maps through the conversions array and displays each conversion */}
          <View style={styles.conversionsContainer}>
            {Array.isArray(entry.conversions) && entry.conversions.length > 0 ? (
              entry.conversions.map((c) => (
                <Text key={c.currency} style={styles.conversionText}>
                  • {c.value} {c.currency} (
                  {CURRENCY_NAMES[c.currency] || c.currency})
                </Text>
              ))
            ) : (
              <Text style={styles.conversionText}>No conversions</Text>
            )}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

// Styles for the ConversionHistory component
// This defines the styles used in the component, including layout, colors, and typography.
const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  touchableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowRight: {
    // delete icon container
  },
  timestamp: {
    marginLeft: 6,
    fontSize: 12,
    color: '#777',
  },
  mainText: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 6,
    color: '#333',
  },
  conversionsContainer: {
    paddingLeft: 10,
  },
  conversionText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  deleteText: {
    fontSize: 18,
    color: 'red',
  },
});

export default ConversionHistory;
// This component displays a list of conversion history entries.