import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

const ProductCard = ({ product, onPress }) => {
  const imageUri = product.image_urls?.length
    ? { uri: product.image_urls[0] }
    : require('../assets/goldapp.jpg');

  return (
    <View style={styles.card}>
      <Image source={imageUri} style={styles.image} />
      <Text style={styles.name}>{product.title}</Text>
      <Text style={styles.details}>
        ₹{parseFloat(product.price).toLocaleString()} • {product.purity}
      </Text>
      <Text style={styles.stock}>Stock: {product.stock}</Text>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Quick Buy</Text>
      </TouchableOpacity>
    </View>
  );
};

const categories = [
  { name: 'All', icon: '✨' },
  { name: 'Coins', icon: '🟡' },
  { name: 'Chains', icon: '⛓️' },
  { name: 'Jewelry', icon: '💎' },
  { name: 'Rings', icon: '💍' },
];

const inferCategoryFromTitle = (title) => {
  const lower = title.toLowerCase();
  if (lower.includes('coin')) return 'Coins';
  if (lower.includes('chain')) return 'Chains';
  if (lower.includes('ring')) return 'Rings';
  if (
    lower.includes('necklace') ||
    lower.includes('bangle') ||
    lower.includes('bracelet') ||
    lower.includes('earring') ||
    lower.includes('jewellery') ||
    lower.includes('jewelry')
  ) return 'Jewelry';
  return 'Jewelry';
};

const bannerImages = [
  require('../assets/buyinggold.jpg'),
  require('../assets/sellingsgold.jpg'),
  require('../assets/doorstepandloans.jpg'),
];

const HomeScreen = () => {
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://rendergoldapp-1.onrender.com/products/all');
      const data = await response.json();

      const enrichedData = data.map((item) => ({
        ...item,
        category: inferCategoryFromTitle(item.title),
      }));

      setProducts(enrichedData);
      setFilteredProducts(
        selectedCategory === 'All'
          ? enrichedData
          : enrichedData.filter(
              (product) =>
                product.category?.toLowerCase() === selectedCategory.toLowerCase()
            )
      );
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to fetch products');
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchProducts();
      setLoading(false);
    };
    load();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  }, [selectedCategory]);

  const handleProductPress = (product) => {
    navigation.navigate('Product', product);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) =>
          product.category?.toLowerCase() === category.toLowerCase()
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#FFD700']} />
      }
    >
      <Header
        cartCount={0}
        onSearch={() => navigation.navigate('Search', { products })}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.bannerContainer}
      >
        {bannerImages.map((image, index) => (
          <Image key={index} source={image} style={styles.bannerImage} resizeMode="cover" />
        ))}
      </ScrollView>

      <Text style={styles.heading}>Categories</Text>
      <View style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.name}
            onPress={() => handleCategorySelect(cat.name)}
            style={[
              styles.categoryButton,
              selectedCategory === cat.name && styles.activeCategoryButton,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === cat.name && styles.activeCategoryText,
              ]}
            >
              {cat.icon} {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.heading}>
        {selectedCategory === 'All' ? 'All Products' : `${selectedCategory} Products`}
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : error ? (
        <Text style={{ color: 'red' }}>{error}</Text>
      ) : (
        <View style={styles.grid}>
          {filteredProducts.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#555' }}>No products found.</Text>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => handleProductPress(product)}
              />
            ))
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    top: 10,
  },
  bannerContainer: {
    marginVertical: 12,
  },
  bannerImage: {
    width: 300,
    height: 150,
    borderRadius: 8,
    marginRight: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#eee',
    marginRight: 10,
    marginBottom: 8,
  },
  activeCategoryButton: {
    backgroundColor: '#FFD700',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  activeCategoryText: {
    color: '#000',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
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
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 6,
    borderRadius: 5,
    marginTop: 6,
  },
  buttonText: {
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold',
    fontSize: 13,
  },
});

export default HomeScreen;
