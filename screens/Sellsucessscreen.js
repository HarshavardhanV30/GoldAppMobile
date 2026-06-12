import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const SellSuccessScreen = () => {
  const navigation = useNavigation();

  const handleBackHome = () => {
    navigation.navigate('MainApp');
  };

  return (
    <View style={styles.container}>
      {/* Header Icon */}
      <View style={styles.headerIcon}>
        <Ionicons name="checkmark-circle" size={80} color="#28C76F" />
      </View>

      {/* Title */}
      <Text style={styles.title}>Submission Successful!</Text>

      {/* Info Card */}
      <View style={styles.card}>
        <Text style={styles.textBlock1}>
          📝 Thank you for submitting your gold selling request with <Text style={styles.companyName}>GBuyers</Text>.
        </Text>

        <View style={styles.divider} />

        <View style={styles.row}>
          <MaterialIcons name="call" size={20} color="#888" />
          <Text style={styles.textBlock2}>
            Our team will call you shortly at <Text style={styles.highlight}>8186009630</Text> to verify your request and schedule pickup.
          </Text>
        </View>

        <Text style={styles.footerNote}>
          🙏 Thanks for choosing <Text style={styles.companyName}>GBuyers</Text>. You will get a call from our team within 3 days.
        </Text>
      </View>

      {/* Back to Home Button */}
      <TouchableOpacity onPress={handleBackHome} style={styles.buttonWrapper}>
        <LinearGradient
          colors={['#FFD700', '#FFA500']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.primaryButton}
        >
          <Text style={styles.buttonText}>Back to Home</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default SellSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'center',
  },
  headerIcon: {
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#1E1E1E',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  companyName: {
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  highlight: {
    color: '#D4AF37',
    fontWeight: '600',
  },
  card: {
    width: '100%',
    backgroundColor: '#F9F9F9',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 30,
  },
  textBlock1: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
    lineHeight: 22,
  },
  divider: {
    borderBottomWidth: 1,
    borderStyle: 'dotted',
    borderColor: '#ccc',
    marginVertical: 12,
  },
  textBlock2: {
    fontSize: 15,
    color: '#444',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 8,
  },
  footerNote: {
    fontSize: 15,
    color: '#333',
    marginTop: 16,
    lineHeight: 20,
  },
  buttonWrapper: {
    width: '100%',
    marginBottom: 12,
  },
  primaryButton: {
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#1E1E1E',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
