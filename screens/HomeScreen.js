// HomeScreen.js
// Expo Packages Required:
// npm install @expo/vector-icons expo-linear-gradient

import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
  ScrollView,
  Animated,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
  Modal,
  Alert,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
  Feather,
} from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Dropdown Picker Modals Visibility
  const [statePickerVisible, setStatePickerVisible] = useState(false);
  const [districtPickerVisible, setDistrictPickerVisible] = useState(false);

  const filterHeight = useRef(new Animated.Value(0)).current;

  // Static Local Configurations
  const states = ["Telangana", "Andhra Pradesh", "karnataka", "California"];

  const districts = {
    Telangana: ["Hyderabad", "Warangal", "Karimnagar"],
    "Andhra Pradesh": ["Kadapa", "Kurnool", "Anantapur", "Chittoor"],
    karnataka: ["Mysore", "marthalli", "ballery"],
    California: ["los"]
  };

  const categories = [
    { name: "Jewellery", img: "https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "Necklace", img: "https://images.pexels.com/photos/2849743/pexels-photo-2849743.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "Earrings", img: "https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "Rings", img: "https://images.pexels.com/photos/1395306/pexels-photo-1395306.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "Bracelets", img: "https://images.pexels.com/photos/2602339/pexels-photo-2602339.jpeg?auto=compress&cs=tinysrgb&w=150" },
    { name: "Coins", img: "https://images.pexels.com/photos/106152/gold-coins-bars-bullion-monetary-106152.jpeg?auto=compress&cs=tinysrgb&w=150" },
  ];

  // API Products State Storage
  const [masterProducts, setMasterProducts] = useState([]);
  const [products, setProducts] = useState([]);

  // Fetch API Live Data Module
  const fetchProductsData = async (isInitialLoad = true) => {
    if (isInitialLoad) setLoading(true);
    try {
      const response = await fetch("https://goldbackend-auyv.onrender.com/products/all");
      if (!response.ok) {
        throw new Error("Failed to capture updated marketplace options.");
      }
      const data = await response.json();
      setMasterProducts(data);
      setProducts(data);
    } catch (error) {
      Alert.alert("Network Error", error?.message || "Could not sync backend data.");
    } finally {
      if (isInitialLoad) setLoading(false);
    }
  };

  // Mount API lifecycle tracking configuration hooks
  useEffect(() => {
    fetchProductsData(true);
  }, []);

  const toggleFilter = () => {
    if (showFilter) {
      Animated.timing(filterHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(filterHeight, {
        toValue: 220,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
    setShowFilter(!showFilter);
  };

  const applyFilter = () => {
    setLoading(true);
    setTimeout(() => {
      let filtered = masterProducts;

      if (selectedState) {
        filtered = filtered.filter((item) => item.state?.toLowerCase() === selectedState.toLowerCase());
      }

      if (selectedDistrict) {
        filtered = filtered.filter((item) => item.district?.toLowerCase() === selectedDistrict.toLowerCase());
      }

      setProducts(filtered);
      setLoading(false);

      Animated.timing(filterHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();

      setShowFilter(false);
    }, 600);
  };

  const resetFilter = () => {
    setSelectedState("");
    setSelectedDistrict("");
    setProducts(masterProducts);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setSelectedState("");
    setSelectedDistrict("");
    setSearchText("");
    await fetchProductsData(false);
    setRefreshing(false);
  };

  const filteredProducts = products.filter((item) =>
    item.product_name?.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderProduct = ({ item }) => {
    // Dynamic image parser with safe fallback checks
    const hasImage = item.product_images && item.product_images.length > 0;
    const productImageURI = hasImage ? item.product_images[0] : "https://via.placeholder.com/150";

    return (
      <View style={styles.productCard}>
        <Image source={{ uri: productImageURI }} style={styles.productImage} />

        {item.purity && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.purity}</Text>
          </View>
        )}

        <Text numberOfLines={1} style={styles.productName}>
          {item.product_name}
        </Text>

        <Text style={styles.location} numberOfLines={1}>
          {item.state || "N/A"}, {item.district || "N/A"}
        </Text>

        <Text style={styles.price}>₹{parseFloat(item.offer_price).toLocaleString('en-IN')}</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.buyBtn}>
            <Text style={styles.buyTxt}>Buy Now</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.detailBtn}>
            <Text style={styles.detailTxt}>Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#5D3FD3" />
        </View>
      )}

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 90 }}
        columnWrapperStyle={styles.rowLayout}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <>
            {/* HEADER WITH ASSET LOGO IMAGE */}
            <View style={styles.header}>
              <View style={styles.brandRow}>
                <View style={styles.logoCircle}>
                  <Image 
                    source={require("../assets/goldapp.jpg")} 
                    style={styles.logoImage} 
                  />
                </View>
                <View style={{ marginLeft: 10 }}>
                  <Text style={styles.logoTextSub}>GBuyer</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.locationCard}>
                <Ionicons name="location" size={22} color="#5D3FD3" />
                <View style={{ marginLeft: 10 }}>
                  <Text style={styles.locationTitle}>Hyderabad</Text>
                  <Text style={styles.locationSub}>Using your location</Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* SEARCH */}
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={22} color="#777" />
              <TextInput
                placeholder="Search gold products..."
                style={styles.searchInput}
                value={searchText}
                onChangeText={setSearchText}
              />
              <TouchableOpacity onPress={toggleFilter}>
                <Feather name="sliders" size={22} color="#5D3FD3" />
              </TouchableOpacity>
            </View>

            {/* ACCORDION FILTER DRAWERS */}
            <Animated.View style={[styles.filterContainer, { height: filterHeight }]}>
              <View style={{ padding: 5 }}>
                <Text style={styles.filterTitle}>Select Location Hierarchy</Text>
                
                {/* State Custom Dropdown Button */}
                <TouchableOpacity 
                  style={styles.dropdownSelector} 
                  onPress={() => setStatePickerVisible(true)}
                >
                  <Text style={[styles.dropdownSelectorText, !selectedState && { color: "#aaa" }]}>
                    {selectedState || "Choose State..."}
                  </Text>
                  <Ionicons name="chevron-down" size={18} color="#5D3FD3" />
                </TouchableOpacity>

                {/* District Custom Dropdown Button */}
                <TouchableOpacity 
                  style={[styles.dropdownSelector, !selectedState && styles.disabledDropdown]} 
                  disabled={!selectedState}
                  onPress={() => setDistrictPickerVisible(true)}
                >
                  <Text style={[styles.dropdownSelectorText, (!selectedDistrict || !selectedState) && { color: "#aaa" }]}>
                    {selectedState ? (selectedDistrict || "Choose District...") : "Select a state first"}
                  </Text>
                  <Ionicons name="chevron-down" size={18} color={selectedState ? "#5D3FD3" : "#aaa"} />
                </TouchableOpacity>

                <View style={styles.filterButtons}>
                  <TouchableOpacity style={styles.searchBtn} onPress={applyFilter}>
                    <Text style={styles.btnText}>Apply Filter</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.resetBtn} onPress={resetFilter}>
                    <Text style={styles.btnText}>Reset</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>

            {/* BANNER */}
            <LinearGradient colors={["#12001F", "#2D004D"]} style={styles.banner}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bannerTitle}>Crafted for You,</Text>
                <Text style={styles.bannerTitle}>Priced for Today</Text>
                <TouchableOpacity style={styles.exploreBtn}>
                  <Text style={styles.exploreTxt}>Explore</Text>
                </TouchableOpacity>
              </View>
              <FontAwesome5 name="gem" size={80} color="#D4AF37" />
            </LinearGradient>

            {/* BUY / SELL CARDS */}
            <View style={styles.buySellRow}>
              <TouchableOpacity
                style={styles.buySellCard}
                onPress={() => navigation?.navigate("BuyGold")}
              >
                <FontAwesome5 name="coins" size={30} color="#D4AF37" />
                <Text style={styles.buySellText}>Buy Gold</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.buySellCard}
                onPress={() => navigation?.navigate("SellGold")}
              >
                <MaterialIcons name="sell" size={30} color="#f5300e" />
                <Text style={styles.buySellText}>Sell Gold</Text>
              </TouchableOpacity>
            </View>

            {/* GOLD RATE CARD */}
            <LinearGradient colors={["#D4AF37", "#F4C430"]} style={styles.rateCard}>
              <Text style={styles.rateTitle}>Today's Gold Rate</Text>
              <Text style={styles.rateValue}>₹7,178 / gram</Text>
              <Text style={styles.rateSub}>Updated Recently</Text>
            </LinearGradient>

            {/* CATEGORIES HORIZONTAL VIEW */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoriesContainer}
            >
              {categories.map((item) => (
                <TouchableOpacity key={item.name} style={styles.categoryCardElement}>
                  <View style={styles.categoryImageContainer}>
                    <Image source={{ uri: item.img }} style={styles.categoryImage} />
                  </View>
                  <Text style={styles.categoryText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* TRUST & BENEFITS SECTION */}
            <Text style={styles.sectionTitle}>Trust & Benefits</Text>
            <View style={styles.grid}>
              <View style={styles.benefitCard}>
                <Ionicons name="shield-checkmark" size={26} color="#D4AF37" />
                <Text style={styles.cardTitle}>Hallmarked</Text>
                <Text style={styles.cardSub}>100% Hallmarked</Text>
                <Text style={styles.cardSub}>BIS Certified</Text>
              </View>

              <View style={styles.benefitCard}>
                <Ionicons name="car" size={26} color="#D4AF37" />
                <Text style={styles.cardTitle}>Secure Delivery</Text>
                <Text style={styles.cardSub}>Secure & Insured</Text>
                <Text style={styles.cardSub}>Safe Delivery</Text>
              </View>

              <View style={styles.benefitCard}>
                <Ionicons name="refresh-circle" size={26} color="#D4AF37" />
                <Text style={styles.cardTitle}>Easy Returns</Text>
                <Text style={styles.cardSub}>Easy Returns</Text>
                <Text style={styles.cardSub}>7 Days Return</Text>
              </View>

              <View style={styles.benefitCard}>
                <Ionicons name="stats-chart" size={26} color="#D4AF37" />
                <Text style={styles.cardTitle}>Live Gold Rate</Text>
                <Text style={styles.cardSub}>Updated 24K Price</Text>
              </View>
            </View>

            {/* PRODUCT GRID HEADER */}
            <Text style={styles.sectionTitle}>Gold Jewellery For You</Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={80} color="#ccc" />
            <Text style={styles.emptyText}>No Products Found</Text>
          </View>
        }
        ListFooterComponent={
          <>
            {/* DELIVERY & SECURITY SECTION RENDERED CORRECTLY AFTER PRODUCTS */}
            <Text style={styles.sectionTitle}>Delivery & Security</Text>
            <View style={[styles.grid, { marginBottom: 30 }]}>
              <View style={styles.benefitCard}>
                <Ionicons name="car" size={26} color="#D4AF37" />
                <Text style={styles.cardTitle}>Free Delivery</Text>
                <Text style={styles.cardSub}>Across India</Text>
              </View>

              <View style={styles.benefitCard}>
                <Ionicons name="lock-closed" size={26} color="#D4AF37" />
                <Text style={styles.cardTitle}>Secure Payment</Text>
                <Text style={styles.cardSub}>100% Safe & Secure</Text>
              </View>

              <View style={styles.benefitCard}>
                <MaterialIcons name="verified" size={26} color="#D4AF37" />
                <Text style={styles.cardTitle}>Buyback Guarantee</Text>
                <Text style={styles.cardSub}>Best Value Promise</Text>
              </View>

              <View style={styles.benefitCard}>
                <FontAwesome5 name="certificate" size={24} color="#D4AF37" />
                <Text style={styles.cardTitle}>Certified Jewellery</Text>
                <Text style={styles.cardSub}>100% BIS Hallmarked</Text>
              </View>
            </View>
          </>
        }
      />

      {/* STATE PICKER MODAL */}
      <Modal visible={statePickerVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalHeaderTitle}>Select State</Text>
            <ScrollView>
              {states.map((state) => (
                <TouchableOpacity
                  key={state}
                  style={[styles.modalItem, selectedState === state && styles.modalItemSelected]}
                  onPress={() => {
                    setSelectedState(state);
                    setSelectedDistrict(""); 
                    setStatePickerVisible(false);
                  }}
                >
                  <Text style={[styles.modalItemText, selectedState === state && styles.modalItemTextSelected]}>
                    {state}
                  </Text>
                  {selectedState === state && <Ionicons name="checkmark-circle" size={20} color="#5D3FD3" />}
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity style={styles.closeModalBtn} onPress={() => setStatePickerVisible(false)}>
              <Text style={styles.closeModalBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* DISTRICT PICKER MODAL */}
      <Modal visible={districtPickerVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalHeaderTitle}>Select District</Text>
            <ScrollView>
              {(districts[selectedState] || []).map((district) => (
                <TouchableOpacity
                  key={district}
                  style={[styles.modalItem, selectedDistrict === district && styles.modalItemSelected]}
                  onPress={() => {
                    setSelectedDistrict(district);
                    setDistrictPickerVisible(false);
                  }}
                >
                  <Text style={[styles.modalItemText, selectedDistrict === district && styles.modalItemTextSelected]}>
                    {district}
                  </Text>
                  {selectedDistrict === district && <Ionicons name="checkmark-circle" size={20} color="#5D3FD3" />}
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity style={styles.closeModalBtn} onPress={() => setDistrictPickerVisible(false)}>
              <Text style={styles.closeModalBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    alignItems: "center",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: "hidden", 
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  logoImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover", 
  },
  logoTextSub: {
    color: "#666",
    fontSize: 12,
    fontWeight: "600",
  },
  locationCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  locationTitle: {
    fontWeight: "700",
    color: "#333",
  },
  locationSub: {
    fontSize: 11,
    color: "#777",
  },
  searchContainer: {
    marginHorizontal: 15,
    backgroundColor: "#fff",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 15,
  },
  filterContainer: {
    overflow: "hidden",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    borderRadius: 15,
    marginBottom: 15,
    paddingHorizontal: 10,
    elevation: 1,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginHorizontal: 5,
    marginTop: 8,
    marginBottom: 10,
    color: "#5D3FD3",
  },
  dropdownSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F1F3F6",
    padding: 12,
    borderRadius: 10,
    marginHorizontal: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  disabledDropdown: {
    backgroundColor: "#EAEAEA",
    borderColor: "#DCDCDC",
  },
  dropdownSelectorText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  filterButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
    paddingHorizontal: 5,
  },
  searchBtn: {
    backgroundColor: "#5D3FD3",
    padding: 12,
    borderRadius: 12,
    width: "48%",
  },
  resetBtn: {
    backgroundColor: "#666",
    padding: 12,
    borderRadius: 12,
    width: "48%",
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  banner: {
    margin: 15,
    borderRadius: 25,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  exploreBtn: {
    marginTop: 15,
    backgroundColor: "#D4AF37",
    padding: 10,
    borderRadius: 12,
    width: 110,
  },
  exploreTxt: {
    textAlign: "center",
    fontWeight: "700",
    color: "#12001F",
  },
  buySellRow: {
    flexDirection: "row",
    paddingHorizontal: 15,
    justifyContent: "space-between",
    marginBottom: 5,
  },
  buySellCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  buySellText: {
    marginTop: 10,
    fontWeight: "700",
    color: "#333",
  },
  rateCard: {
    margin: 15,
    borderRadius: 20,
    padding: 20,
  },
  rateTitle: {
    fontWeight: "700",
    color: "#12001F",
    fontSize: 15,
  },
  rateValue: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 5,
    color: "#12001F",
  },
  rateSub: {
    fontSize: 12,
    color: "#444",
  },
  categoriesContainer: {
    paddingLeft: 10,
    marginVertical: 15,
  },
  categoryCardElement: {
    alignItems: "center",
    marginRight: 18,
    width: 75,
  },
  categoryImageContainer: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  categoryText: {
    color: "#444",
    fontWeight: "600",
    fontSize: 12,
    marginTop: 8,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 15,
    color: "#12001F",
  },
  rowLayout: {
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  productCard: {
    backgroundColor: "#fff",
    width: width / 2 - 18,
    marginVertical: 6,
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  productImage: {
    width: "100%",
    height: 130,
    borderRadius: 15,
  },
  badge: {
    position: "absolute",
    top: 15,
    left: 15,
    backgroundColor: "#D4AF37",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 11,
  },
  productName: {
    marginTop: 10,
    fontWeight: "700",
    fontSize: 14,
    color: "#333",
  },
  location: {
    color: "#777",
    fontSize: 12,
    marginVertical: 3,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#5D3FD3",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  buyBtn: {
    backgroundColor: "#5D3FD3",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    flex: 0.48,
  },
  detailBtn: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#D4AF37",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    flex: 0.48,
  },
  buyTxt: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  detailTxt: {
    color: "#D4AF37",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 10,
    justifyContent: "space-between",
    marginBottom: 5,
  },
  benefitCard: {
    backgroundColor: "#fff",
    width: width / 2 - 18,
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardTitle: {
    fontWeight: "700",
    fontSize: 14,
    color: "#333",
    marginTop: 8,
    marginBottom: 4,
  },
  cardSub: {
    fontSize: 11,
    color: "#777",
    lineHeight: 15,
  },
  loader: {
    position: "absolute",
    zIndex: 999,
    backgroundColor: "rgba(0,0,0,0.3)",
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#888",
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    maxHeight: "50%",
  },
  modalHeaderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#12001F",
    marginBottom: 15,
    textAlign: "center",
  },
  modalItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#F0F0F0",
    paddingHorizontal: 10,
  },
  modalItemSelected: {
    backgroundColor: "#F5F3FF",
    borderRadius: 10,
  },
  modalItemText: {
    fontSize: 15,
    color: "#333",
  },
  modalItemTextSelected: {
    color: "#5D3FD3",
    fontWeight: "600",
  },
  closeModalBtn: {
    marginTop: 15,
    backgroundColor: "#666",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  closeModalBtnText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "700",
  },
});