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
    { label: 'The District Co-operative Central Bank Ltd', value: 'DCCB' },
    { label: 'The Vishakhapatnam Cooperative Bank Ltd', value: 'VCBL' },
    { label: 'Andhra Pradesh Grameena Vikas Bank (APGVB)', value: 'APGVB' },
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
    const { fullname, mobile, address, goldweight, goldtype, idproof, loanamount, bank } = form;

    if (!fullname || !mobile || !address || !goldweight || !goldtype || !idproof || !loanamount || !bank) {
      Alert.alert('Error', 'All fields must be filled.');
      return false;
    }

    if (!/^\d{10}$/.test(mobile)) {
      Alert.alert('Error', 'Please enter a valid 10-digit mobile number.');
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
      const response = await fetch('https://rendergoldapp-1.onrender.com/loan/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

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
        console.error('Server Error:', result);
        Alert.alert('Error', result?.message || 'Submission failed.');
      }
    } catch (err) {
      console.error('Submit Error:', err);
      Alert.alert('Error', 'Something went wrong while submitting.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 2}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={26} color="#333" />
          </TouchableOpacity>
          <Text style={styles.header}>Doorstep Gold Loan Request</Text>
        </View>

        <Text style={styles.subText}>Upload minimum 3 images of gold item (max 5)</Text>

        <View style={styles.imageContainer}>
          {images.map((img, index) => (
            <View key={index} style={styles.imageWrapper}>
              <Image source={{ uri: img.uri }} style={styles.image} />
              <TouchableOpacity style={styles.removeButton} onPress={() => removeImage(index)}>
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
          textStyle={{ color: '#000' }}
          dropDownContainerStyle={{ borderColor: 'turquoise', zIndex: 1000 }}
        />

        <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="black" value={form.fullname} onChangeText={(text) => handleChange('fullname', text)} />
        <TextInput style={styles.input} placeholder="Mobile Number" placeholderTextColor="black" keyboardType="numeric" value={form.mobile} onChangeText={(text) => handleChange('mobile', text)} />
        <TextInput style={styles.input} placeholder="Address" placeholderTextColor="black" multiline value={form.address} onChangeText={(text) => handleChange('address', text)} />
        <TextInput style={styles.input} placeholder="Gold Weight in grams" placeholderTextColor="black" keyboardType="numeric" value={form.goldweight} onChangeText={(text) => handleChange('goldweight', text)} />
        <TextInput style={styles.input} placeholder="Gold Type (e.g., Chain, Coin)" placeholderTextColor="black" value={form.goldtype} onChangeText={(text) => handleChange('goldtype', text)} />
        <TextInput style={styles.input} placeholder="ID Proof (e.g., Aadhar, PAN)" placeholderTextColor="black" value={form.idproof} onChangeText={(text) => handleChange('idproof', text)} />
        <TextInput style={styles.input} placeholder="Expected Loan Amount" placeholderTextColor="black" keyboardType="numeric" value={form.loanamount} onChangeText={(text) => handleChange('loanamount', text)} />
        <TextInput
          style={[styles.input, { minHeight: 45 }]}
          placeholder="Remarks (Optional)"
          placeholderTextColor="black"
          multiline
          value={form.remarks}
          onChangeText={(text) => handleChange('remarks', text)}
        />

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Submit Gold Loan Request</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DoorstepScreen;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#FAFAFA',
    paddingBottom: 10,
    paddingTop: 30,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    flexWrap: 'wrap',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginLeft: 10,
    flexShrink: 1,
  },
  subText: {
    fontSize: 13,
    color: '#777',
    marginBottom: 12,
    textAlign: 'center',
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
    width: 64,
    height: 64,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'turquoise',
  },
  removeButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF4444',
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  removeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  smallButton: {
    backgroundColor: 'turquoise',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    width: '48%',
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: 'turquoise',
    borderRadius: 8,
    padding: Platform.OS === 'ios' ? 10 : 8,
    marginBottom: 12,
    backgroundColor: '#fff',
    color: '#000',
    fontSize: 14,
  },
  dropdown: {
    marginBottom: 12,
    borderColor: 'turquoise',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: 'turquoise',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#000',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 15,
  },
});