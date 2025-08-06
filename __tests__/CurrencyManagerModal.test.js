import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CurrencyManagerModal from '../src/components/CurrencyManagerModal';
import { Alert } from 'react-native';

// Mock Alert.alert so it doesn't actually pop up during tests
jest.spyOn(Alert, 'alert').mockImplementation(() => {});
// Mock the ALL_CURRENCIES constant
describe('CurrencyManagerModal', () => {
  const mockOnApply = jest.fn();
  const mockOnCancel = jest.fn();

  // Mock ALL_CURRENCIES constant
  
  const defaultProps = {
    visible: true,
    activeCurrencies: ['USD', 'EUR', 'GBP', 'JPY', 'ZAR'],
    onApply: mockOnApply,
    onCancel: mockOnCancel,
  };
// Mock ALL_CURRENCIES constant
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Check if the modal renders with the correct title and buttons
  // This test checks if the modal renders correctly with the title and buttons.

  it('renders modal with title and buttons', () => {
    const { getByText } = render(<CurrencyManagerModal {...defaultProps} />);

    expect(getByText('Manage Currencies')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
    expect(getByText('Apply')).toBeTruthy();
  });

  // Check if all currencies are displayed
  it('toggles currency selection', () => {
    const { getByText } = render(<CurrencyManagerModal {...defaultProps} />);
    const currencyItem = getByText('USD');

    // Initially selected, tap to deselect
    fireEvent.press(currencyItem);
    // Alert should be called because minimum currencies reached
    expect(Alert.alert).toHaveBeenCalledTimes(1);

    // Tap another currency to select it (simulate adding a currency)
    const anotherCurrency = getByText('CAD'); // assuming CAD is in ALL_CURRENCIES
    fireEvent.press(anotherCurrency);

    // No alert on selection
    expect(Alert.alert).toHaveBeenCalledTimes(1);
  });

  // Check if Cancel and Apply buttons work as expected
  it('calls onCancel when Cancel button pressed', () => {
    const { getByText } = render(<CurrencyManagerModal {...defaultProps} />);
    fireEvent.press(getByText('Cancel'));
    expect(mockOnCancel).toHaveBeenCalled();
  });


  // This test checks if the Apply button works correctly
  // when there are enough selected currencies
  it('calls onApply when Apply pressed with enough selected currencies', () => {
    const { getByText } = render(<CurrencyManagerModal {...defaultProps} />);
    fireEvent.press(getByText('Apply'));
    expect(mockOnApply).toHaveBeenCalledWith(defaultProps.activeCurrencies);
  });

  /*it('shows alert when Apply pressed with too few selected currencies', () => {
    // Provide fewer than MIN_CURRENCIES selected currencies
    const props = {
      ...defaultProps,
      activeCurrencies: ['USD', 'EUR'], // less than 5
    };
    const { getByText } = render(<CurrencyManagerModal {...props} />);
    fireEvent.press(getByText('Apply'));
    expect(Alert.alert).toHaveBeenCalledWith(
      'Too Few Currencies',
      'Please select at least 5 currencies.'
    );
    expect(mockOnApply).not.toHaveBeenCalled();
  });*/
});
// This test suite covers the CurrencyManagerModal component, ensuring it behaves correctly when managing currency selections.
// It checks rendering, toggling selections, applying changes, and handling minimum selection requirements. 