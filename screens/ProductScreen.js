import React, {
  useState,
  useLayoutEffect,
  useRef,
  useEffect,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Alert,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import Header from '../components/Header';
import { getUserId } from '../Utils/storage';

const { width } = Dimensions.get('window');
const BASE_URL = 'https://goldbackend-auyv.onrender.com';

const ProductScreen = ({ route, navigation }) => {
  const routeParams = route.params || {};
  const productId = routeParams.id || routeParams.product_id;

  const scrollRef = useRef(null);

  /* ---------------- STATES ---------------- */
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const [cartLoading, setCartLoading] = useState(false);
  const [buyLoading, setBuyLoading] = useState(false);

  /* ---------------- FETCH PRODUCT BY ID ---------------- */
  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!productId) {
        Alert.alert('Error', 'Product ID not found');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(`${BASE_URL}/products/${productId}`);
        if (response.ok) {
          const data = await response.json();
          setProductData(data);
        } else {
          Alert.alert('Error', 'Failed to load product details');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Something went wrong fetching product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [productId]);

  /* ---------------- EXTRACT DATA FROM DATA MODEL ---------------- */
  const imageURLs = productData?.product_images && productData.product_images.length > 0
    ? productData.product_images
    : ['https://via.placeholder.com/400'];

  const name = productData?.product_name || 'Regal Premium Jewellery';
  const weight = productData?.weight ? parseFloat(productData.weight) : 0.00;
  const purity = productData?.purity || '22K';
  const categoryName = productData?.category_name || 'Jewellery';
  const stockQuantity = productData?.stock_quantity !== undefined ? productData.stock_quantity : 0;
  
  // Locations metadata
  const productPlace = productData?.product_place || '';
  const mandal = productData?.mandal || '';
  const district = productData?.district || '';
  const state = productData?.state || '';

  // Custom Default Premium Text fallback injected into API descriptions
  const description = productData?.product_description || 'Experience timeless elegance with our premium gold collection, crafted with exceptional attention to detail and certified for purity. Designed to complement every occasion, this exquisite piece combines luxury, sophistication, and lasting value';

  // Price calculations matching the exact JSON keys
  const offerPrice = parseFloat(productData?.offer_price || 0);
  const originalPrice = parseFloat(productData?.original_price || 0);
  
  // Dynamic discount rate calculation
  const discountPercent = originalPrice > offerPrice 
    ? Math.round(((originalPrice - offerPrice) / originalPrice) * 100) 
    : 0;

  /* ---------------- AUTO SLIDE ---------------- */
  useEffect(() => {
    if (loading || imageURLs.length <= 1) return;

    const timer = setInterval(() => {
      const next = (activeIndex + 1) % imageURLs.length;
      scrollRef.current?.scrollTo({
        x: next * width,
        animated: true,
      });
      setActiveIndex(next);
    }, 3000);

    return () => clearInterval(timer);
  }, [activeIndex, loading, imageURLs.length]);

  const handleScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / width);
    setActiveIndex(currentIndex);
  };

  /* ---------------- ADD TO CART ---------------- */
  const addToCartAPI = async () => {
    if (cartLoading) return;
    try {
      setCartLoading(true);
      const fetchedUserId = await getUserId();
      if (!fetchedUserId) {
        Alert.alert('Error', 'Please login again');
        return;
      }

      // Exact schema requested: userId and weight as numbers, not strings
      const payload = {
        userId: Number(fetchedUserId),
        product: {
          image: imageURLs[0],
          name: name,
          price: offerPrice,
          quantity: 1,
          weight: weight,
          purity: purity,
        },
      };

      const response = await fetch(`${BASE_URL}/order/addcart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();

      if (response.ok) {
        Alert.alert('Success', resData.message || 'Product added to cart');
        navigation.navigate('Cart');
      } else {
        Alert.alert('Error', resData.message || 'Failed to add product');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong while connecting to the server');
    } finally {
      setCartLoading(false);
    }
  };

  /* ---------------- BUY NOW ---------------- */
  const buyNowAPI = async () => {
    if (buyLoading) return;
    try {
      setBuyLoading(true);
      const fetchedUserId = await getUserId();
      if (!fetchedUserId) {
        Alert.alert('Error', 'Please login again');
        return;
      }

      // Exact schema requested: userId and weight as numbers, not strings
      const payload = {
        userId: Number(fetchedUserId),
        product: {
          image: imageURLs[0],
          name: name,
          price: offerPrice,
          quantity: 1,
          weight: weight,
          purity: purity,
        },
      };

      const response = await fetch(`${BASE_URL}/order/addcart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();

      if (response.ok) {
        // Automatically navigates to the cart screen on success
        navigation.navigate('Cart');
      } else {
        Alert.alert('Error', resData.message || 'Failed to add product');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong while connecting to the server');
    } finally {
      setBuyLoading(false);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      header: () => <Header cartCount={0} />,
    });
  }, [navigation]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.safeArea, styles.loadingCenter]}>
        <ActivityIndicator size="large" color="#0F5132" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* APP BAR BACK & ACTION HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#111" />
        </TouchableOpacity>
        <View style={styles.rightHeaderActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="heart-outline" size={22} color="#111" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconButton, { marginLeft: 12 }]} onPress={() => navigation.navigate('Cart')}>
            <Feather name="share-2" size={20} color="#111" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        
        {/* HERO IMAGE BANNER & SLIDER */}
        <View style={styles.imageContainer}>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            onMomentumScrollEnd={handleScroll}
            showsHorizontalScrollIndicator={false}
          >
            {imageURLs.map((url, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.9}
                onPress={() => setShowModal(true)}
              >
                <Image source={{ uri: url }} style={styles.productImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* DOTS INDICATOR */}
          <View style={styles.dotsContainer}>
            {imageURLs.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeIndex === index ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            ))}
          </View>

          {/* PURITY BADGE ON IMAGE */}
          <View style={styles.purityBadge}>
            <Ionicons name="ribbon-outline" size={14} color="#B48A33" />
            <Text style={styles.purityBadgeText}>{purity} GOLD</Text>
          </View>
        </View>

        {/* METRICS & DETAILS CARD */}
        <View style={styles.detailsContainer}>
          <Text style={styles.productTitle}>{name}</Text>
          <Text style={styles.subSubtitle}>A symbol of purity, power & timeless beauty.</Text>

          {/* PRICING STRUCTURE */}
          <View style={styles.priceRow}>
            <Text style={styles.currencySymbol}>₹</Text>
            <Text style={styles.offerPriceText}>{offerPrice.toLocaleString('en-IN')}</Text>
            {originalPrice > offerPrice && (
              <>
                <Text style={styles.originalPriceText}>₹{originalPrice.toLocaleString('en-IN')}</Text>
                <Text style={styles.discountText}>{discountPercent}% OFF</Text>
              </>
            )}
          </View>

          {/* SPECIFICATION CHIPS METRIC BAR */}
          <View style={styles.specGrid}>
            <View style={styles.specBox}>
              <Ionicons name="layers-outline" size={20} color="#B48A33" />
              <Text style={styles.specValue}>{purity}</Text>
              <Text style={styles.specLabel}>Gold Purity</Text>
            </View>
            <View style={styles.specBox}>
              <Ionicons name="scale-outline" size={20} color="#B48A33" />
              <Text style={styles.specValue}>{weight.toFixed(2)} g</Text>
              <Text style={styles.specLabel}>Weight</Text>
            </View>
            <View style={styles.specBox}>
              <Ionicons name="diamond-outline" size={20} color="#B48A33" />
              <Text style={styles.specValue}>{categoryName}</Text>
              <Text style={styles.specLabel}>Category</Text>
            </View>
            <View style={styles.specBox}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#B48A33" />
              <Text style={styles.specValue}>BIS Gold</Text>
              <Text style={styles.specLabel}>Certification</Text>
            </View>
          </View>

          {/* DETAILED METADATA GRID SECTION */}
          <View style={styles.infoTableContainer}>
            <Text style={styles.sectionHeading}>PRODUCT SUMMARY</Text>
            
            <View style={styles.tableRow}>
              <Text style={styles.tableLabel}>Stock Availability</Text>
              <Text style={[styles.tableValue, {color: stockQuantity > 0 ? '#2E7D32' : '#C62828', fontWeight: '700'}]}>
                {stockQuantity > 0 ? `${stockQuantity} Units Left` : 'Out of Stock'}
              </Text>
            </View>

            {(productPlace || mandal) && (
              <View style={styles.tableRow}>
                <Text style={styles.tableLabel}>Origin / Location</Text>
                <Text style={styles.tableValue}>
                  {[productPlace, mandal].filter(Boolean).join(', ')}
                </Text>
              </View>
            )}

            {(district || state) && (
              <View style={styles.tableRow}>
                <Text style={styles.tableLabel}>Region Details</Text>
                <Text style={styles.tableValue}>
                  {[district, state].filter(Boolean).join(', ')}
                </Text>
              </View>
            )}
          </View>

          {/* DETAILED SPEC DESCRIPTION CONTENT BOX */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionHeading}>DESCRIPTION</Text>
            <Text style={styles.descriptionBody}>{description}</Text>
          </View>

          {/* BIS HALLMARK EXPLANATION CONTENT BOX */}
          <View style={styles.hallmarkSection}>
            <View style={styles.hallmarkHeaderRow}>
              <Ionicons name="ribbon" size={18} color="#B48A33" />
              <Text style={styles.hallmarkHeading}>BIS HALLMARK CERTIFIED</Text>
            </View>
            <Text style={styles.hallmarkBody}>
              This item features a Bureau of Indian Standards (BIS) hallmark assurance banner. It guarantees verified karat purity testing, safeguarding your asset value for future lifetime trade exchanges.
            </Text>
          </View>

          {/* VALUE TRUST BADGES CONTAINER */}
          <View style={styles.trustRow}>
            <View style={styles.trustItem}>
              <Feather name="refresh-cw" size={16} color="#444" />
              <Text style={styles.trustText}>Lifetime Exchange</Text>
            </View>
            <View style={styles.trustItem}>
              <Ionicons name="checkmark-circle-outline" size={18} color="#444" />
              <Text style={styles.trustText}>100% Certified</Text>
            </View>
            <View style={styles.trustItem}>
              <Feather name="truck" size={16} color="#444" />
              <Text style={styles.trustText}>Free & Secure</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* FIXED GREEN ACTION BUTTONS FOOTER */}
      <View style={styles.bottomStickyBar}>
        <TouchableOpacity 
          style={styles.cartSecondaryButton} 
          onPress={addToCartAPI}
          disabled={cartLoading || stockQuantity === 0} 
        >
          {cartLoading ? (
            <ActivityIndicator color="#0F5132" />
          ) : (
            <View style={styles.buttonInlineRow}>
              <Feather name="shopping-bag" size={18} color="#0F5132" style={{ marginRight: 8 }} />
              <Text style={styles.cartSecondaryButtonText}>ADD TO CART</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.buyPrimaryButton, stockQuantity === 0 && styles.disabledButton]} 
          onPress={buyNowAPI}
          disabled={buyLoading || stockQuantity === 0}
        >
          {buyLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <View style={styles.buttonInlineRow}>
              <Text style={styles.buyPrimaryButtonText}>BUY NOW</Text>
              <Ionicons name="arrow-forward" size={18} color="#fff" style={{ marginLeft: 8 }} />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* FULL-SCREEN ZOOM MEDIA MODAL */}
      <Modal visible={showModal} transparent animationType="fade" onRequestClose={() => setShowModal(false)}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.closeModalButton} onPress={() => setShowModal(false)}>
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
          <Image source={{ uri: imageURLs[activeIndex] }} style={styles.zoomedImage} resizeMode="contain" />
        </View>
      </Modal>

    </SafeAreaView>
  );
};

export default ProductScreen;

/* ---------------- PREMIUM THEME STYLES ---------------- */
const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#FFFFFF' 
  },
  loadingCenter: { 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F7F7F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  scrollContainer: {
    paddingBottom: 40
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
    backgroundColor: '#FDFBF7'
  },
  productImage: {
    width: width,
    height: 380,
    resizeMode: 'cover',
  },
  dotsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
  },
  dot: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 20,
    backgroundColor: '#B48A33',
  },
  inactiveDot: {
    width: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  purityBadge: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EFE6D4',
  },
  purityBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B48A33',
    marginLeft: 4,
    letterSpacing: 0.5
  },
  detailsContainer: {
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  productTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4
  },
  subSubtitle: {
    fontSize: 14,
    color: '#B48A33',
    fontWeight: '500',
    marginBottom: 16
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 24,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginRight: 2
  },
  offerPriceText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  originalPriceText: {
    fontSize: 16,
    color: '#999',
    textDecorationLine: 'line-through',
    marginLeft: 10,
  },
  discountText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2E7D32',
    marginLeft: 10,
    letterSpacing: 0.3
  },
  specGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FAF7F2',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#EFE5D3',
    marginBottom: 24
  },
  specBox: {
    flex: 1,
    alignItems: 'center',
  },
  specValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 6,
  },
  specLabel: {
    fontSize: 10,
    color: '#777',
    marginTop: 2,
    fontWeight: '500'
  },
  infoTableContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F9F9F9',
  },
  tableLabel: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  tableValue: {
    fontSize: 13,
    color: '#1A1A1A',
    fontWeight: '600',
    textAlign: 'right',
  },
  descriptionSection: {
    marginBottom: 24,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 1,
    marginBottom: 10
  },
  descriptionBody: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
    textAlign: 'justify'
  },
  hallmarkSection: {
    backgroundColor: '#F4EFE6',
    borderRadius: 10,
    padding: 14,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#B48A33',
  },
  hallmarkHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  hallmarkHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B48A33',
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  hallmarkBody: {
    fontSize: 12,
    color: '#655740',
    lineHeight: 18,
  },
  trustRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#EAEAEA',
    paddingVertical: 14,
    marginBottom: 20
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  trustText: {
    fontSize: 11,
    color: '#444',
    fontWeight: '600',
    marginLeft: 6
  },
  bottomStickyBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center'
  },
  cartSecondaryButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#0F5132', 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  cartSecondaryButtonText: {
    color: '#0F5132', 
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5
  },
  buyPrimaryButton: {
    flex: 1.2,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#0F5132', 
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0F5132',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3
  },
  disabledButton: {
    backgroundColor: '#A2BCAE',
    shadowOpacity: 0,
    elevation: 0,
  },
  buyPrimaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5
  },
  buttonInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  closeModalButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 20
  },
  zoomedImage: {
    width: width,
    height: width,
  }
});