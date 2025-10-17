import React, { useState, useLayoutEffect } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  SafeAreaView, ScrollView, Dimensions, Alert,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import Header from '../components/Header';
import { getUserId } from '../Utils/storage';

const { width } = Dimensions.get('window');
const BASE_URL = 'https://rendergoldapp-1.onrender.com';

const ProductScreen = ({ route, navigation }) => {
  const product = route.params;

  const imageURLs =
    product.image_urls?.length > 0
      ? product.image_urls
      : ['https://via.placeholder.com/300']; // fallback if no image_urls

  const name = product.title || 'Unknown Product';
  const weight = product.weight || '0';
  const purity = product.purity || product.karat || '22K';

  let price = product.price;
  if (typeof price === 'string') {
    price = parseFloat(price.replace(/[^0-9.]/g, ''));
  }
  if (typeof price !== 'number' || isNaN(price)) {
    price = 0;
  }

  const [quantity, setQuantity] = useState(1);
  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  const totalPrice = (price * quantity).toFixed(2);

  const addToCartAPI = async (goToCart = false) => {
    try {
      const userId = await getUserId();
      if (!userId) {
        Alert.alert('User not found', 'Please login again.');
        return;
      }

      const payload = {
        userId: userId.toString(),
        product: {
          image: imageURLs[0],
          name,
          price,
          quantity,
          weight: weight.toString(),
          purity,
        },
      };

      console.log('Sending payload:', payload);

      const response = await fetch(`${BASE_URL}/order/addcart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log('Response:', data);

      if (response.ok && data.message === 'Product added to cart successfully') {
        if (goToCart) {
          navigation.navigate('Cart');
        } else {
          Alert.alert('Success', 'Product added to cart.');
        }
      } else {
        Alert.alert('Error', data.message || 'Failed to add product to cart.');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  // Navigate to cart after adding
  const handleAddToCart = () => addToCartAPI(true);
  const handleBuyNow = () => addToCartAPI(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      header: () => <Header cartCount={0} />,
    });
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Product Details</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
            <Feather name="shopping-cart" size={24} color="black" />
          </TouchableOpacity>
        </View>

        <ScrollView horizontal pagingEnabled style={styles.imageScroll}>
          {imageURLs.map((url, index) => (
            <Image key={index} source={{ uri: url }} style={styles.image} />
          ))}
        </ScrollView>

        <Text style={styles.name}>{name}</Text>
        <Text style={styles.detail}>
          {weight}g | {purity}
        </Text>
        <Text style={styles.price}>₹{price.toLocaleString('en-IN')}</Text>

        <Text style={styles.descriptionLabel}>Description</Text>
        <Text style={styles.description}>
          This product weighs {weight} grams and is made of certified {purity}-karat gold with premium finishing and BIS Hallmark.
        </Text>

        <View style={styles.quantityContainer}>
          <Text style={styles.quantityLabel}>Quantity</Text>
          <View style={styles.counter}>
            <TouchableOpacity onPress={decreaseQuantity}>
              <Text style={styles.counterText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.quantity}>{quantity}</Text>
            <TouchableOpacity onPress={increaseQuantity}>
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.cartButton} onPress={handleAddToCart}>
          <Text style={styles.cartButtonText}>🛒 Add to Cart – ₹{totalPrice}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyButton} onPress={handleBuyNow}>
          <Text style={styles.buyButtonText}>⚡ Buy Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff', marginTop: 30 },
  container: { padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  imageScroll: { width: '100%', marginBottom: 10 },
  image: {
    width: width - 32,
    height: 220,
    resizeMode: 'cover',
    borderRadius: 12,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  detail: { fontSize: 14, marginBottom: 5 },
  price: { fontSize: 20, color: '#FEC107', marginBottom: 10 },
  descriptionLabel: { fontWeight: 'bold', marginTop: 10 },
  description: { color: '#555' },
  quantityContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityLabel: { fontSize: 16, fontWeight: 'bold' },
  counter: { flexDirection: 'row', alignItems: 'center' },
  counterText: { fontSize: 20, marginHorizontal: 10 },
  quantity: { fontSize: 16 },
  cartButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  cartButtonText: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  buyButton: {
    backgroundColor: '#FF6F00',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  buyButtonText: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
});
