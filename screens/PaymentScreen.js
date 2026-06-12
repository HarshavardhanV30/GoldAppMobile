import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, Alert
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getUserId } from '../Utils/storage';

const BASE_URL = 'https://goldbackend-auyv.onrender.com';

const PaymentScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { addressData } = route.params || {};

  const [userId, setUserId] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('cod'); // ✅ Default COD only

  useEffect(() => {
    const init = async () => {
      try {
        const uid = await getUserId();
        if (!uid) throw new Error('User ID not found');
        setUserId(uid);
        await fetchCartItems(uid);
      } catch (err) {
        console.error('Init Error:', err);
        Alert.alert('Error', 'User not logged in or ID missing.');
        setLoading(false);
      }
    };
    init();
  }, []);

  const fetchCartItems = async (uid) => {
    try {
      const response = await fetch(`${BASE_URL}/order/cartlist/${uid}`);
      const data = await response.json();

      if (response.ok && Array.isArray(data.cart) && data.cart.length > 0) {
        setCartItems(data.cart);
      } else {
        Alert.alert('Empty Cart', 'No items in cart.');
      }
    } catch (err) {
      console.error('Fetch Cart Error:', err);
      Alert.alert('Error', 'Failed to fetch cart data.');
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!userId || !addressData?.id || cartItems.length === 0) {
      Alert.alert('Missing Data', `Missing:\nUser ID: ${userId}\nAddress ID: ${addressData?.id}\nCart Items`);
      return;
    }

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const expectedDelivery = deliveryDate.toISOString().split('T')[0];

    const payload = {
      userId,
      addressId: addressData.id,
      paymentMethod: 'Cash on Delivery', // ✅ Always COD
      expectedDelivery,
      items: cartItems,
    };

    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/order/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Order placed successfully!');
        navigation.navigate('OrderSuccess'); // ✅ Navigate to OrderSuccess screen
      } else {
        console.error('Order failed:', result);
        Alert.alert('Failed', result.message || 'Could not place order.');
      }
    } catch (error) {
      console.error('Checkout Error:', error);
      Alert.alert('Error', 'Failed to place the order.');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    const subtotal = cartItems.reduce((sum, item) => {
      const qty = parseInt(item.quantity || 1);
      const price = parseFloat(item.price || 0);
      return sum + qty * price;
    }, 0);
    const shipping = 0;
    return { subtotal, shipping, total: subtotal + shipping };
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FF6F00" />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  const { subtotal, shipping, total } = calculateTotal();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Checkout Summary</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Delivery Address */}
      <Text style={styles.sectionTitle}>Delivery Address</Text>
      <View style={styles.addressBox}>
        <Text style={styles.addressText}>{addressData?.name || 'Name not found'}</Text>
        <Text style={styles.addressText}>{addressData?.mobile}</Text>
        <Text style={styles.addressText}>
          {addressData?.flat}, {addressData?.street}
        </Text>
        <Text style={styles.addressText}>
          {addressData?.city}, {addressData?.pincode}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.selectAddressBtn}
        onPress={() => navigation.navigate('SelectedAddress')}
      >
        <Text style={styles.selectAddressText}>Select Address</Text>
      </TouchableOpacity>

      {/* ✅ Fixed Payment Method */}
      <Text style={styles.sectionTitle}>Payment Method</Text>
      <View style={styles.paymentRow}>
        <View style={styles.radioOption}>
          <View style={[styles.radioCircle, styles.selected]} />
          <Text style={styles.paymentText}>Cash on Delivery</Text>
        </View>
      </View>

      {/* Cart Items */}
      <Text style={styles.sectionTitle}>Cart Items</Text>
      <View style={styles.cartItemsBox}>
        {cartItems.map((item, index) => {
          const qty = parseInt(item.quantity || 1);
          const price = parseFloat(item.price || 0);
          const totalPerItem = qty * price;
          return (
            <View key={index} style={styles.cartItemRow}>
              <Text style={styles.cartItemText}>
                • {item.name} × {qty}
              </Text>
              <Text style={styles.cartItemText}>
                ₹{totalPerItem.toLocaleString('en-IN')}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Price Summary */}
      <Text style={styles.sectionTitle}>Price Summary</Text>
      <View style={styles.summaryRow}>
        <Text>Subtotal</Text>
        <Text>₹{subtotal.toLocaleString('en-IN')}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text>Shipping</Text>
        <Text>₹{shipping}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalText}>₹{total.toLocaleString('en-IN')}</Text>
      </View>

      {/* Place Order */}
      <TouchableOpacity style={styles.placeOrderBtn} onPress={handlePlaceOrder}>
        <Text style={styles.placeOrderText}>Place Order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  addressBox: {
    backgroundColor: '#F2F2F2',
    padding: 12,
    borderRadius: 8,
  },
  addressText: {
    fontSize: 14,
    marginBottom: 2,
  },
  selectAddressBtn: {
    backgroundColor: '#FFD700',
    paddingVertical: 10,
    borderRadius: 6,
    marginTop: 10,
    alignItems: 'center',
  },
  selectAddressText: {
    fontWeight: 'bold',
    color: '#000',
  },
  paymentRow: {
    marginTop: 10,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#FF6F00',
    marginRight: 10,
  },
  selected: {
    backgroundColor: '#FF6F00',
  },
  paymentText: {
    fontSize: 14,
  },
  cartItemsBox: {
    paddingVertical: 10,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    marginBottom: 12,
  },
  cartItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  cartItemText: {
    fontSize: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  placeOrderBtn: {
    backgroundColor: '#FF6F00',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  placeOrderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
