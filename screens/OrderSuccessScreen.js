import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getUserId } from '../Utils/storage';

const BASE_URL = 'https://goldbackend-auyv.onrender.com';

const OrderSuccessScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchLatestOrder = async () => {
      try {
        const userId = await getUserId();
        if (!userId) throw new Error('User ID not found');

        const response = await fetch(`${BASE_URL}/order/all`);
        const data = await response.json();

        const userOrders = data.filter(o => o.user_id == userId);
        const latestOrder = userOrders.sort((a, b) => new Date(b.order_date) - new Date(a.order_date))[0];

        if (!latestOrder) {
          Alert.alert('No Orders Found', 'You have no recent orders.');
          navigation.goBack();
          return;
        }

        setOrder(latestOrder);
      } catch (err) {
        console.error('Fetch Order Error:', err);
        Alert.alert('Error', 'Could not fetch order details.');
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    };

    fetchLatestOrder();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FF6F00" />
        <Text style={{ marginTop: 10 }}>Loading Order Details...</Text>
      </View>
    );
  }

  if (!order) {
    return null;
  }

  const { id: orderId, order_date, address, total_amount, order_summary } = order;
  const orderDate = new Date(order_date).toLocaleString('en-IN');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.iconWrapper}>
            <Ionicons name="checkmark-circle" size={64} color="green" />
          </View>

          <Text style={styles.title}>Your Order Has Been Placed Successfully!</Text>
          <Text style={styles.subtitle}>
            Thank you for shopping with G Buyers. Your order will be processed soon.
          </Text>

          <View style={styles.detailsBox}>
            <Text style={styles.label}>Order ID</Text>
            <Text style={styles.value}>{orderId}</Text>

            <Text style={styles.label}>Date & Time</Text>
            <Text style={styles.value}>{orderDate}</Text>

            <Text style={styles.label}>Total Amount</Text>
            <Text style={[styles.value, { color: '#FF6F00' }]}>
              ₹{Number(total_amount).toLocaleString('en-IN')}
            </Text>

            <Text style={styles.label}>Delivery Address</Text>
            <Text style={styles.value}>
              {address?.name}, {address?.flat}, {address?.street},{'\n'}
              {address?.city} - {address?.pincode}, {address?.state}
            </Text>
          </View>

          <Text style={[styles.label, { alignSelf: 'flex-start', marginTop: 10 }]}>
            🛒 Ordered Products:
          </Text>

          {order_summary.map((item, index) => (
            <View key={index} style={styles.productItem}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productDetail}>
                  Quantity: {item.quantity} | ₹{item.price}
                </Text>
              </View>
            </View>
          ))}

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Orders')}
          >
            <Text style={styles.buttonText}>📦 View My Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('MainApp')}
          >
            <Text style={styles.backText}>← Back to Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderSuccessScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollContent: { alignItems: 'center', paddingVertical: 20 },
  card: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    width: '90%',
    elevation: 4,
    alignItems: 'center',
  },
  iconWrapper: {
    backgroundColor: '#e8f5e9',
    borderRadius: 50,
    padding: 10,
    marginBottom: 12,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: 'gray',
    marginBottom: 20,
  },
  detailsBox: {
    width: '100%',
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  label: {
    color: 'gray',
    fontSize: 12,
    marginTop: 10,
  },
  value: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#FF6F00',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 10,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  backButton: {
    paddingVertical: 8,
  },
  backText: { color: '#333', fontWeight: '600' },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    padding: 10,
    borderRadius: 8,
    width: '100%',
    marginTop: 10,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
  },
  productName: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  productDetail: {
    fontSize: 13,
    color: '#555',
    marginTop: 4,
  },
});
