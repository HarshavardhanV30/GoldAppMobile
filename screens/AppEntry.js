import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { getUserId } from '../Utils/Store';

const AppEntry = ({ navigation }) => {
  const [checkingLogin, setCheckingLogin] = useState(true);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        // Using your getUserId helper which internally uses AsyncStorage
        const userId = await getUserId();
        if (userId) {
          navigation.replace('MainApp', { userId });
        } else {
          navigation.replace('Login');
        }
      } catch (error) {
        console.error('Error checking login status:', error);
        navigation.replace('Login');
      } finally {
        setCheckingLogin(false);
      }
    };

    checkLoginStatus();
  }, [navigation]);

  if (checkingLogin) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#f4c400" />
      </View>
    );
  }

  // navigation.replace triggers navigation, so render nothing here
  return null;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppEntry;
