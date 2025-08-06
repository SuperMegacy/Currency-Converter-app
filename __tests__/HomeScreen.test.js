import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import HomeScreen from '../src/screens/HomeScreen';

//  Mock CurrencyPicker
jest.mock('../src/components/CurrencyPicker', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({ selectedCurrency, onSelectCurrency, currencies }) => {
    return <Text testID="currency-picker-label">Currency Picker</Text>;
  };
});

// Mock ConvertedList
jest.mock('../src/components/ConvertedList', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({ conversions }) => {
    return (
      <>
        {conversions && conversions.map((c) => (
          <Text key={c.currency}>{`${c.currency}: ${c.value}`}</Text>
        ))}
      </>
    );
  };
});

//  Mock ConversionHistory
jest.mock('../src/components/ConversionHistory', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return () => <Text>Conversion History</Text>;
});

//  Mock CurrencyManagerModal
jest.mock('../src/components/CurrencyManagerModal', () => {
  return () => null;
});

//  Mock AsyncStorage utilities
jest.mock('../src/storage/conversionStorage', () => ({
  getHistory: jest.fn(() => Promise.resolve([])),
  addHistoryEntry: jest.fn(() => Promise.resolve()),
  clearHistory: jest.fn(() => Promise.resolve()),
}));

// ✅ Mock uuid
jest.mock('uuid', () => ({
  v4: () => 'mock-uuid',
}));

// ✅ Mock currency conversion API

describe('HomeScreen', () => {
  it('renders main UI elements', () => {
    const { getByText, getByPlaceholderText } = render(<HomeScreen />);

    expect(getByText('Currency Converter')).toBeTruthy();
    expect(getByPlaceholderText('Enter amount')).toBeTruthy();
    expect(getByText('Convert')).toBeTruthy();
    expect(getByText('Manage Currencies')).toBeTruthy();
  });

  // ✅ Test currency picker
  // it('renders currency picker with default selected currency'
  it('performs conversion and displays converted values', async () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<HomeScreen />);

    fireEvent.changeText(getByPlaceholderText('Enter amount'), '100');
    fireEvent.press(getByText('Convert'));

    await waitFor(() => {
      expect(queryByText(/EUR:/)).toBeTruthy(); // Change if other currencies are present
    });
  });
});
