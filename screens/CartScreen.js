import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, ActivityIndicator, Alert
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getUserId } from '../Utils/storage';
import { Feather } from '@expo/vector-icons';

// Updated to your new production backend URL
const BASE_URL = 'https://goldbackend-auyv.onrender.com';

const CartScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch items from the updated Get Cart List API
  const fetchCartItems = async () => {
    try {
      setLoading(true);
      const userId = await getUserId();
      if (!userId) throw new Error('User ID not found');

      const response = await fetch(`${BASE_URL}/order/cartlist/${userId}`);
      const data = await response.json();

      if (response.ok && Array.isArray(data.cart)) {
        setCartItems(data.cart);
      } else {
        console.warn('Cart fetch failed:', data.message);
        setCartItems([]);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (route.params?.from === 'buyNow' && route.params?.item) {
      setCartItems([route.params.item]);
      setLoading(false);
    } else {
      fetchCartItems();
    }
  }, [route.params]);

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const price = parseFloat(item.price) || 0;
      const quantity = parseInt(item.quantity || 1);
      return acc + price * quantity;
    }, 0);
  };

  const handleCheckout = () => {
    navigation.navigate('SelectedAddress', {
      cartItems,
      subtotal: calculateSubtotal(),
    });
  };

  // Connected securely to your clean Delete API endpoint
  const handleDeleteItem = async (item) => {
    const cartId = item.cartId || item._id || item.id;

    if (!cartId) {
      Alert.alert('Error', 'Cart ID not found for this item.');
      return;
    }

    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              // Normalized url string path to prevent routing errors
              const response = await fetch(`${BASE_URL}/order/cartdelete/${cartId}`, {
                method: 'DELETE',
              });

              const result = await response.json();

              if (response.ok) {
                Alert.alert('Deleted', result.message || 'Item removed from cart.');
                
                // If it was a buy now item, simply clear the local state instead of re-fetching the full cart
                if (route.params?.from === 'buyNow') {
                  setCartItems([]);
                } else {
                  fetchCartItems();
                }
              } else {
                Alert.alert('Error', result.message || 'Failed to delete item.');
              }
            } catch (err) {
              Alert.alert('Error', 'Failed to delete item.');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>My Cart ({cartItems.length} Items)</Text>
      </View>

      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <View key={item.cartId || item._id || index} style={styles.itemContainer}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text>Purity: {item.purity}</Text>
                <Text>Weight: {item.weight}</Text>
                <Text>Qty: {item.quantity || 1}</Text>
                <Text style={styles.itemPrice}>
                  ₹{parseFloat(item.price).toLocaleString('en-IN')}
                </Text>
              </View>
              <TouchableOpacity onPress={() => handleDeleteItem(item)}>
                <Feather name="trash-2" size={24} color="#D9534F" />
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.summary}>
            <View style={styles.row}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.value}>₹{calculateSubtotal().toFixed(2)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Shipping</Text>
              <Text style={styles.value}>Free</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{calculateSubtotal().toFixed(2)}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleCheckout}
          >
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    marginTop: 30,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#888',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
  },
  itemImage: {
    width: 80,
    height: 80,
    marginRight: 12,
    borderRadius: 6,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  itemPrice: {
    color: '#FEC107',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
  summary: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  label: {
    fontSize: 16,
    color: '#333',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F57C00',
  },
  checkoutButton: {
    backgroundColor: '#FF6F00',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});