import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const AuthLanding = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Welcome to GoldApp</Text>
      <View style={styles.buttonContainer}>
        <Button title="Login" onPress={() => navigation.navigate('Login')} />
        <Button title="Sign Up" onPress={() => navigation.navigate('Signup')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { fontSize: 30, marginBottom: 20 },
  buttonContainer: { width: '60%', gap: 10 },
});

export default AuthLanding;
