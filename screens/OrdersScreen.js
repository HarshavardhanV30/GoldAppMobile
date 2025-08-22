import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getUserId } from '../Utils/Store';

const BASE_URL = 'https://rendergoldapp-1.onrender.com'; // ✅ Updated base URL

const OrdersScreen = () => {
  const navigation = useNavigation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const userId = await getUserId();
      if (!userId) return;

      const response = await fetch(`${BASE_URL}/order/list/${userId}`);
      const data = await response.json();

      if (response.ok && Array.isArray(data.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
        console.warn('No orders found or error:', data.message);
      }
    } catch (error) {
      console.error('Fetch Orders Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchOrders);
    return unsubscribe;
  }, [navigation]);

  const getImageUri = (image) => {
    if (typeof image === 'string') {
      return image.startsWith('/') ? BASE_URL + image : image;
    }
    if (Array.isArray(image) && typeof image[0] === 'string') {
      return image[0].startsWith('/') ? BASE_URL + image[0] : image[0];
    }
    if (image?.url) {
      return image.url.startsWith('/') ? BASE_URL + image.url : image.url;
    }
    return 'https://via.placeholder.com/60';
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing':
        return { backgroundColor: '#FFB74D', color: '#fff' };
      case 'completed':
        return { backgroundColor: '#4CAF50', color: '#fff' };
      case 'cancelled':
        return { backgroundColor: '#EF5350', color: '#fff' };
      case 'approve':
      default:
        return { backgroundColor: '#2196F3', color: '#fff' };
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FFA500" />
        <Text style={{ marginTop: 10 }}>Loading orders...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Feather name="arrow-left" size={22} color="#000" />
      </TouchableOpacity>

      <Text style={styles.title}>🧾 My Orders</Text>

      {orders.length === 0 ? (
        <Text style={styles.emptyText}>No orders found.</Text>
      ) : (
        orders.map((order, index) => {
          const statusStyle = getStatusStyle(order.status);
          return (
            <View key={index} style={styles.card}>
              <Text style={styles.orderDate}>
                Order Date:{' '}
                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </Text>

              <Text style={styles.orderDate}>Order ID: {order.orderId || order._id}</Text>

              <View style={[styles.statusTag, { backgroundColor: statusStyle.backgroundColor }]}>
                <Text style={[styles.statusText, { color: statusStyle.color }]}>
                  {order.status || 'Pending'}
                </Text>
              </View>

              {order.address && (
                <View style={styles.addressBox}>
                  <Text style={styles.addressTitle}>Delivered To:</Text>
                  <Text style={styles.addressText}>{order.address.name}</Text>
                  <Text style={styles.addressText}>
                    {order.address.flat}, {order.address.street}
                  </Text>
                  <Text style={styles.addressText}>
                    {order.address.city} - {order.address.pincode}, {order.address.state}
                  </Text>
                  {order.address.landmark && (
                    <Text style={styles.addressText}>
                      Landmark: {order.address.landmark}
                    </Text>
                  )}
                  <Text style={styles.addressText}>
                    Mobile: {order.address.mobile}
                  </Text>
                </View>
              )}

              <Text style={styles.orderSummaryTitle}>Order Items:</Text>

              {(order.ordersummary || []).map((item, idx) => {
                const imageUri = getImageUri(item.image);
                const name = item.title || item.name || 'Unnamed Product';
                const quantity = item.quantity || 1;
                const price = parseFloat(item.price || 0);
                const purity = item.purity || '—';

                return (
                  <View key={idx} style={styles.itemContainer}>
                    <Image source={{ uri: imageUri }} style={styles.itemImage} />
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName}>{name}</Text>
                      <Text style={styles.itemDetails}>
                        Qty: {quantity} × ₹{price}
                      </Text>
                      <Text style={styles.itemDetails}>Purity: {purity}</Text>
                      <Text style={styles.itemPrice}>
                        ₹{(price * quantity).toLocaleString('en-IN')}
                      </Text>
                    </View>
                  </View>
                );
              })}

              <View style={styles.row}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalValue}>
                  ₹{(order.totalAmount || 0).toLocaleString('en-IN')}
                </Text>
              </View>
            </View>
          );
        })
      )}
    </ScrollView>
  );
};

export default OrdersScreen;

const styles = StyleSheet.create({
  container: { padding: 16, paddingTop: 40, backgroundColor: '#fff' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backBtn: {
    alignSelf: 'flex-start',
    marginBottom: 10,
    padding: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  title: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 14 },
  emptyText: {
    textAlign: 'center',
    marginVertical: 20,
    fontSize: 16,
    color: '#888',
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  orderDate: { fontSize: 12, color: '#666', marginBottom: 6 },
  statusTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  addressBox: {
    backgroundColor: '#f0f8ff',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },
  addressTitle: { fontWeight: 'bold', fontSize: 13, marginBottom: 4 },
  addressText: { fontSize: 12, color: '#555' },
  orderSummaryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
    marginTop: 4,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#f4f4f4',
  },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: 'bold' },
  itemDetails: { fontSize: 13, color: '#555' },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D14D4D',
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  totalLabel: { fontSize: 14, fontWeight: 'bold' },
  totalValue: { fontSize: 14, fontWeight: 'bold', color: '#FF6F00' },
});
