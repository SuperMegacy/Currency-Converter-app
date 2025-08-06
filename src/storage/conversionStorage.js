// storage/conversionStorage.js

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'conversionHistory';

/**
 * Fetch the entire history array from AsyncStorage.
 * Returns [] if none found or on any error.
 */
export async function getHistory() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Error reading conversion history:', err);
    return [];
  }
}

/**
 * Overwrite the saved history in AsyncStorage.
 */
export async function saveHistory(historyArray) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(historyArray));
  } catch (err) {
    console.error('Error saving conversion history:', err);
  }
}

/**
 * Push a new entry to the front of history, then re-save.
 * Returns nothing.
 */
export async function addHistoryEntry(entry) {
  const existing = await getHistory();
  existing.unshift(entry);
  await saveHistory(existing);
}

/**
 * Remove an entry by its `id` and return the updated array.
 */
export async function deleteHistoryEntry(id) {
  const existing = await getHistory();
  const filtered = existing.filter((e) => e.id !== id);
  await saveHistory(filtered);
  return filtered;
}

/**
 * Clear all history from AsyncStorage.
 */
export async function clearHistory() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Error clearing conversion history:', err);
  }
}
