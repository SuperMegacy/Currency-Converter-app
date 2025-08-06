import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import CountryFlag from 'react-native-country-flag';
import {
  CURRENCY_FLAGS,
  CURRENCY_NAMES,
  CURRENCY_METADATA,
} from '../constants/currencies';
import * as Animatable from 'react-native-animatable';

/* ConvertedList Component
 * This component displays a list of converted currencies with their flags, names, symbols, and values.
 * It expects a `conversions` prop which is an array of objects containing currency data.
 */
const ConvertedList = ({ conversions }) => {
  if (!Array.isArray(conversions) || conversions.length === 0) {
    return null;
  }
  /* This component renders a list of converted currencies with flags, names, and values. */
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Converted Currencies</Text>
     {conversions.map((item, index) => {
  const flag = CURRENCY_FLAGS[item.currency] || '🏳️';
  const currencyName = CURRENCY_NAMES[item.currency] || item.currency;
  const metadata = CURRENCY_METADATA[item.currency] || {};
  const { symbol, decimalPlaces } = metadata;

  return (
    <Animatable.View
      animation="fadeInUp"
      delay={index * 100} // stagger the appearance
      duration={500}
      useNativeDriver
      style={styles.card}
      key={item.id}
    >
      <View style={styles.leftContent}>
        <Text style={styles.flagText}>{flag}</Text>
        <View>
          <Text style={styles.currencyCode}>{item.currency} - {currencyName}</Text>
        </View>
      </View>
      <Text style={styles.value}>
        {symbol}{item.value.toFixed(decimalPlaces ?? 2)}
      </Text>
    </Animatable.View>
  );
})}

    </View>
  );
};

// Styles for the ConvertedList component
const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#f4f7fc',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  symbol: {
    fontSize: 12,
    color: '#555',
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2a9d8f',
  },
  flag: {
    width: 24,
    height: 16,
    borderRadius: 2,
    marginRight: 8,
  },
});

export default ConvertedList;
// This component renders a list of converted currencies.