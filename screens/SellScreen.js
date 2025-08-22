import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Image, ScrollView,
  Alert, StyleSheet, Platform, ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import DropDownPicker from 'react-native-dropdown-picker';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function SellGoldScreen() {
  const navigation = useNavigation();

  const [images, setImages] = useState([]);
  const [productName, setProductName] = useState('');
  const [weight, setWeight] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const [categoryOpen, setCategoryOpen] = useState(false);
  const [category, setCategory] = useState(null);
  const [categoryItems] = useState([
    { label: 'Necklace', value: 'Necklace' },
    { label: 'Ring', value: 'Ring' },
    { label: 'Bracelet', value: 'Bracelet' },
    { label: 'Chain', value: 'Chain' },
    { label: 'Earrings', value: 'Earrings' },
  ]);

  const [purityOpen, setPurityOpen] = useState(false);
  const [purity, setPurity] = useState(null);
  const [purityItems] = useState([
    { label: '24K', value: '24k' },
    { label: '22K', value: '22k' },
    { label: '18K', value: '18k' },
  ]);

  const [conditionOpen, setConditionOpen] = useState(false);
  const [condition, setCondition] = useState(null);
  const [conditionItems] = useState([
    { label: 'New', value: 'new' },
    { label: 'Used', value: 'used' },
    { label: 'Old', value: 'old' },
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
    if (!productName || !category || !weight || !purity || !condition || !price || !description) {
      Alert.alert('Error', 'Please fill all required fields.');
      return;
    }
    if (images.length === 0) {
      Alert.alert('Error', 'Please upload at least one image.');
      return;
    }

    setLoading(true);
    const fd = new FormData();
    fd.append('name', productName);
    fd.append('category', category);
    fd.append('weight', weight);
    fd.append('purity', purity);
    fd.append('condition', condition);
    fd.append('price', price);
    fd.append('description', description);

    images.forEach((uri, idx) => {
      const fn = uri.split('/').pop();
      const ext = fn.split('.').pop().toLowerCase();
      const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';
      fd.append('images', {
        uri: Platform.OS === 'ios' ? uri.replace('file://', '') : uri,
        name: fn,
        type: mime,
      });
    });

    try {
      const res = await fetch('https://rendergoldapp-1.onrender.com/seller/add', {
        method: 'POST',
        body: fd,
      });
      const json = await res.json();
      console.log('API:', json);
      if (res.ok) {
        Alert.alert('Success', json.message || 'Product listed successfully!');
        resetForm();
      } else {
        Alert.alert('Failed', json.message || 'Something went wrong.');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Network or server error.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setImages([]);
    setProductName('');
    setWeight('');
    setPrice('');
    setDescription('');
    setCategory(null);
    setPurity(null);
    setCondition(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#444" />
        </TouchableOpacity>
        <Text style={styles.title}>Sell Gold</Text>
      </View>

      <Text style={styles.subtext}>Upload up to 5 images (at least 1 shown)</Text>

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
        placeholder="e.g. Gold Necklace"
        placeholderTextColor="#888"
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
        zIndex={3000}
        zIndexInverse={1000}
      />

      <TextInput
        placeholder="Weight (g)"
        placeholderTextColor="#888"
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
        zIndex={2000}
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
        zIndex={1000}
        zIndexInverse={3000}
      />

      <TextInput
        placeholder="Enter Price ₹"
        placeholderTextColor="#888"
        style={styles.input}
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <TextInput
        placeholder="Describe your item in detail..."
        placeholderTextColor="#888"
        style={[styles.input, { height: 90, textAlignVertical: 'top' }]}
        value={description}
        onChangeText={setDescription}
        multiline
      />
<TouchableOpacity
  style={[styles.button, loading && { opacity: 0.6 }]}
  onPress={async () => {
    setLoading(true);
    try {
      await handleSubmit(); // Your submit logic
      navigation.navigate('sellsucess'); // Navigate on success
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setLoading(false);
    }
  }}
  disabled={loading}
>
  {loading ? (
    <ActivityIndicator color="#000" />
  ) : (
    <Text style={styles.buttonText}>Submit Sell Request</Text>
  )}
</TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, paddingTop:40, backgroundColor: '#FAFAFA' },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#222', marginLeft: 10 },
  subtext: { color: '#555', fontSize: 14, marginBottom: 12 },
  imageRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  imageWrapper: { position: 'relative', marginRight: 10, marginBottom: 10 },
  image: { width: 80, height: 80, borderRadius: 10, borderWidth: 1, borderColor: '#ccc' },
  removeIcon: { position: 'absolute', top: -6, right: -6, backgroundColor: '#fff', borderRadius: 12 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  uploadButton: {
    backgroundColor: '#FFD700',
    padding: 12,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
    elevation: 2,
  },
  uploadText: { fontWeight: '600', color: '#222' },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
    color: '#000',
    fontSize: 16,
  },
  dropdown: {
    marginBottom: 15,
    borderColor: '#CCC',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#FFD700',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 24,
    elevation: 3,
  },
  buttonText: { fontSize: 16, fontWeight: '600', color: '#222' },
});
