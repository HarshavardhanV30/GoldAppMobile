import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const ProductCard = ({ product, onPress }) => {
  // Base URL for images
  const baseUrl = 'https://adminapp-1-nk19.onrender.com';
  
  // Use first image from image_urls array
  const imageUri = product.image_urls?.length
    ? { uri: baseUrl + product.image_urls[0] }
    : require('../assets/placeholder.png'); // fallback image

  return (
    <View style={styles.card}>
      <Image source={imageUri} style={styles.image} />
      <Text style={styles.name}>{product.title}</Text>
      <Text style={styles.details}>
        ₹{parseFloat(product.price).toLocaleString()} • {product.purity}
      </Text>
      <Text style={styles.stock}>Stock: {product.stock}</Text>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>+ Quick Buy</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  name: {
    fontWeight: 'bold',
    marginTop: 8,
    fontSize: 14,
  },
  details: {
    color: '#444',
    fontSize: 13,
    marginBottom: 4,
  },
  stock: {
    color: '#888',
    fontSize: 12,
    marginBottom: 6,
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 6,
    borderRadius: 5,
  },
  buttonText: {
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold',
    fontSize: 13,
  },
});

export default ProductCard;
