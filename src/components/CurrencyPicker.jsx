import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { CURRENCY_FLAGS, CURRENCY_NAMES } from '../constants/currencies';

// CurrencyPicker Component
// This component allows users to select a currency from a dropdown list.
const CurrencyPicker = ({ selectedCurrency, onSelectCurrency, currencies }) => {
  return (
    <View style={styles.pickerContainer}>
      <Picker
        selectedValue={selectedCurrency}
        onValueChange={onSelectCurrency}
        style={styles.picker}
      >
        {currencies.map((currency) => (
          <Picker.Item
            key={currency}
            label={`${CURRENCY_FLAGS[currency] || ''} ${currency} - ${CURRENCY_NAMES[currency]}`} 
            value={currency}
          />
        ))}
      </Picker>
    </View>
  );
};

const styles = StyleSheet.create({
  pickerContainer: {
    margin: 10,
  },
  picker: {
    height: 50,
    width: '100%',
  },
});

export default CurrencyPicker;
// This component renders a currency picker using the Picker component from @react-native-picker/picker.
// It takes selectedCurrency, onSelectCurrency, and currencies as props.