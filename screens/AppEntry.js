import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { getUserId } from '../Utils/storage';

const AppEntry = ({ navigation }) => {
  useEffect(() => {
    const checkLoginStatus = async () => {
      const userId = await getUserId();
      if (userId) {
        navigation.replace('MainApp', { userId });
      } else {
        navigation.replace('Login');
      }
    };

    checkLoginStatus();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#f4c400" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppEntry;
