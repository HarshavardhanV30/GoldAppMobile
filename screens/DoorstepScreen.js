import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

const DoorstepScreen = () => {
  const navigation = useNavigation();

  const [form, setForm] = useState({
    fullname: '',
    mobile: '',
    address: '',
    goldweight: '',
    goldtype: '',
    idproof: '',
    loanamount: '',
    bank: '',
    remarks: '',
  });

  const [images, setImages] = useState([]);
  const [bankOpen, setBankOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [banks, setBanks] = useState([
    { label: 'Bank & NBFC', value: 'NBFC' },
  ]);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const pickImage = async () => {
    if (images.length >= 5) {
      Alert.alert('Limit Reached', 'You can only upload up to 5 images.');
      return;
    }

    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Please allow access to media library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setImages([...images, result.assets[0]]);
    }
  };

  const takePhoto = async () => {
    if (images.length >= 5) {
      Alert.alert('Limit Reached', 'You can only upload up to 5 images.');
      return;
    }

    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Please allow camera access');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setImages([...images, result.assets[0]]);
    }
  };

  const removeImage = (index) => {
    const updatedImages = [...images];
    updatedImages.splice(index, 1);
    setImages(updatedImages);
  };

  const validateForm = () => {
    const {
      fullname,
      mobile,
      address,
      goldweight,
      goldtype,
      idproof,
      loanamount,
      bank,
    } = form;

    if (
      !fullname ||
      !mobile ||
      !address ||
      !goldweight ||
      !goldtype ||
      !idproof ||
      !loanamount ||
      !bank
    ) {
      Alert.alert('Error', 'All fields must be filled.');
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      Alert.alert('Error', 'Enter a valid 10-digit mobile number');
      return false;
    }

    if (!/^\d{12}$/.test(idproof)) {
      Alert.alert('Error', 'Enter a valid 12-digit Aadhaar number');
      return false;
    }

    if (isNaN(goldweight) || goldweight <= 0) {
      Alert.alert('Error', 'Gold weight must be a positive number.');
      return false;
    }

    if (isNaN(loanamount) || loanamount <= 0) {
      Alert.alert('Error', 'Loan amount must be a positive number.');
      return false;
    }

    if (images.length < 3) {
      Alert.alert('Error', 'Please upload at least 3 images of gold.');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    const formData = new FormData();

    images.forEach((img, index) => {
      formData.append('image', {
        uri: Platform.OS === 'ios' ? img.uri.replace('file://', '') : img.uri,
        name: `gold_image_${index}.jpg`,
        type: 'image/jpeg',
      });
    });

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      const response = await fetch(
        'https://goldbackend-auyv.onrender.com/loan/add',
        {
          method: 'POST',
          headers: { 'Content-Type': 'multipart/form-data' },
          body: formData,
        }
      );

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Your loan request has been submitted.');
        setForm({
          fullname: '',
          mobile: '',
          address: '',
          goldweight: '',
          goldtype: '',
          idproof: '',
          loanamount: '',
          bank: '',
          remarks: '',
        });
        setImages([]);
        navigation.navigate('loansucess');
      } else {
        Alert.alert('Error', result?.message || 'Submission failed.');
      }
    } catch (err) {
      Alert.alert('Error', 'Something went wrong while submitting.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#333" />
          </TouchableOpacity>
          <Text style={styles.header}>Doorstep Gold Loan Request</Text>
        </View>

        {/* 🔹 BANNER IMAGE ADDED HERE */}
        <Image
          source={require('../assets/Doorstepscreen.jpg')}
          style={styles.bannerImage}
          resizeMode="contain"
        />

        <Text style={styles.subText}>
          Upload minimum 3 images of gold item (max 5)
        </Text>

        <View style={styles.imageContainer}>
          {images.map((img, index) => (
            <View key={index} style={styles.imageWrapper}>
              <Image source={{ uri: img.uri }} style={styles.image} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeImage(index)}
              >
                <Text style={styles.removeText}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.smallButton} onPress={pickImage}>
            <Text style={styles.buttonText}>Upload Image</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.smallButton} onPress={takePhoto}>
            <Text style={styles.buttonText}>Take Photo</Text>
          </TouchableOpacity>
        </View>

        <DropDownPicker
          open={bankOpen}
          value={form.bank}
          items={banks}
          setOpen={setBankOpen}
          setValue={(cb) => handleChange('bank', cb())}
          setItems={setBanks}
          placeholder="Select Bank"
          style={styles.dropdown}
          textStyle={{ fontSize: 16 }}
        />

        <TextInput style={styles.input} placeholder="Full Name" value={form.fullname} onChangeText={t => handleChange('fullname', t)} />
        <TextInput style={styles.input} placeholder="Mobile Number" keyboardType="numeric" value={form.mobile} onChangeText={t => handleChange('mobile', t)} />
        <TextInput style={styles.input} placeholder="Address" multiline value={form.address} onChangeText={t => handleChange('address', t)} />
        <TextInput style={styles.input} placeholder="Gold Weight (grams)" keyboardType="numeric" value={form.goldweight} onChangeText={t => handleChange('goldweight', t)} />
        <TextInput style={styles.input} placeholder="Gold Type" value={form.goldtype} onChangeText={t => handleChange('goldtype', t)} />
        <TextInput style={styles.input} placeholder="Aadhaar Number" keyboardType="numeric" value={form.idproof} onChangeText={t => handleChange('idproof', t)} />
        <TextInput style={styles.input} placeholder="Expected Loan Amount" keyboardType="numeric" value={form.loanamount} onChangeText={t => handleChange('loanamount', t)} />
        <TextInput style={styles.input} placeholder="Remarks (Optional)" multiline value={form.remarks} onChangeText={t => handleChange('remarks', t)} />

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Submit Gold Loan Request</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DoorstepScreen;

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: '#FAFAFA',
    paddingTop: 45,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  bannerImage: {
    width: '100%',
    height: 120,
    marginBottom: 12,
    borderRadius: 10,
  },
  subText: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 12,
    color: '#777',
  },
  imageContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  imageWrapper: {
    position: 'relative',
    marginRight: 8,
    marginBottom: 8,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#008080',
  },
  removeButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF4444',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  smallButton: {
    backgroundColor: '#008080',
    paddingVertical: 10,
    borderRadius: 8,
    width: '48%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#008080',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  dropdown: {
    marginBottom: 12,
    borderColor: '#008080',
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#008080',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});
