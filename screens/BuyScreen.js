import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');
const HEADER_HEIGHT = height * 0.3;

const categories = ['All', 'Bars', 'Coins', 'Jewelry'];

const BuyGoldScreen = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [goldItems, setGoldItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Helper to infer category from title or fallback to provided category
  const inferCategoryFromTitle = (item) => {
    const title = item.title?.toLowerCase() || '';
    const fallbackCategory = item.category || '';

    if (title.includes('coin')) return 'Coins';
    if (title.includes('bar')) return 'Bars';
    if (
      title.includes('chain') || title.includes('ring') || title.includes('necklace') ||
      title.includes('bangle') || title.includes('bracelet') ||
      title.includes('jewellery') || title.includes('jewelry')
    ) return 'Jewelry';

    // Fallback to backend-provided category if available
    if (fallbackCategory.toLowerCase().includes('coin')) return 'Coins';
    if (fallbackCategory.toLowerCase().includes('bar')) return 'Bars';
    if (fallbackCategory.toLowerCase().includes('jewel')) return 'Jewelry';

    return 'Jewelry'; // default
  };

  const fetchProducts = async () => {
    try {
      setError(null);
      const res = await fetch('https://rendergoldapp-1.onrender.com/products/all');
      const data = await res.json();
      const mapped = data.map((item) => ({
        ...item,
        id: String(item.id),
        category: inferCategoryFromTitle(item),
        image: item.image_urls?.[0] || null,
      }));
      setGoldItems(mapped);
    } catch (e) {
      console.error(e);
      setError('Failed to fetch products.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts();
  }, []);

  const filteredItems =
    selectedCategory === 'All'
      ? goldItems
      : goldItems.filter(
          (it) => it.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  const renderCategoryTabs = () => (
    <View style={styles.categoryTabs}>
      {categories.map((cat) => (
        <TouchableOpacity
          key={cat}
          style={[styles.categoryButton, selectedCategory === cat && styles.activeCategory]}
          onPress={() => setSelectedCategory(cat)}
        >
          <Text
            style={[
              styles.categoryText,
              selectedCategory === cat && styles.activeCategoryText,
            ]}
          >
            {cat}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderItem = ({ item }) => {
    const imgSource = item.image
      ? { uri: item.image.startsWith('http') ? item.image : `https://rendergoldapp-1.onrender.com${item.image}` }
      : require('../assets/placeholder.png');

    return (
      <View style={styles.card}>
        <Image source={imgSource} style={styles.productImage} />
        <Text style={styles.productName}>{item.title}</Text>
        <Text style={styles.subText}>Purity: {item.purity}</Text>
        <Text style={styles.subText}>Stock: {item.stock}</Text>
        <Text style={styles.price}>₹ {parseFloat(item.price).toLocaleString()}</Text>

        <TouchableOpacity
          style={styles.buyNow}
          onPress={() => navigation.navigate('Product', item)}
        >
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../assets/gold app.jpg')} style={styles.logo} />
        <View style={styles.headerContent}>
          <Text style={styles.title}>Buy Gold</Text>
          <Text style={styles.subtitle}>Secure your wealth with premium products</Text>
          {renderCategoryTabs()}
        </View>
      </View>

      <View style={styles.body}>
        {loading ? (
          <ActivityIndicator size="large" color="#FFD700" />
        ) : error ? (
          <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
        ) : (
          <FlatList
            data={filteredItems}
            renderItem={renderItem}
            keyExtractor={(it) => it.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            contentContainerStyle={styles.list}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#FFD700']}
              />
            }
          />
        )}
      </View>
    </View>
  );
};

export default BuyGoldScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  logo: {
    width: 70,
    height: 200,
    resizeMode: 'contain',
    marginRight: 15,
    alignSelf: 'center',
    bottom: 30,
    borderRadius: 120,
  },
  headerContent: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#777', marginVertical: 5 },
  categoryTabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#eee',
    marginRight: 10,
    marginBottom: 5,
  },
  activeCategory: { backgroundColor: '#FFD700' },
  categoryText: { fontWeight: '600', color: '#333' },
  activeCategoryText: { color: '#000' },
  body: { flex: 1, paddingHorizontal: 15, paddingTop: 10 },
  list: { paddingBottom: 50 },
  card: {
    backgroundColor: '#fafafa',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    width: '48%',
    shadowColor: '#ccc',
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  productImage: {
    width: '100%',
    height: 90,
    resizeMode: 'contain',
    marginBottom: 10,
    borderRadius: 6,
  },
  productName: { fontWeight: 'bold', fontSize: 14 },
  subText: { color: '#777', fontSize: 12, marginVertical: 2 },
  price: { fontWeight: 'bold', fontSize: 14, marginVertical: 4 },
  buyNow: {
    backgroundColor: '#FFD700',
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 6,
  },
  btnText: { fontWeight: '600', fontSize: 13 },
});
