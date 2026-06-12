import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert,
  KeyboardAvoidingView, Platform,
  Keyboard, TouchableWithoutFeedback
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { getUserId } from '../Utils/storage';
import { Picker } from '@react-native-picker/picker';
import * as Location from 'expo-location';

const indianStates = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand",
  "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands",
  "Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi",
  "Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"
];

const AddDeliveryAddress = ({ navigation, route }) => {
  const scrollRef = useRef(null);

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [pincode, setPincode] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [landmark, setLandmark] = useState('');
  const [addressType, setAddressType] = useState('Home');
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);

  const cartItems = route?.params?.cartItems || [];

  useEffect(() => {
    (async () => {
      try {
        const uid = await getUserId();
        if (!uid) {
          Alert.alert("Error", "User not found. Please login again.");
          navigation.goBack();
        } else setUserId(parseInt(uid));
      } catch {
        Alert.alert('Error', 'Failed to fetch user.');
      }
    })();
  }, []);

  const handleAutoFillLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Allow location access to auto-fill address');
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      const [geo] = await Location.reverseGeocodeAsync(loc.coords);
      if (geo) {
        setCity(geo.city || '');
        setState(geo.region || '');
        setPincode(geo.postalCode || '');
      }
    } catch {
      Alert.alert('Error', 'Unable to fetch location.');
    }
  };

  const handleSave = async () => {
    if (!userId || !fullName || !phoneNumber || !pincode || !addressLine1 || !addressLine2 || !city || !state) {
      Alert.alert('Validation Error', 'Please complete all required fields.');
      return;
    }
    if (!/^\d{10}$/.test(phoneNumber)) {
      Alert.alert('Validation Error', 'Phone number must be 10 digits.');
      return;
    }

    const payload = {
      userId,
      name: fullName.trim(),
      mobile: phoneNumber.trim(),
      pincode: pincode.trim(),
      flat: addressLine1.trim(),
      street: addressLine2.trim(),
      city: city.trim(),
      state: state.trim(),
      landmark: landmark.trim(),
      addressType,
    };

    try {
      setLoading(true);
      const res = await fetch('https://goldbackend-auyv.onrender.com/users/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok) {
        Alert.alert('Success', data.message || 'Address saved!');
        navigation.navigate('SelectedAddress', { cartItems, refreshKey: Date.now() });
      } else Alert.alert('Error', data.message || 'Failed to save the address');
    } catch {
      Alert.alert('Network Error', 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderTypeButton = (type) => (
    <TouchableOpacity
      key={type}
      style={[styles.typeBtn, addressType === type && styles.typeBtnActive]}
      onPress={() => setAddressType(type)}
    >
      <Text style={[styles.typeBtnText, addressType === type && styles.typeBtnTextActive]}>
        {type}
      </Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.wrapper}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Delivery Address</Text>
            <View style={{ width: 24 }} />
          </View>

          <ScrollView
            ref={scrollRef}
            style={styles.container}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
          >

            {[
              { icon: <Ionicons name="person-outline" />, value: fullName, setter: setFullName, placeholder: 'Full Name' },
              { icon: <Ionicons name="call-outline" />, value: phoneNumber, setter: setPhoneNumber, placeholder: 'Mobile Number', keyboardType: 'phone-pad', maxLength: 10 },
              { icon: <Ionicons name="location-outline" />, value: pincode, setter: setPincode, placeholder: 'Pincode', keyboardType: 'numeric', maxLength: 6, autofill: handleAutoFillLocation }
            ].map((field, idx) => (
              <View key={idx} style={styles.inputBox}>
                {field.icon}
                <TextInput
                  style={styles.input}
                  placeholder={field.placeholder}
                  value={field.value}
                  onChangeText={field.setter}
                  keyboardType={field.keyboardType}
                  maxLength={field.maxLength}
                />
                {field.autofill && (
                  <TouchableOpacity onPress={field.autofill}>
                    <Text style={styles.auto}>Auto</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}

            <View style={styles.inputBox}>
              <MaterialIcons name="home" size={20} color="gray" />
              <TextInput
                style={styles.input}
                placeholder="Flat/House No, Building"
                value={addressLine1}
                onChangeText={setAddressLine1}
              />
            </View>

            <View style={styles.inputBox}>
              <Ionicons name="navigate-outline" size={20} color="gray" />
              <TextInput
                style={styles.input}
                placeholder="Street, Locality"
                value={addressLine2}
                onChangeText={setAddressLine2}
              />
            </View>

            <View style={styles.row}>
              <View style={styles.inputSmall}>
                <FontAwesome name="building-o" size={20} color="gray" />
                <TextInput
                  style={styles.input}
                  placeholder="City"
                  value={city}
                  onChangeText={setCity}
                />
              </View>

              <View style={styles.inputSmall}>
                <FontAwesome name="map" size={20} color="gray" />
                <Picker
                  selectedValue={state}
                  style={styles.picker}
                  onValueChange={val => setState(val)}
                >
                  <Picker.Item label="Select State" value="" />
                  {indianStates.map(s => (
                    <Picker.Item key={s} label={s} value={s} />
                  ))}
                </Picker>
              </View>
            </View>

            <View style={styles.inputBox}>
              <Ionicons name="map-outline" size={20} color="gray" />
              <TextInput
                style={styles.input}
                placeholder="Landmark (Optional)"
                value={landmark}
                onChangeText={setLandmark}
              />
            </View>

            <Text style={styles.label}>Address Type</Text>
            <View style={styles.typeContainer}>
              {['Home', 'Work', 'Other'].map(renderTypeButton)}
            </View>

            <TouchableOpacity
              style={[styles.saveBtn, loading && { opacity: 0.7 }]}
              onPress={handleSave}
              disabled={loading}
            >
              <Text style={styles.saveBtnText}>
                {loading ? 'Saving...' : 'Save & Continue'}
              </Text>
            </TouchableOpacity>

          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#fff' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  container: { padding: 16 },
  inputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 8, marginVertical: 6 },
  input: { flex: 1, marginLeft: 10, fontSize: 16, color: '#333' },
  auto: { color: '#0066CC', fontWeight: 'bold', marginLeft: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 },
  inputSmall: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 8, marginRight: 8 },
  picker: { flex: 1, marginLeft: 10 },
  label: { marginTop: 20, fontSize: 16, fontWeight: '600', color: '#555' },
  typeContainer: { flexDirection: 'row', marginTop: 10, marginBottom: 20 },
  typeBtn: { borderWidth: 1, borderColor: '#999', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginRight: 10 },
  typeBtnActive: { backgroundColor: '#333', borderColor: '#333' },
  typeBtnText: { color: '#333', fontSize: 14 },
  typeBtnTextActive: { color: '#fff' },
  saveBtn: { backgroundColor: '#008080', paddingVertical: 16, borderRadius: 10, alignItems: 'center', marginBottom: 30 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default AddDeliveryAddress;
