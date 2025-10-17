import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const LoanRequestSuccessScreen = () => {
  const navigation = useNavigation();
  const [showImage, setShowImage] = useState(false);

  // ✅ Show image after 1 second
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowImage(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* ✅ Header Checkmark */}
      <FontAwesome5 name="check-circle" size={80} color="#28C76F" style={styles.icon} />

      <Text style={styles.title}>Loan Request Submitted!</Text>

      {/* 🧩 Info Card */}
      <View style={styles.card}>
        <Text style={styles.cardText}>
          📝 Thank you for requesting a doorstep bank loan with{' '}
          <Text style={{ fontWeight: 'bold' }}>GBuyers</Text>.
        </Text>

        <View style={styles.divider} />

        <View style={styles.row}>
          <MaterialIcons name="call" size={20} color="#555" />
          <Text style={styles.infoText}>
            Our executive will reach out to you within 3 days to verify your request and collect documents at your doorstep.
          </Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="document-text-outline" size={20} color="#555" />
          <Text style={styles.infoText}>
            For any queries, please contact us at:{"\n"}
            <Text style={{ fontWeight: 'bold' }}>Phone: +91 96421 73329</Text>{"\n"}
            Please keep your ID proof and income documents ready for faster processing.
          </Text>
        </View>
      </View>

      {/* 🖼️ Handshake Illustration (appears after 1 sec) */}
      {showImage && (
        <Image
          source={require('../assets/handshake.jpg')}
          style={styles.illustration}
          resizeMode="contain"
        />
      )}

      {/* 📌 Footer Note */}
      <Text style={styles.footerNote}>
        Thanks for choosing <Text style={{ fontWeight: 'bold' }}>GBuyers</Text>. We are committed to making loan access faster and easier for you.
      </Text>

      {/* CTA Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('MainApp')}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoanRequestSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
    textAlign: 'center',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#F9F9F9',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  cardText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CCC',
    marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 10,
  },
  infoText: {
    fontSize: 15,
    color: '#555',
    flex: 1,
  },
  illustration: {
    width: 140,
    height: 120,
    marginVertical: 20,
  },
  footerNote: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: '#FFD700',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  buttonText: {
    color: '#1E1E1E',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
