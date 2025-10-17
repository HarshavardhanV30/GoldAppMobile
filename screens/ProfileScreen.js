import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { getUserId } from '../Utils/storage';

const API_URL = 'https://rendergoldapp-1.onrender.com/users/all';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [userId, setUserId] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const uid = await getUserId();
        if (!uid) {
          Alert.alert('Error', 'User ID not found. Please login again.');
          navigation.replace('Login');
          return;
        }

        setUserId(uid);

        const response = await fetch(API_URL);
        const allUsers = await response.json();

        const matchedUser = allUsers.find((user) => String(user.id) === String(uid));

        if (matchedUser) {
          setUserData(matchedUser);
        } else {
          Alert.alert('Error', 'User not found');
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        Alert.alert('Error', 'Failed to fetch profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: () => navigation.replace('Login'),
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFD700" />
        <Text>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header Row with Back Button */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.name}>
          {userData?.full_name || userData?.fullName || userData?.name || 'No Name'}
        </Text>
        <Text style={styles.email}>{userData?.email || 'No Email'}</Text>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('editprofile', { userId })}
        >
          <Feather name="edit" size={16} color="#000" />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.supportCard}>
        <Text style={styles.supportHeader}>Help & Support</Text>

        <TouchableOpacity
          style={styles.supportItem}
          onPress={() => navigation.navigate('faq')}
        >
          <Feather name="help-circle" size={20} color="#000" />
          <Text style={styles.supportText}>FAQs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.supportItem}
          onPress={() => navigation.navigate('support')}
        >
          <Feather name="message-circle" size={20} color="#000" />
          <Text style={styles.supportText}>Support</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.supportItem}
          onPress={() => navigation.navigate('Orders')}
        >
          <Feather name="shopping-bag" size={20} color="#000" />
          <Text style={styles.supportText}>My Orders</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Feather name="log-out" size={18} color="red" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.footerNote}>
        <Text style={styles.footerText}>Version 1.0.0</Text>
        <Text style={styles.footerText}>© 2025 G Buyers. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 80,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 10,
    color: '#000',
  },
  profileCard: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 3,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  email: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: '#FFD700',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  editButtonText: {
    marginLeft: 8,
    fontWeight: '600',
    color: '#000',
  },
  supportCard: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 3,
  },
  supportHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  supportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  supportText: {
    marginLeft: 12,
    fontSize: 15,
    color: '#000',
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'red',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  logoutText: {
    marginLeft: 8,
    color: 'red',
    fontWeight: '600',
    fontSize: 16,
  },
  footerNote: {
    alignItems: 'center',
    marginBottom: 30,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
