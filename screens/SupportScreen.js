import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  Linking,
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const SupportScreen = () => {
  const navigation = useNavigation();
  const [emailVisible, setEmailVisible] = useState(false);
  const [phoneVisible, setPhoneVisible] = useState(false);

  const toggleSection = (type) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (type === 'email') {
      setEmailVisible(!emailVisible);
    } else if (type === 'phone') {
      setPhoneVisible(!phoneVisible);
    }
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:support@gbuyers.com?subject=Support%20Request');
  };

  const handlePhonePress = () => {
    Linking.openURL('tel:+919876543210');
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={24} color="#000" />
      </TouchableOpacity>

      {/* Icon */}
      <View style={styles.iconContainer}>
        <MaterialIcons name="headset-mic" size={60} color="#FFD700" />
      </View>

      {/* Title & Subtitle */}
      <Text style={styles.title}>Need Help?</Text>
      <Text style={styles.subtitle}>Reach out to our support team</Text>

      {/* Email Support Toggle */}
      <TouchableOpacity style={styles.card} onPress={() => toggleSection('email')}>
        <Feather name="mail" size={20} color="#000" />
        <Text style={styles.optionText}>Email Support</Text>
      </TouchableOpacity>
      {emailVisible && (
        <View style={styles.detailBox}>
          <TouchableOpacity onPress={handleEmailPress}>
            <Text style={styles.detailText}>support@gbuyers.com</Text>
          </TouchableOpacity>
          <Text style={styles.detailSubText}>We'll reply within 24 hours.</Text>
          <Text style={styles.detailSubText}>
            For questions about your order, delivery status, or general feedback, contact us anytime via email.
          </Text>
        </View>
      )}

      {/* Phone Support Toggle */}
      <TouchableOpacity style={styles.card} onPress={() => toggleSection('phone')}>
        <Feather name="phone-call" size={20} color="#000" />
        <Text style={styles.optionText}>Call Us</Text>
      </TouchableOpacity>
      {phoneVisible && (
        <View style={styles.detailBox}>
          <TouchableOpacity onPress={handlePhonePress}>
            <Text style={styles.detailText}>+91 98765 43210</Text>
          </TouchableOpacity>
          <Text style={styles.detailSubText}>Available Mon–Sat, 9am–6pm</Text>
          <Text style={styles.detailSubText}>
            For urgent help with product issues, app-related problems, or transaction concerns, call us during business hours.
          </Text>
        </View>
      )}

      {/* Footer Thanks */}
      <View style={styles.footerNote}>
        <Text style={styles.thankText}>Thanks for using G Buyers!</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  backButton: {
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 10,
    padding: 8,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
  },
  iconContainer: { alignItems: 'center', marginBottom: 10 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
    color: '#222',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF0F5',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  optionText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#000',
  },
  detailBox: {
    backgroundColor: '#f9f9f9',
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderRadius: 10,
    marginLeft: 8,
  },
  detailText: {
    fontSize: 15,
    color: '#007bff',
    fontWeight: '500',
  },
  detailSubText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    lineHeight: 18,
  },
  footerNote: {
    marginTop: 30,
    alignItems: 'center',
  },
  thankText: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
  },
});

export default SupportScreen;
