import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Image, ScrollView,
  Alert, StyleSheet, ActivityIndicator, KeyboardAvoidingView,
  Keyboard, TouchableWithoutFeedback, Platform
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import DropDownPicker from 'react-native-dropdown-picker';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const BASE_URL = 'https://rendergoldapp-1.onrender.com';

export default function SellGoldScreen() {
  const navigation = useNavigation();

  const [images, setImages] = useState([]);
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [productName, setProductName] = useState('');
  const [weight, setWeight] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  // Categories
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [category, setCategory] = useState(null);
  const [categoryItems] = useState([
    { label: 'Necklace', value: 'Necklace' },
    { label: 'Ring', value: 'Ring' },
    { label: 'Bracelet', value: 'Bracelet' },
    { label: 'Chain', value: 'Chain' },
    { label: 'Earrings', value: 'Earrings' },
    { label: 'Pendant', value: 'Pendant' },
    { label: 'Bangles', value: 'Bangles' },
    { label: 'Anklet', value: 'Anklet' },
    { label: 'Coin', value: 'Coin' },
    { label: 'Bar', value: 'Bar' },
    { label: 'Nose Pin', value: 'Nose Pin' },
    { label: 'Mangalsutra', value: 'Mangalsutra' },
    { label: 'Kada', value: 'Kada' },
    { label: 'Cufflinks', value: 'Cufflinks' },
    { label: 'Brooch', value: 'Brooch' },
    { label: 'Tiara', value: 'Tiara' },
    { label: 'Armlet', value: 'Armlet' },
    { label: 'Toe Ring', value: 'Toe Ring' },
    { label: 'Medallion', value: 'Medallion' },
    { label: 'Choker', value: 'Choker' },
    { label: 'Charm', value: 'Charm' },
    { label: 'Others', value: 'Others' },
  ]);

  // Purity
  const [purityOpen, setPurityOpen] = useState(false);
  const [purity, setPurity] = useState(null);
  const [purityItems] = useState([
    { label: '18K', value: '18k' },
    { label: '22K', value: '22k' },
    { label: '24K', value: '24k' },
  ]);

  // Condition
  const [conditionOpen, setConditionOpen] = useState(false);
  const [condition, setCondition] = useState(null);
  const [conditionItems] = useState([
    { label: 'New', value: 'new' },
    { label: 'Used', value: 'used' },
    { label: 'Old', value: 'old' },
  ]);

  // Selling Type
  const [sellingTypeOpen, setSellingTypeOpen] = useState(false);
  const [sellingType, setSellingType] = useState(null);
  const [sellingTypeItems] = useState([
    { label: 'Gold Loan Selling (Bank Loan)', value: 'bank_loan' },
    { label: 'Private Gold Selling (Person-to-Person Selling)', value: 'private_loan' },
  ]);

  const pickImage = async () => {
    if (images.length >= 5) {
      Alert.alert('Limit Reached', 'You can only upload up to 5 images.');
      return;
    }
    const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!granted) {
      Alert.alert('Permission Denied', 'Please allow access to your photos.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.6,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });
    if (!result.canceled && result.assets?.[0]?.uri) {
      setImages((prev) => [...prev, result.assets[0].uri]);
    }
  };

  const takePhoto = async () => {
    if (images.length >= 5) {
      Alert.alert('Limit Reached', 'You can only upload up to 5 images.');
      return;
    }
    const { granted } = await ImagePicker.requestCameraPermissionsAsync();
    if (!granted) {
      Alert.alert('Permission Denied', 'Please allow camera access.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.6,
    });
    if (!result.canceled && result.assets?.[0]?.uri) {
      setImages((prev) => [...prev, result.assets[0].uri]);
    }
  };

  const removeImage = (i) => setImages((prev) => prev.filter((_, idx) => idx !== i));

  const handleSubmit = async () => {
    if (!fullName || !mobileNumber || !productName || !category || !weight || !purity || !condition || !price || !description || !sellingType) {
      Alert.alert('Error', 'Please fill all required fields.');
      return;
    }
    if (images.length === 0) {
      Alert.alert('Error', 'Please upload at least one image.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: productName,
        category,
        weight: parseFloat(weight).toFixed(2),
        purity,
        condition,
        price: parseFloat(price).toFixed(2),
        description,
        images: images.length > 0 ? images : [
          'https://res.cloudinary.com/dtsdj9mll/image/upload/v1754050023/seller/1754050022727-fav.png.png'
        ],
        full_name: fullName,
        mobilenumber: mobileNumber,
        typeofselling: sellingType
      };

      const response = await fetch(`${BASE_URL}/seller/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data?.message?.includes('Seller gold product added successfully')) {
        Alert.alert('Success', `Your gold item has been submitted successfully!\n\nItem ID: ${data.data.id}`, [
          {
            text: "OK",
            onPress: () => {
              resetForm();
              navigation.navigate('sellsucess');
            }
          }
        ]);
      } else {
        Alert.alert('Error', data.message || 'Failed to submit. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setImages([]);
    setFullName('');
    setMobileNumber('');
    setProductName('');
    setWeight('');
    setPrice('');
    setDescription('');
    setCategory(null);
    setPurity(null);
    setCondition(null);
    setSellingType(null);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={26} color="#444" />
            </TouchableOpacity>
            <Text style={styles.title}>Sell Gold</Text>
          </View>

          <Text style={styles.subtext}>Upload up to 5 images (at least 1 required)</Text>

          <View style={styles.imageRow}>
            {images.map((uri, i) => (
              <View key={i} style={styles.imageWrapper}>
                <Image source={{ uri }} style={styles.image} />
                <TouchableOpacity style={styles.removeIcon} onPress={() => removeImage(i)}>
                  <Ionicons name="close-circle" size={22} color="#f00" />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
              <Text style={styles.uploadText}>Upload Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadButton} onPress={takePhoto}>
              <Text style={styles.uploadText}>Take Photo</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Your Name"
            placeholderTextColor="black"
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
          />

          <TextInput
            placeholder="Mobile Number"
            placeholderTextColor="black"
            style={styles.input}
            keyboardType="phone-pad"
            value={mobileNumber}
            onChangeText={setMobileNumber}
          />

          <TextInput
            placeholder="Product Name (e.g. Gold Chain)"
            placeholderTextColor="black"
            style={styles.input}
            value={productName}
            onChangeText={setProductName}
          />

          <DropDownPicker
            open={categoryOpen}
            value={category}
            items={categoryItems}
            setOpen={setCategoryOpen}
            setValue={setCategory}
            placeholder="Select Category"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
            listMode="SCROLLVIEW"
            zIndex={4000}
            zIndexInverse={1000}
          />

          <TextInput
            placeholder="Weight (g)"
            placeholderTextColor="black"
            style={styles.input}
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
          />

          <DropDownPicker
            open={purityOpen}
            value={purity}
            items={purityItems}
            setOpen={setPurityOpen}
            setValue={setPurity}
            placeholder="Select Purity"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
            listMode="SCROLLVIEW"
            zIndex={3000}
            zIndexInverse={2000}
          />

          <DropDownPicker
            open={conditionOpen}
            value={condition}
            items={conditionItems}
            setOpen={setConditionOpen}
            setValue={setCondition}
            placeholder="Select Condition"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
            listMode="SCROLLVIEW"
            zIndex={2000}
            zIndexInverse={3000}
          />

          <DropDownPicker
            open={sellingTypeOpen}
            value={sellingType}
            items={sellingTypeItems}
            setOpen={setSellingTypeOpen}
            setValue={setSellingType}
            placeholder="Select Type of Selling"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
            listMode="SCROLLVIEW"
            zIndex={1000}
            zIndexInverse={4000}
          />

          <TextInput
            placeholder="Enter Price ₹"
            placeholderTextColor="black"
            style={styles.input}
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          <TextInput
            placeholder="Describe your item in detail..."
            placeholderTextColor="black"
            style={[styles.input, { height: 90, textAlignVertical: 'top' }]}
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.6 }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text style={styles.buttonText}>Submit Sell Request</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, paddingTop: 40, backgroundColor: '#FAFAFA' },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#222', marginLeft: 10 },
  subtext: { color: '#000', fontSize: 14, marginBottom: 12 },
  imageRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  imageWrapper: { position: 'relative', marginRight: 10, marginBottom: 10 },
  image: { width: 80, height: 80, borderRadius: 10, borderWidth: 1, borderColor: 'turquoise' },
  removeIcon: { position: 'absolute', top: -6, right: -6, backgroundColor: '#fff', borderRadius: 12 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  uploadButton: {
    backgroundColor: 'turquoise',
    padding: 12,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
    elevation: 2,
  },
  uploadText: { fontWeight: '600', color: '#000' },
  input: {
    borderWidth: 1,
    borderColor: 'turquoise',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: 'white',
    color: '#000',
    fontSize: 16,
  },
  dropdown: {
    marginBottom: 15,
    borderColor: 'turquoise',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  dropdownContainer: {
    borderColor: 'turquoise',
    borderRadius: 8,
  },
  button: {
    backgroundColor: 'turquoise',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 24,
    elevation: 3,
  },
  buttonText: { fontSize: 16, fontWeight: '600', color: '#000' },
});
