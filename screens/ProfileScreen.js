import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SheetStyle,
  ScrollView,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { getUserId, removeUserId } from '../Utils/storage'; // Added removeUserId for actual logout handling

const API_URL = 'https://goldbackend-auyv.onrender.com/users/all';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [userId, setUserId] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const uid = await getUserId();
      
      if (!uid) {
        Alert.alert('Error', 'User ID not found. Please login again.');
        navigation.replace('Login');
        return;
      }

      setUserId(uid);

      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const allUsers = await response.json();

      // Clean check: force both items to strings and strip any potential whitespace
      const matchedUser = allUsers.find(
        (user) => String(user.id).trim() === String(uid).trim()
      );

      if (matchedUser) {
        setUserData(matchedUser);
      } else {
        Alert.alert('Error', 'Unable to load user data. User matching failed.');
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      Alert.alert('Error', 'Failed to fetch profile data from server.');
    } finally {
      setLoading(false);
    }
  };

  // useFocusEffect ensures profile refreshes if you return from the Edit Profile screen
  useFocusEffect(
    useCallback(() => {
      fetchProfileData();
    }, [])
  );

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await removeUserId(); // Clear token out of storage on logout
          navigation.replace('Login');
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#20B2AA" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header Row with Back Button */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#004d4d" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.name}>
          {userData?.full_name || userData?.fullName || userData?.name || 'No Name'}
        </Text>
        <Text style={styles.email}>{userData?.email || 'No Email'}</Text>
        {userData?.phone && <Text style={styles.phone}>{userData.phone}</Text>}

        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('editprofile', { userId })}
        >
          <Feather name="edit" size={16} color="#fff" />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.supportCard}>
        <Text style={styles.supportHeader}>Help & Support</Text>

        <TouchableOpacity
          style={styles.supportItem}
          onPress={() => navigation.navigate('faq')}
        >
          <Feather name="help-circle" size={20} color="#20B2AA" />
          <Text style={styles.supportText}>FAQs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.supportItem}
          onPress={() => navigation.navigate('support')}
        >
          <Feather name="message-circle" size={20} color="#20B2AA" />
          <Text style={styles.supportText}>Support</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.supportItem}
          onPress={() => navigation.navigate('Orders')}
        >
          <Feather name="shopping-bag" size={20} color="#20B2AA" />
          <Text style={styles.supportText}>My Orders</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Feather name="log-out" size={18} color="#20B2AA" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.footerNote}>
        <Text style={styles.footerText}>Version 1.0.0</Text>
        <Text style={styles.footerText}>© 2026 G Buyers. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    color: '#555',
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
    color: '#004d4d',
  },
  profileCard: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 5,
    color: '#004d4d',
  },
  email: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  phone: {
    fontSize: 13,
    color: '#777',
    marginBottom: 10,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: '#20B2AA', 
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  editButtonText: {
    marginLeft: 8,
    fontWeight: '600',
    color: '#fff',
  },
  supportCard: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  supportHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#004d4d',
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
    borderColor: '#20B2AA',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  logoutText: {
    marginLeft: 8,
    color: '#20B2AA',
    fontWeight: '600',
    fontSize: 16,
  },
  footerNote: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});