import { Entypo, Feather, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getUserId } from '../Utils/Store';

const getIcon = (type) => {
  switch ((type || '').toLowerCase()) {
    case 'home':
      return <Entypo name="home" size={20} color="black" />;
    case 'work':
      return <MaterialIcons name="business" size={20} color="blue" />;
    case 'other':
      return <Entypo name="location-pin" size={20} color="red" />;
    default:
      return <Entypo name="home" size={20} color="black" />;
  }
};

const SelectedAddress = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { cartItems = [], refreshKey = null } = route.params || {};
  const [addresses, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAddresses = async () => {
    try {
      const uid = await getUserId();
      if (!uid) {
        Alert.alert('Error', 'User ID not found. Please login again.');
        return;
      }

      setLoading(true);

      const res = await fetch(
        `https://rendergoldapp-1.onrender.com/users/loginaddress?userId=${uid}`
      );
      const data = await res.json();

      const addressesList = Array.isArray(data) ? data : data.data;
      setAddresses(Array.isArray(addressesList) ? addressesList : []);
    } catch (error) {
      console.error('Fetch error:', error);
      Alert.alert('Error', 'Failed to load addresses.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAddresses();
    }, [refreshKey])
  );

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const itemTotal = parseFloat(item.price || 0) * (item.quantity || 1);
      return acc + itemTotal;
    }, 0);
  };

  const handleConfirm = () => {
    if (!selectedId) {
      Alert.alert('Please select an address');
      return;
    }

    const selectedAddress = addresses.find(
      (item) =>
        item.id === selectedId ||
        item._id === selectedId ||
        item.id?.toString() === selectedId
    );

    if (!selectedAddress) {
      Alert.alert('Selected address not found');
      return;
    }

    const subtotal = calculateSubtotal();

    navigation.navigate('Payment', {
      cartItems,
      addressData: selectedAddress,
      subtotal,
    });
  };

  const handleAddAddress = () => {
    navigation.navigate('Address', { cartItems });
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2D74A5" />
        <Text style={{ marginTop: 10 }}>Loading addresses...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Back icon and title */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.header}>Select Delivery Address</Text>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={handleAddAddress}>
        <Text style={styles.addButtonText}>+ Add Address</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {addresses.length === 0 ? (
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No addresses found.
          </Text>
        ) : (
          addresses.map((item, index) => {
            const addressId = item.id || item._id || index.toString();
            return (
              <TouchableOpacity
                key={addressId}
                style={[
                  styles.addressItem,
                  selectedId === addressId && { backgroundColor: '#e6f7ff' },
                ]}
                onPress={() => setSelectedId(addressId)}
              >
                <View style={styles.row}>
                  {getIcon(item.address_type)}
                  <Text style={styles.name}>{item.name}</Text>
                  {selectedId === addressId && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>Selected</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.address}>
                  {item.flat}, {item.street}, {item.city}, {item.state} - {item.pincode}
                </Text>
                {item.landmark ? (
                  <Text style={styles.landmark}>
                    Landmark: {item.landmark}
                  </Text>
                ) : null}
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirm & Proceed</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SelectedAddress;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    paddingTop: 70,
    paddingBottom:40,
    marginBottom: 30,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  addButton: {
    alignSelf: 'flex-end',
    marginBottom: 10,
    backgroundColor: '#f1f1f1',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  addButtonText: {
    color: '#007bff',
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: 80,
  },
  addressItem: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    marginLeft: 10,
    fontWeight: '600',
    fontSize: 15,
  },
  address: {
    marginLeft: 30,
    fontSize: 13,
    color: '#444',
    marginTop: 5,
  },
  landmark: {
    marginLeft: 30,
    fontSize: 12,
    color: '#888',
  },
  badge: {
    marginLeft: 10,
    backgroundColor: '#e0e0ff',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    color: '#3333cc',
  },
  button: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#2D74A5',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
