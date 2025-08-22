import AsyncStorage from '@react-native-async-storage/async-storage';

// Store user ID
export const storeUserId = async (userId) => {
  try {
    await AsyncStorage.setItem('userId', String(userId));
  } catch (e) {
    console.error('Failed to store userId', e);
  }
};

// Get user ID
export const getUserId = async () => {
  try {
    const userId = await AsyncStorage.getItem('userId');
    return userId || null;
  } catch (e) {
    console.error('Failed to get userId', e);
    return null;
  }
};

// Remove user ID (logout)
export const removeUserId = async () => {
  try {
    await AsyncStorage.removeItem('userId');
  } catch (e) {
    console.error('Failed to remove userId', e);
  }
};
