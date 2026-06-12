import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { Feather, MaterialIcons, Entypo } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { userId } = route.params;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUserData(userId);
  }, [userId]);

  const fetchUserData = async (id) => {
    try {
      setLoading(true);
      const response = await fetch('https://goldbackend-auyv.onrender.com/users/all');
      const users = await response.json();
      const currentUser = users.find((u) => String(u.id) === String(id));

      if (currentUser) {
        setFullName(currentUser.full_name || '');
        setEmail(currentUser.email || '');
        setPhone(currentUser.phone || '');
        setPassword(currentUser.password || '');
      } else {
        Alert.alert('Error', 'User not found.');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      Alert.alert('Error', 'Unable to load user data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveChanges = async () => {
    if (!fullName || !email || !phone || !password) {
      Alert.alert('Validation', 'All fields are required.');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`https://goldbackend-auyv.onrender.com/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Profile updated!');
        navigation.replace('MainApp', { userId });
      } else {
        Alert.alert('Update Failed', data.message || 'Please try again.');
      }
    } catch (err) {
      console.error('Save error:', err);
      Alert.alert('Error', 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity
          style={styles.backArrow}
          onPress={() => navigation.replace('MainApp', { userId })}
        >
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.header}>Edit Profile</Text>

        {/* Full Name */}
        <Text style={styles.label}>Full Name</Text>
        <View style={styles.inputBox}>
          <Feather name="user" size={18} color="#FFD700" style={styles.icon} />
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#777"
          />
        </View>

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <View style={styles.inputBox}>
          <MaterialIcons name="email" size={18} color="#FFD700" style={styles.icon} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            placeholder="Enter your email"
            autoCapitalize="none"
            placeholderTextColor="#777"
          />
        </View>

        {/* Phone */}
        <Text style={styles.label}>Phone</Text>
        <View style={styles.inputBox}>
          <Feather name="phone" size={18} color="#FFD700" style={styles.icon} />
          <TextInput
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
            keyboardType="phone-pad"
            placeholder="Enter your phone number"
            placeholderTextColor="#777"
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={[styles.inputBox, styles.passwordBox]}>
          <Feather name="lock" size={18} color="#FFD700" style={styles.icon} />
          <TextInput
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry={!showPassword}
            placeholder="Enter your password"
            placeholderTextColor="#777"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
            activeOpacity={0.7}
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
          >
            <Entypo
              name={showPassword ? 'eye' : 'eye-with-line'}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.saveButton, loading && { opacity: 0.8 }]}
          onPress={handleSaveChanges}
          disabled={loading}
        >
          <Text style={styles.saveText}>{loading ? 'Saving...' : 'Save Changes'}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Loading Modal */}
      <Modal transparent={true} animationType="fade" visible={loading}>
        <View style={styles.modalOverlay}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#008080" />
            <Text style={styles.loadingText}>Saving...</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    padding: 20,
    alignItems: 'center',
  },
  backArrow: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    marginTop: 10,
    fontWeight: '500',
    alignSelf: 'flex-start',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 12,
    borderRadius: 10,
    height: 50,
    borderWidth: 1,
    borderColor: '#eee',
    width: '100%',
    marginBottom: 8,
  },
  passwordBox: {
    paddingRight: 8,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#000',
    paddingVertical: 0,
  },
  eyeButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#008080', // teal color for Save Changes button
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 30,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  saveText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#000',
  },
});
