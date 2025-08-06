import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

import CurrencyPicker from '../components/CurrencyPicker';
import ConvertedList from '../components/ConvertedList';
import ConversionHistory from '../components/ConversionHistory';
import CurrencyManagerModal from '../components/CurrencyManagerModal';
// This is the main screen of the app, where users can convert currencies and view conversion history.
// It includes a currency picker, input for amount, and buttons to convert or view history.
import {
  ALL_CURRENCIES,
  DEFAULT_CURRENCIES as INITIAL_DEFAULTS,
  CONVERSION_RATES,
} from '../constants/currencies';

import {
  getHistory,
  addHistoryEntry,
  clearHistory as clearHistoryStorage,
} from '../storage/conversionStorage';

import { v4 as uuidv4 } from 'uuid';

const MIN_CURRENCIES = 5;
// This is the main screen of the app, where users can convert currencies and view conversion history.
// It includes a currency picker, input for amount, and buttons to convert or view history.
const HomeScreen = () => {
  const [defaultCurrency, setDefaultCurrency] = useState(INITIAL_DEFAULTS[0]);
  const [amount, setAmount] = useState('');
  const [convertedList, setConvertedList] = useState([]);
  const [conversionHistory, setConversionHistory] = useState([]);
  const [mode, setMode] = useState('conversion');
  const [activeCurrencies, setActiveCurrencies] = useState(INITIAL_DEFAULTS);
  const [modalVisible, setModalVisible] = useState(false);

  // This effect loads the conversion history from storage when the component mounts
  // It uses the getHistory function to fetch the history and sets it in the state
  useEffect(() => {
    const loadHistory = async () => {
      const history = await getHistory();
      setConversionHistory(history);
    };
    loadHistory();
  }, []);

  // This function is called when the user clicks the "Convert" button
  // It converts the entered amount from the default currency to all other active currencies
  const handleConvert = async () => {
    if (!amount || isNaN(amount)) return;

    const baseRate = CONVERSION_RATES[defaultCurrency];
    const amountNumber = parseFloat(amount);

    // If the amount is not a valid number, do nothing
    // If the amount is zero, do nothing
    const converted = activeCurrencies
      .filter((curr) => curr !== defaultCurrency)
      .map((curr) => {
        const rate = CONVERSION_RATES[curr];
        const value = (amountNumber * rate) / baseRate;
        return {
          id: uuidv4(),
          currency: curr,
          value: parseFloat(value.toFixed(2)),
        };
      });

    setConvertedList(converted);
    // Create a new history entry with the conversion details
    const newEntry = {
      id: uuidv4(),
      base: defaultCurrency,
      amount: amountNumber,
      conversions: converted,
      timestamp: new Date().toISOString(),
    };

    await addHistoryEntry(newEntry);
    setConversionHistory((prev) => [newEntry, ...prev]);
  };

  // This function is called when the user selects a history entry
  // It sets the amount, default currency, converted list, and switches to conversion mode
  const handleSelectHistory = (entry) => {
    setAmount(entry.amount.toString());
    setDefaultCurrency(entry.base);
    setConvertedList(entry.conversions);
    setMode('conversion');
  };

  // This function is called when the user clicks the "Clear History" button
  // It clears the conversion history from storage and updates the state
  const handleClearHistory = async () => {
    await clearHistoryStorage();
    setConversionHistory([]);
  };

  // This function is called when the user clicks the "Manage Currencies" button
  // It opens the currency manager modal to allow the user to select active currencies
  const openCurrencyManager = () => {
    setModalVisible(true);
  };

  // This function is called when the user opens the currency manager modal
  // It sets the modal visibility to true, allowing the user to manage their currencies
  const onModalApply = (selectedCurrencies) => {
    if (selectedCurrencies.length < MIN_CURRENCIES) {
      alert(`Please select at least ${MIN_CURRENCIES} currencies.`);
      return;
    }
    setActiveCurrencies(selectedCurrencies);
    if (!selectedCurrencies.includes(defaultCurrency)) {
      setDefaultCurrency(selectedCurrencies[0]);
    }
    setModalVisible(false);
  };
  // This function is called when the user applies changes in the modal
  // It updates the active currencies and ensures the default currency is still valid
  const onModalCancel = () => {
    setModalVisible(false);
  };

  // Ensure default currency is always in active currencies
  useEffect(() => {
    if (!activeCurrencies.includes(defaultCurrency)) {
      setDefaultCurrency(activeCurrencies[0]);
    }
  }, [activeCurrencies]); 
  // This is to prevent issues if the default currency is removed

  const handleDeleteHistoryItem = (idToDelete) => {
  const updatedHistory = conversionHistory.filter((entry) => entry.id !== idToDelete);
  setConversionHistory(updatedHistory);
};

  return (
    
      <KeyboardAvoidingView
        style={styles.keyboardWrapper}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {mode === 'conversion' ? (
            <>
              <Text style={styles.title}>Currency Converter</Text>

              <View style={styles.topButtonsContainer}>
                <TouchableOpacity style={styles.manageButton} onPress={openCurrencyManager}>
                  <Text style={styles.manageButtonText}>Manage Currencies</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Default Currency:</Text>
              <CurrencyPicker
                selectedCurrency={defaultCurrency}
                onSelectCurrency={setDefaultCurrency}
                currencies={activeCurrencies}
              />

              <Text style={styles.label}>Amount:</Text>
              <TextInput
                style={styles.input}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="Enter amount"
              />

              <TouchableOpacity style={styles.convertButton} onPress={handleConvert}>
                <Text style={styles.convertButtonText}>Convert</Text>
              </TouchableOpacity>

              {convertedList.length > 0 && <ConvertedList conversions={convertedList} />}
            </>
          ) : (
            <>
              <View style={styles.historyHeader}>
                <Text style={styles.subTitle}>Conversion History</Text>
                <TouchableOpacity style={styles.clearButton} onPress={handleClearHistory}>
                  <Text style={styles.clearButtonText}>Clear History</Text>
                </TouchableOpacity>
              </View>
              <ConversionHistory history={conversionHistory} onSelect={handleSelectHistory} 
              onDelete={handleDeleteHistoryItem}/>
            </>
          )}

          <View style={styles.modeSwitchContainer}>
            <TouchableOpacity
              style={[styles.modeButton, mode === 'conversion' && styles.modeButtonActive]}
              onPress={() => setMode('conversion')}
            >
              <Text style={[styles.modeButtonText, mode === 'conversion' && styles.modeButtonTextActive]}>Conversion</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modeButton, mode === 'history' && styles.modeButtonActive]}
              onPress={() => setMode('history')}
            >
              <Text style={[styles.modeButtonText, mode === 'history' && styles.modeButtonTextActive]}>History</Text>
            </TouchableOpacity>
          </View>

          <CurrencyManagerModal
            visible={modalVisible}
            activeCurrencies={activeCurrencies}
            onApply={onModalApply}
            onCancel={onModalCancel}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f2f4f6',
  },
  keyboardWrapper: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 120,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    marginTop: 10,
    fontWeight: '600',
    fontSize: 16,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    padding: 12,
    marginTop: 5,
    marginBottom: 15,
    borderRadius: 8,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    fontSize: 16,
  },
  topButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
  },
  manageButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  manageButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  convertButton: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 15,
  },
  convertButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    color: '#444',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  clearButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  modeSwitchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
    gap: 10,
  },
  modeButton: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
    backgroundColor: '#ddd',
    marginHorizontal: 8,
  },
  modeButtonActive: {
    backgroundColor: '#007bff',
  },
  modeButtonText: {
    fontWeight: '600',
    color: '#555',
    fontSize: 16,
  },
  modeButtonTextActive: {
    color: '#fff',
  },
});

export default HomeScreen;
// This is the main screen of the app, where users can convert currencies and view conversion history.
// It includes a currency picker, input for amount, and buttons to convert or view history. 