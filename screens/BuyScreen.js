import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { useNavigation } from '@react-navigation/native';

const categories = ['All', 'Bars', 'Coins', 'Jewelry', 'Chains', 'Rings'];

const BuyGoldScreen = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('None');
  const [goldItems, setGoldItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [openSort, setOpenSort] = useState(false);
  const [sortItemsList, setSortItemsList] = useState([
    { label: 'None', value: 'None' },
    { label: 'Price: Low → High ↑', value: 'Price: Low → High' },
    { label: 'Price: High → Low ↓', value: 'Price: High → Low' },
  ]);

  const inferCategoryFromTitle = (item) => {
    const title = item.title?.toLowerCase() || '';
    const fallbackCategory = item.category?.toLowerCase() || '';

    if (title.includes('coin') || fallbackCategory.includes('coin')) return 'Coins';
    if (title.includes('bar') || fallbackCategory.includes('bar')) return 'Bars';
    if (title.includes('chain')) return 'Chains';
    if (title.includes('ring')) return 'Rings';
    if (
      title.includes('necklace') ||
      title.includes('bangle') ||
      title.includes('bracelet') ||
      title.includes('jewellery') ||
      title.includes('jewelry')
    )
      return 'Jewelry';

    return 'Jewelry';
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

  const sortItems = (items) => {
    if (selectedSort === 'Price: Low → High') {
      return [...items].sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    }
    if (selectedSort === 'Price: High → Low') {
      return [...items].sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    }
    return items;
  };

  const filteredItems = sortItems(
    selectedCategory === 'All'
      ? goldItems
      : goldItems.filter(
          (it) => it.category?.toLowerCase() === selectedCategory.toLowerCase()
        )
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

  const renderSortDropdown = () => (
    <View style={styles.sortDropdownWrapper}>
      <Text style={styles.sortLabel}>Sort by:</Text>
      <DropDownPicker
        open={openSort}
        value={selectedSort}
        items={sortItemsList}
        setOpen={setOpenSort}
        setValue={setSelectedSort}
        setItems={setSortItemsList}
        placeholder="Select Sort Option"
        style={styles.dropdown}
        dropDownContainerStyle={styles.dropdownContainer}
        zIndex={5000} // Important for dropdown
        zIndexInverse={1000}
        textStyle={{ fontSize: 14 }}
      />
    </View>
  );

  const renderItem = ({ item }) => {
    const imgSource = item.image
      ? { uri: item.image.startsWith('http') ? item.image : `https://rendergoldapp-1.onrender.com${item.image}` }
      : require('../assets/buyinggold.jpg');

    return (
      <View style={styles.card}>
        <Image source={imgSource} style={styles.productImage} />
        <Text style={styles.productName} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.subText}>Purity: {item.purity || 'N/A'}</Text>
        <Text style={styles.subText}>Stock: {item.stock || 'N/A'}</Text>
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
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <Image source={require('../assets/goldapp.jpg')} style={styles.logo} />

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Buy Gold</Text>
          <Text style={styles.subtitle}>Secure your wealth with premium products</Text>
          {renderCategoryTabs()}
        </View>
      </View>

      {/* Sort Dropdown */}
      {renderSortDropdown()}

      <View style={styles.body}>
        {loading ? (
          <ActivityIndicator size="large" color="#FFD700" />
        ) : error ? (
          <Text style={{ color: 'red', textAlign: 'center', marginTop: 20 }}>{error}</Text>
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
  container: { flex: 1, backgroundColor: '#fff', marginTop: 30 },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  backButton: { marginRight: 10, marginTop: 10 },
  backText: { fontSize: 22, fontWeight: 'bold', color: '#222' },
  logo: {
    width: 80,
    height: 120,
    resizeMode: 'contain',
    borderRadius: 50,
    marginRight: 15,
  },
  headerContent: { flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#222' },
  subtitle: { color: '#777', marginVertical: 5, fontSize: 14 },
  categoryTabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#f2f2f2',
    marginRight: 10,
    marginBottom: 5,
  },
  activeCategory: { backgroundColor: '#FFD700' },
  categoryText: { fontWeight: '600', color: '#555' },
  activeCategoryText: { color: '#000' },
  sortDropdownWrapper: {
    paddingHorizontal: 15,
    marginTop: 10,
    zIndex: 5000, // Important for dropdown
  },
  sortLabel: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 5 },
  dropdown: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    borderColor: '#ddd',
  },
  dropdownContainer: {
    backgroundColor: '#fff',
    borderColor: '#ddd',
  },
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
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 100,
    resizeMode: 'contain',
    marginBottom: 8,
    borderRadius: 6,
  },
  productName: { fontWeight: 'bold', fontSize: 14, color: '#333' },
  subText: { color: '#777', fontSize: 12, marginVertical: 1 },
  price: { fontWeight: 'bold', fontSize: 14, marginVertical: 4, color: '#000' },
  buyNow: {
    backgroundColor: '#FFD700',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 6,
  },
  btnText: { fontWeight: '600', fontSize: 13, color: '#222' },
});
