import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Platform, 

} from 'react-native';
import { ALL_CURRENCIES, CURRENCY_FLAGS, CURRENCY_NAMES } from '../constants/currencies';
import { SafeAreaView } from 'react-native-safe-area-context';

const MIN_CURRENCIES = 5;
// Minimum number of currencies that must be selected
// This constant defines the minimum number of currencies that must be selected by the user.
const CurrencyManagerModal = ({ visible, activeCurrencies, onApply, onCancel }) => {
  const [selected, setSelected] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
// useState to manage selected currencies and search term
  useEffect(() => {
    if (visible) {
      setSelected(activeCurrencies);
      setSearchTerm('');
    }
  }, [visible, activeCurrencies]);

  // Toggle currency selection
  // This function adds or removes a currency from the selected list
  const toggleCurrency = (currency) => {
    if (selected.includes(currency)) {
      if (selected.length === MIN_CURRENCIES) {
        Alert.alert(
          'Minimum Currencies',
          `You must select at least ${MIN_CURRENCIES} currencies.`,
        );
        return;
      }
      setSelected(selected.filter((c) => c !== currency));
    } else {
      setSelected([...selected, currency]);
    }
  };

  // Handle Apply button click
  // This function checks if the selected currencies meet the minimum requirement
  const handleApply = () => {
    if (selected.length < MIN_CURRENCIES) {
      Alert.alert(
        'Too Few Currencies',
        `Please select at least ${MIN_CURRENCIES} currencies.`,
      );
      return;
    }
    onApply(selected);
  };

  // Filter currencies based on search term
  // This function filters the list of currencies based on the search input
  const filteredCurrencies = ALL_CURRENCIES.filter(currency => 
    currency.toLowerCase().includes(searchTerm.toLowerCase()) ||
    CURRENCY_NAMES[currency].toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Modal 
      visible={visible} 
      animationType="slide" 
      transparent={false}
      statusBarTranslucent={true}
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.modalTitle}>Manage Currencies</Text>
          <Text style={styles.counterText}>
            {selected.length} selected (min {MIN_CURRENCIES})
          </Text>
        </View>
      {/* Search Input */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search currencies..."
          placeholderTextColor="lightgray"
          value={searchTerm}
          onChangeText={setSearchTerm}
          clearButtonMode="while-editing"
        />

        {/* Currency List */}
        <FlatList
          data={filteredCurrencies}
          keyExtractor={(item) => item}
          renderItem={({ item }) => {
            const isSelected = selected.includes(item);
            return (
              <TouchableOpacity
                style={[styles.currencyItem, isSelected && styles.selectedItem]}
                onPress={() => toggleCurrency(item)}
                accessible={true}
                accessibilityLabel={`${CURRENCY_NAMES[item]}, ${isSelected ? 'selected' : 'not selected'}`}
                accessibilityRole="button"
              >
                {/* Displaying the currency flag, code, and name */}
                <Text style={styles.currencyFlag}>{CURRENCY_FLAGS[item]}</Text>
                <View style={styles.currencyTextContainer}>
                  <Text style={[styles.currencyCode, isSelected && styles.selectedText]}>
                    {item}
                  </Text>
                  <Text style={[styles.currencyName, isSelected && styles.selectedText]}>
                    {CURRENCY_NAMES[item]}
                  </Text>
                </View>
                {isSelected && (
                  <View style={styles.checkmarkContainer}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          }}
          extraData={selected}
          contentContainerStyle={styles.listContent}
        />

        <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.button, styles.cancelButton]}
            onPress={onCancel}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.button, styles.applyButton, selected.length < MIN_CURRENCIES && styles.disabledButton]}
            onPress={handleApply}
            disabled={selected.length < MIN_CURRENCIES}
          >
            <Text style={styles.applyButtonText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    zIndex: 1,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: 'blue',
    marginBottom: 5,
  },
  counterText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  searchInput: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 20,
    marginBottom: 10,
    borderRadius: 10,
    fontSize: 16,
    color: 'lightblue',
    borderWidth: 1,
    borderColor: 'blue',
  },
  listContent: {
    paddingBottom: 100,
  },
  currencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedItem: {
    backgroundColor: '#e3f2fd',
  },
  currencyFlag: {
    fontSize: 28,
    marginRight: 15,
    width: 30,
  },
  currencyTextContainer: {
    flex: 1,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 3,
  },
  currencyName: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  selectedText: {
    color: '#1976d2',
  },
  checkmarkContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1976d2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  cancelButton: {
    backgroundColor: 'lightgreen',
  },
  applyButton: {
    backgroundColor: 'lightgreen',
  },
  disabledButton: {
    opacity: 0.5,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default CurrencyManagerModal;