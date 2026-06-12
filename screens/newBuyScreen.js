import React, {
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Dimensions,
  StatusBar,
  RefreshControl,
  Animated,
  Easing,
} from "react-native";

import Slider from "@react-native-community/slider";
import { Dropdown } from "react-native-element-dropdown";
import {
  Ionicons,
  Feather,
  FontAwesome5,
  MaterialIcons,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

//////////////////////////////////////////////////////////////
// DIMENSIONS
//////////////////////////////////////////////////////////////
const { width } = Dimensions.get("window");

//////////////////////////////////////////////////////////////
// DISTRICTS & STATES DATA
//////////////////////////////////////////////////////////////
const states = [
  { label: "Andhra Pradesh", value: "Andhra Pradesh" },
  { label: "Telangana", value: "Telangana" },
  { label: "Tamil Nadu", value: "Tamil Nadu" },
  { label: "Karnataka", value: "Karnataka" },
  { label: "Kerala", value: "Kerala" },
  { label: "Maharashtra", value: "Maharashtra" },
  { label: "Delhi", value: "Delhi" },
  { label: "Gujarat", value: "Gujarat" },
  { label: "Punjab", value: "Punjab" },
];

const districtData = {
  "Andhra Pradesh": [
    { label: "Vijayawada", value: "Vijayawada" },
    { label: "Visakhapatnam", value: "Visakhapatnam" },
    { label: "Kadapa", value: "Kadapa" },
    { label: "Kurnool", value: "Kurnool" },
    { label: "Guntur", value: "Guntur" },
    { label: "Chittoor", value: "Chittoor" },
  ],
  Telangana: [
    { label: "Hyderabad", value: "Hyderabad" },
    { label: "Warangal", value: "Warangal" },
    { label: "Khammam", value: "Khammam" },
  ],
  Karnataka: [
    { label: "Bangalore", value: "Bangalore" },
    { label: "Mysore", value: "Mysore" },
  ],
  Kerala: [
    { label: "Kochi", value: "Kochi" },
    { label: "Trivandrum", value: "Trivandrum" },
  ],
  Maharashtra: [
    { label: "Mumbai", value: "Mumbai" },
    { label: "Pune", value: "Pune" },
  ],
  Gujarat: [
    { label: "Ahmedabad", value: "Ahmedabad" },
    { label: "Surat", value: "Surat" },
  ],
  Delhi: [{ label: "New Delhi", value: "New Delhi" }],
};

const categories = ["All", "Bars", "Coins", "Jewelry", "Chains", "Rings", "Necklaces", "Bracelets"];

//////////////////////////////////////////////////////////////
// PRODUCT CARD COMPONENT (Handles its own press animations safely)
//////////////////////////////////////////////////////////////
const ProductCard = ({ item, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.96,
        duration: 120,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 120,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onPress(item);
    });
  };

  const imageSource = item.image
    ? { uri: item.image }
    : require("../assets/goldapp.jpg");

  return (
    <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity activeOpacity={0.9} onPress={animatePress}>
        <TouchableOpacity style={styles.wishlistBtn}>
          <Ionicons name="heart-outline" size={18} color="#777" />
        </TouchableOpacity>

        <Image source={imageSource} style={styles.productImage} />

        <View style={styles.tag}>
          <Text style={styles.tagText}>Bestseller</Text>
        </View>

        <Text numberOfLines={2} style={styles.productName}>
          {item.product_name || `Product ${item.product_id}`}
        </Text>

        <Text style={styles.productInfo}>Purity : {item.purity || "24K"}</Text>
        <Text style={styles.productInfo}>Weight : {item.weight ? `${item.weight}g` : "10g"}</Text>

        <Text style={styles.productPrice}>
          ₹{Number(item.price).toLocaleString("en-IN")}
        </Text>

        <View style={styles.locationRow}>
          <Ionicons name="location" size={12} color="#7C3AED" />
          <Text style={styles.locationText} numberOfLines={1}>
            {item.displayLocation}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buyBtn} onPress={() => onPress(item)}>
        <Text style={styles.buyBtnText}>Buy Now</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

//////////////////////////////////////////////////////////////
// MAIN SCREEN COMPONENT
//////////////////////////////////////////////////////////////
export default function BuyGoldScreen() {
  const navigation = useNavigation();

  const [products, setProducts] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedPurity, setSelectedPurity] = useState("All");
  const [selectedState, setSelectedState] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [districts, setDistricts] = useState([]);
  const [selectedSort, setSelectedSort] = useState("None");
  const [maxPrice, setMaxPrice] = useState(1000000);
  const [showFilters, setShowFilters] = useState(false);

  const inferCategoryFromTitle = (item) => {
    const name = item.product_name?.toLowerCase() || "";
    const catName = item.category_name?.toLowerCase() || "";

    if (name.includes("coin") || catName.includes("coin")) return "Coins";
    if (name.includes("bar") || catName.includes("bar")) return "Bars";
    if (name.includes("chain") || catName.includes("chain")) return "Chains";
    if (name.includes("ring") || catName.includes("ring")) return "Rings";
    if (name.includes("necklace") || catName.includes("necklace")) return "Necklaces";
    if (name.includes("bracelet") || catName.includes("bracelet")) return "Bracelets";

    return item.category_name || "Jewelry";
  };

  //////////////////////////////////////////////////////////////
  // FETCH PRODUCTS FROM GET ALL API
  //////////////////////////////////////////////////////////////
  const fetchProducts = async () => {
    try {
      setError(null);
      const response = await fetch("https://goldbackend-auyv.onrender.com/products/all");
      if (!response.ok) throw new Error("Server error occurred.");
      
      const data = await response.json();

      const mappedData = data.map((item) => {
        // Fallback to district/state logic from your API response structure
        let locationString = "Hyderabad";
        if (item.district && item.state) {
          locationString = `${item.district}, ${item.state}`;
        } else if (item.product_place) {
          locationString = item.product_place;
        }

        return {
          ...item,
          id: String(item.id),
          category: inferCategoryFromTitle(item),
          image: item.product_images?.[0] || null,
          price: item.offer_price || item.original_price || "0",
          displayLocation: locationString,
        };
      });

      setProducts(mappedData);
      setFilteredData(mappedData);
    } catch (err) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [search, selectedType, selectedPurity, selectedState, selectedDistrict, selectedSort, maxPrice, products]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts();
  }, []);

  //////////////////////////////////////////////////////////////
  // FILTER ENGINE
  //////////////////////////////////////////////////////////////
  const filterProducts = () => {
    let data = [...products];

    // Search Filter
    if (search) {
      data = data.filter((item) =>
        item.product_name?.toLowerCase().includes(search.toLowerCase()) ||
        item.product_id?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category Type Filter
    if (selectedType !== "All") {
      data = data.filter(
        (item) => item.category?.toLowerCase() === selectedType.toLowerCase()
      );
    }

    // Purity Filter
    if (selectedPurity !== "All") {
      data = data.filter(
        (item) => (item.purity || "24K").toLowerCase() === selectedPurity.toLowerCase()
      );
    }

    // State Filter
    if (selectedState) {
      data = data.filter((item) =>
        item.state?.toLowerCase() === selectedState.toLowerCase()
      );
    }

    // District Filter
    if (selectedDistrict) {
      data = data.filter((item) =>
        item.district?.toLowerCase() === selectedDistrict.toLowerCase()
      );
    }

    // Max Price Filter
    data = data.filter((item) => Number(item.price) <= maxPrice);

    // Sorting Engine
    if (selectedSort === "low") {
      data.sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (selectedSort === "high") {
      data.sort((a, b) => Number(b.price) - Number(a.price));
    }

    setFilteredData(data);
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedType("All");
    setSelectedPurity("All");
    setSelectedState(null);
    setSelectedDistrict(null);
    setDistricts([]);
    setSelectedSort("None");
    setMaxPrice(1000000);
    setFilteredData(products);
  };

  //////////////////////////////////////////////////////////////
  // ROUTING NAVIGATION TO GET-BY-ID
  //////////////////////////////////////////////////////////////
  const handleProductPress = (item) => {
    // Passes the id forward to your single detail screen view router.
    // Inside ProductScreen you can call: await fetch(`https://goldbackend-auyv.onrender.com/products/${route.params.id}`)
    navigation.navigate("Product", { id: item.id, initialData: item });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#F7F8FA" barStyle="dark-content" />

      {/* SEARCH ELEMENTBAR */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#777" />
        <TextInput
          placeholder="Search gold products..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
        <TouchableOpacity onPress={() => setShowFilters(!showFilters)}>
          <Feather name="sliders" size={20} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#7C3AED"]} />
        }
      >
        <Text style={styles.breadcrumb}>Home {" > "} Buy Gold</Text>

        <View style={styles.headerRow}>
          <View>
            <Text style={styles.heading}>Buy Gold</Text>
            <Text style={styles.subHeading}>Invest in certified premium gold</Text>
          </View>

          <View style={styles.headerIcons}>
            <View style={styles.iconBox}>
              <MaterialIcons name="verified-user" size={16} color="#7C3AED" />
              <Text style={styles.iconText}>Hallmarked</Text>
            </View>
            <View style={styles.iconBox}>
              <Ionicons name="shield-checkmark" size={16} color="#7C3AED" />
              <Text style={styles.iconText}>BIS Certified</Text>
            </View>
          </View>
        </View>

        {/* PRICE BAR BANNER */}
        <View style={styles.goldCard}>
          <View style={{ flexDirection: "row" }}>
            <View style={styles.goldIcon}>
              <FontAwesome5 name="coins" size={26} color="#EAB308" />
            </View>
            <View style={{ marginLeft: 14 }}>
              <Text style={styles.goldRateLabel}>Today's Gold Rate</Text>
              <Text style={styles.goldPrice}>
                ₹7,178<Text style={styles.gramText}> / gram</Text>
              </Text>
              <Text style={styles.upText}>↑ +1.2%</Text>
            </View>
          </View>
        </View>

        {/* SORT / FILTER ACTION HEADERS */}
        <View style={styles.filterTopRow}>
          <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilters(!showFilters)}>
            <Feather name="sliders" size={16} color="#7C3AED" />
            <Text style={styles.filterBtnText}>
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Text>
          </TouchableOpacity>

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <TouchableOpacity 
              style={[styles.miniSortBtn, selectedSort === 'low' && styles.miniSortActive]} 
              onPress={() => setSelectedSort(selectedSort === 'low' ? 'None' : 'low')}
            >
              <FontAwesome5 name="sort-amount-down-alt" size={12} color={selectedSort === 'low' ? '#fff' : '#7C3AED'} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.miniSortBtn, {marginLeft: 6}, selectedSort === 'high' && styles.miniSortActive]} 
              onPress={() => setSelectedSort(selectedSort === 'high' ? 'None' : 'high')}
            >
              <FontAwesome5 name="sort-amount-up" size={12} color={selectedSort === 'high' ? '#fff' : '#7C3AED'} />
            </TouchableOpacity>
            <Text style={[styles.productCount, {marginLeft: 10}]}>{filteredData.length} Items</Text>
          </View>
        </View>

        {/* DROPDOWN FILTER SHEET COLLAPSIBLE */}
        {showFilters && (
          <View style={styles.filterBox}>
            <Text style={styles.filterHeading}>Filters</Text>

            <Text style={styles.filterLabel}>Select State</Text>
            <Dropdown
              style={styles.dropdown}
              data={states}
              search
              labelField="label"
              valueField="value"
              placeholder="Choose State"
              value={selectedState}
              onChange={(item) => {
                setSelectedState(item.value);
                setDistricts(districtData[item.value] || []);
                setSelectedDistrict(null);
              }}
            />

            <Text style={styles.filterLabel}>Select District</Text>
            <Dropdown
              style={styles.dropdown}
              data={districts}
              search
              labelField="label"
              valueField="value"
              placeholder="Choose District"
              value={selectedDistrict}
              onChange={(item) => setSelectedDistrict(item.value)}
            />

            <Text style={styles.filterLabel}>Product Type</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {categories.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.typeBtn, selectedType === item && styles.activeTypeBtn]}
                  onPress={() => setSelectedType(item)}
                >
                  <Text style={[styles.typeText, selectedType === item && styles.activeTypeText]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.filterLabel}>Purity</Text>
            <View style={styles.purityRow}>
              {["All", "24k", "22k", "18k"].map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.purityBtn, selectedPurity.toLowerCase() === item.toLowerCase() && styles.activePurityBtn]}
                  onPress={() => setSelectedPurity(item)}
                >
                  <Text style={[styles.purityText, selectedPurity.toLowerCase() === item.toLowerCase() && styles.activePurityText]}>
                    {item.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterLabel}>Price Range</Text>
            <Text style={styles.priceText}>₹0 - ₹{maxPrice.toLocaleString("en-IN")}</Text>
            <Slider
              minimumValue={0}
              maximumValue={1000000}
              step={1000}
              value={maxPrice}
              minimumTrackTintColor="#7C3AED"
              maximumTrackTintColor="#ddd"
              thumbTintColor="#7C3AED"
              onValueChange={(value) => setMaxPrice(value)}
            />

            <View style={styles.filterButtonsRow}>
              <TouchableOpacity style={styles.resetBtn} onPress={resetFilters}>
                <Text style={styles.resetBtnText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.searchBtn} onPress={filterProducts}>
                <Text style={styles.searchBtnText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* CONTAINER INJECT LIST VIEW */}
        {loading ? (
          <ActivityIndicator size="large" color="#7C3AED" style={{ marginTop: 40 }} />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <FlatList
            data={filteredData}
            renderItem={({ item }) => <ProductCard item={item} onPress={handleProductPress} />}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            contentContainerStyle={{ paddingBottom: 40, marginTop: 18 }}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

//////////////////////////////////////////////////////////////
// STYLES
//////////////////////////////////////////////////////////////
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F8FA", paddingHorizontal: 12, paddingTop: 50 },
  searchBar: { height: 52, backgroundColor: "#fff", borderRadius: 16, flexDirection: "row", alignItems: "center", paddingHorizontal: 14, marginBottom: 14, elevation: 2 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: "#111" },
  breadcrumb: { color: "#777", fontSize: 12, marginBottom: 10 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  heading: { fontSize: 28, fontWeight: "800", color: "#111" },
  subHeading: { color: "#777", marginTop: 4, fontSize: 13 },
  headerIcons: { alignItems: "flex-end" },
  iconBox: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  iconText: { fontSize: 11, marginLeft: 5, color: "#555", fontWeight: "600" },
  goldCard: { backgroundColor: "#FFF7E8", borderRadius: 20, padding: 18, marginTop: 18 },
  goldIcon: { width: 56, height: 56, borderRadius: 18, backgroundColor: "#fff", justifyContent: "center", alignItems: "center" },
  goldRateLabel: { color: "#666", fontSize: 12 },
  goldPrice: { fontSize: 26, fontWeight: "800", color: "#111", marginTop: 5 },
  gramText: { fontSize: 13, color: "#666" },
  upText: { color: "green", fontSize: 12, marginTop: 3, fontWeight: "700" },
  filterTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 18 },
  filterBtn: { backgroundColor: "#fff", flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14 },
  filterBtnText: { marginLeft: 8, color: "#7C3AED", fontSize: 13, fontWeight: "700" },
  miniSortBtn: { backgroundColor: '#fff', padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#eee' },
  miniSortActive: { backgroundColor: '#7C3AED', borderColor: '#7C3AED' },
  productCount: { fontSize: 13, fontWeight: "700", color: "#111" },
  filterBox: { backgroundColor: "#fff", borderRadius: 20, padding: 16, marginTop: 14 },
  filterHeading: { fontSize: 18, fontWeight: "800", color: "#111" },
  filterLabel: { fontSize: 13, fontWeight: "700", marginBottom: 8, marginTop: 14, color: "#444" },
  dropdown: { height: 52, borderWidth: 1, borderColor: "#eee", borderRadius: 14, paddingHorizontal: 12 },
  typeBtn: { backgroundColor: "#F3F4F6", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, marginRight: 8, marginTop: 5 },
  activeTypeBtn: { backgroundColor: "#7C3AED" },
  typeText: { fontSize: 12, fontWeight: "700", color: "#444" },
  activeTypeText: { color: "#fff" },
  purityRow: { flexDirection: "row", flexWrap: "wrap" },
  purityBtn: { backgroundColor: "#F3F4F6", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, marginRight: 8, marginTop: 5 },
  activePurityBtn: { backgroundColor: "#7C3AED" },
  purityText: { fontSize: 12, fontWeight: "700", color: "#444" },
  activePurityText: { color: "#fff" },
  priceText: { color: "#7C3AED", fontWeight: "700", fontSize: 13, marginBottom: 10 },
  filterButtonsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  resetBtn: { flex: 1, backgroundColor: "#F3F4F6", height: 50, borderRadius: 14, justifyContent: "center", alignItems: "center", marginRight: 10 },
  resetBtnText: { color: "#111", fontSize: 14, fontWeight: "700" },
  searchBtn: { flex: 1, backgroundColor: "#7C3AED", height: 50, borderRadius: 14, justifyContent: "center", alignItems: "center" },
  searchBtnText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  card: { width: "48%", backgroundColor: "#fff", borderRadius: 20, padding: 12, marginBottom: 18, elevation: 3 },
  wishlistBtn: { position: "absolute", top: 10, right: 10, zIndex: 10 },
  productImage: { width: "100%", height: 130, borderRadius: 14, marginTop: 8, resizeMode: "contain" },
  tag: { backgroundColor: "#FEF3C7", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, alignSelf: "flex-start", marginTop: 10 },
  tagText: { fontSize: 10, fontWeight: "700", color: "#B45309" },
  productName: { fontSize: 14, fontWeight: "700", color: "#111", marginTop: 8 },
  productInfo: { fontSize: 11, color: "#777", marginTop: 4 },
  productPrice: { fontSize: 18, fontWeight: "800", color: "#111", marginTop: 8 },
  locationRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  locationText: { fontSize: 10, marginLeft: 4, color: "#666", flex: 1 },
  buyBtn: { backgroundColor: "#7C3AED", height: 42, borderRadius: 12, justifyContent: "center", alignItems: "center", marginTop: 12 },
  buyBtnText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  errorText: { color: "red", textAlign: "center", marginTop: 30, fontWeight: "700" },
});