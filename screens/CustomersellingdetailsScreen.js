// YourDetailsScreen.js
// FULL API CONNECTED SCREEN
// SINGLE FILE COMPLETE CODE

import React, {
  useState,
  useRef,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Animated,
  PanResponder,
  Alert,
  ActivityIndicator,
} from "react-native";

import {
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { Picker } from "@react-native-picker/picker";

export default function YourDetailsScreen({
  navigation,
  route,
}) {

  /////////////////////////////////////////////////////////////
  // PREVIOUS SCREEN DATA
  /////////////////////////////////////////////////////////////

  const category =
    route?.params?.category || "Chain";

  const purity =
    route?.params?.purity || "22k";

  const weight =
    route?.params?.weight || "0";

  const images =
    route?.params?.images || [];

  /////////////////////////////////////////////////////////////
  // STATES
  /////////////////////////////////////////////////////////////

  const [selectedDoc, setSelectedDoc] =
    useState("aadhaar");

  const [condition, setCondition] =
    useState("new");

  const [goldType, setGoldType] =
    useState("myself");

  const [fullName, setFullName] =
    useState("");

  const [phoneNumber, setPhoneNumber] =
    useState("");

  const [productName, setProductName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [aadhaarNumber, setAadhaarNumber] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  /////////////////////////////////////////////////////////////
  // SWIPE
  /////////////////////////////////////////////////////////////

  const swipe =
    useRef(new Animated.Value(0)).current;

  /////////////////////////////////////////////////////////////
  // API FUNCTION
  /////////////////////////////////////////////////////////////

  const submitSellerData = async () => {

    ///////////////////////////////////////////////////////////
    // VALIDATION
    ///////////////////////////////////////////////////////////

    if (!fullName) {
      Alert.alert(
        "Error",
        "Enter full name"
      );
      return;
    }

    if (!phoneNumber) {
      Alert.alert(
        "Error",
        "Enter phone number"
      );
      return;
    }

    if (!productName) {
      Alert.alert(
        "Error",
        "Enter product name"
      );
      return;
    }

    try {

      setLoading(true);

      /////////////////////////////////////////////////////////
      // FORM DATA
      /////////////////////////////////////////////////////////

      const formData = new FormData();

      /////////////////////////////////////////////////////////
      // API FIELDS
      /////////////////////////////////////////////////////////

      formData.append(
        "name",
        productName
      );

      formData.append(
        "category",
        category
      );

      formData.append(
        "weight",
        weight
      );

      formData.append(
        "purity",
        purity
      );

      formData.append(
        "condition",
        condition
      );

      formData.append(
        "price",
        price
      );

      /////////////////////////////////////////////////////////
      // DESCRIPTION CONNECTED
      /////////////////////////////////////////////////////////

      formData.append(
        "description",
        description
      );

      formData.append(
        "full_name",
        fullName
      );

      formData.append(
        "mobilenumber",
        phoneNumber
      );

      /////////////////////////////////////////////////////////
      // GOLD TYPE
      /////////////////////////////////////////////////////////

      formData.append(
        "typeofselling",
        goldType
      );

      /////////////////////////////////////////////////////////
      // MULTIPLE IMAGES
      /////////////////////////////////////////////////////////

      images.forEach((image, index) => {

        const filename =
          image.split("/").pop();

        const match =
          /\.(\w+)$/.exec(filename);

        const type = match
          ? `image/${match[1]}`
          : `image/jpeg`;

        formData.append("images", {
          uri: image,
          name:
            filename ||
            `image_${index}.jpg`,
          type,
        });

      });

      /////////////////////////////////////////////////////////
      // API CALL
      /////////////////////////////////////////////////////////

      const response = await fetch(
        "https://goldbackend-auyv.onrender.com/seller/add",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
          body: formData,
        }
      );

      const data = await response.json();

      console.log(
        "API RESPONSE:",
        data
      );

      /////////////////////////////////////////////////////////
      // SUCCESS
      /////////////////////////////////////////////////////////

      if (response.ok) {

        Alert.alert(
          "Success",
          "Seller details submitted successfully"
        );

        ///////////////////////////////////////////////////////
        // NAVIGATION
        ///////////////////////////////////////////////////////

        navigation.navigate(
          "ReviewScreen",
          {
            apiData: data,
          }
        );

      } else {

        Alert.alert(
          "Failed",
          data?.message ||
            "Something went wrong"
        );
      }

    } catch (error) {

      console.log("ERROR:", error);

      Alert.alert(
        "Error",
        "Network request failed"
      );

    } finally {

      setLoading(false);
    }
  };

  /////////////////////////////////////////////////////////////
  // SWIPE
  /////////////////////////////////////////////////////////////

  const panResponder = useRef(
    PanResponder.create({

      onMoveShouldSetPanResponder:
        () => true,

      onPanResponderMove: (
        _,
        gesture
      ) => {

        if (
          gesture.dx > 0 &&
          gesture.dx < 220
        ) {
          swipe.setValue(gesture.dx);
        }
      },

      onPanResponderRelease: (
        _,
        gesture
      ) => {

        if (gesture.dx > 180) {

          submitSellerData();

        }

        Animated.spring(swipe, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  /////////////////////////////////////////////////////////////
  // UI
  /////////////////////////////////////////////////////////////

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >

        {/* HEADER */}

        <View style={styles.header}>

          <TouchableOpacity
            onPress={() =>
              navigation.goBack()
            }
          >

            <Ionicons
              name="arrow-back"
              size={24}
              color="#00695C"
            />

          </TouchableOpacity>

          <View style={styles.headerCenter}>

            <Text style={styles.title}>
              Your Details
            </Text>

            <Text style={styles.subtitle}>
              Enter your details
            </Text>

          </View>

          <View style={{ width: 24 }} />

        </View>

        {/* FULL NAME */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Full Name
          </Text>

          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter Full Name"
            placeholderTextColor="#999"
            style={styles.input}
          />

        </View>

        {/* PHONE */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Phone Number
          </Text>

          <TextInput
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="+91 9876543210"
            keyboardType="phone-pad"
            placeholderTextColor="#999"
            style={styles.input}
          />

        </View>

        {/* PRODUCT NAME */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Product Name
          </Text>

          <TextInput
            value={productName}
            onChangeText={setProductName}
            placeholder="Gold Chain"
            placeholderTextColor="#999"
            style={styles.input}
          />

        </View>

        {/* DESCRIPTION */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Description
          </Text>

          <TextInput
            value={description}
            onChangeText={setDescription}
            multiline
            placeholder="Enter Description"
            placeholderTextColor="#999"
            style={styles.addressInput}
          />

        </View>

        {/* DOCUMENT */}

        <Text style={styles.label}>
          Verification Document
        </Text>

        <Text style={styles.smallText}>
          Add any one document
        </Text>

        {/* AADHAAR */}

        <TouchableOpacity
          style={styles.docCard}
          onPress={() =>
            setSelectedDoc("aadhaar")
          }
        >

          <View style={styles.radioOuter}>

            {selectedDoc ===
              "aadhaar" && (
              <View
                style={styles.radioInner}
              />
            )}

          </View>

          <View style={styles.docContent}>

            <MaterialCommunityIcons
              name="card-account-details"
              size={24}
              color="#FF9800"
            />

            <Text style={styles.docText}>
              Aadhaar Card
            </Text>

          </View>

        </TouchableOpacity>

        {/* PAN */}

        <TouchableOpacity
          style={styles.docCard}
          onPress={() =>
            setSelectedDoc("pan")
          }
        >

          <View style={styles.radioOuter}>

            {selectedDoc === "pan" && (
              <View
                style={styles.radioInner}
              />
            )}

          </View>

          <View style={styles.docContent}>

            <MaterialCommunityIcons
              name="card-text"
              size={24}
              color="#1565C0"
            />

            <Text style={styles.docText}>
              PAN Card
            </Text>

          </View>

        </TouchableOpacity>

        {/* AADHAAR NUMBER */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Aadhaar Number
          </Text>

          <TextInput
            value={aadhaarNumber}
            onChangeText={
              setAadhaarNumber
            }
            placeholder="1234 5678 9012"
            keyboardType="numeric"
            placeholderTextColor="#999"
            style={styles.input}
          />

        </View>

        {/* DROPDOWNS */}

        <View style={styles.row}>

          {/* CONDITION */}

          <View style={styles.dropdownWrapper}>

            <Text style={styles.label}>
              Condition
            </Text>

            <View style={styles.dropdownBox}>

              <Picker
                selectedValue={condition}
                onValueChange={(
                  itemValue
                ) =>
                  setCondition(itemValue)
                }
              >

                <Picker.Item
                  label="new"
                  value="new"
                />

                <Picker.Item
                  label="used"
                  value="used"
                />

                <Picker.Item
                  label="old"
                  value="old"
                />

              </Picker>

            </View>

          </View>

          {/* GOLD TYPE */}

          <View style={styles.dropdownWrapper}>

            <Text style={styles.label}>
              Gold Type
            </Text>

            <View style={styles.dropdownBox}>

              <Picker
                selectedValue={goldType}
                onValueChange={(
                  itemValue
                ) =>
                  setGoldType(itemValue)
                }
              >

                <Picker.Item
                  label="myself"
                  value="myself"
                />

                <Picker.Item
                  label="family"
                  value="family"
                />

                <Picker.Item
                  label="friend"
                  value="friend"
                />

              </Picker>

            </View>

          </View>

        </View>

        {/* PRICE */}

        <View style={styles.inputContainer}>

          <Text style={styles.label}>
            Enter Your Price
          </Text>

          <View style={styles.priceContainer}>

            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="₹ 1,62,450"
              keyboardType="numeric"
              style={styles.priceInput}
            />

            <View style={styles.estimateBox}>

              <Text style={styles.estimateText}>
                Estimated
              </Text>

            </View>

          </View>

        </View>

        {/* SECURITY */}

        <View style={styles.securityRow}>

          <Ionicons
            name="lock-closed-outline"
            size={16}
            color="#666"
          />

          <Text style={styles.securityText}>
            Your details are safe and secure.
          </Text>

        </View>

        {/* CONFIRM BUTTON */}

        <TouchableOpacity
          style={styles.confirmButton}
          onPress={submitSellerData}
          disabled={loading}
        >

          {loading ? (

            <ActivityIndicator
              color="#fff"
            />

          ) : (

            <Text
              style={
                styles.confirmButtonText
              }
            >
              Confirm & Continue
            </Text>

          )}

        </TouchableOpacity>

        {/* SWIPE BUTTON */}

        <View style={styles.swipeContainer}>

          <Text style={styles.swipeText}>
            Swipe to Continue
          </Text>

          <Animated.View
            style={[
              styles.swipeButton,
              {
                transform: [
                  {
                    translateX: swipe,
                  },
                ],
              },
            ]}
            {...panResponder.panHandlers}
          >

            <Ionicons
              name="arrow-forward"
              size={22}
              color="#fff"
            />

          </Animated.View>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

//////////////////////////////////////////////////////////////
// STYLES
//////////////////////////////////////////////////////////////

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    paddingHorizontal: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 18,
  },

  headerCenter: {
    flex: 1,
    alignItems: "center",
  },

  title: {
    fontSize: 21,
    fontWeight: "700",
    color: "#111",
  },

  subtitle: {
    fontSize: 11,
    color: "#777",
    marginTop: 3,
  },

  inputContainer: {
    marginBottom: 14,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 7,
    color: "#111",
  },

  input: {
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    paddingHorizontal: 14,
    fontSize: 13,
    color: "#111",
  },

  addressInput: {
    height: 90,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    paddingHorizontal: 14,
    paddingTop: 12,
    fontSize: 13,
    color: "#111",
    textAlignVertical: "top",
  },

  smallText: {
    fontSize: 10,
    color: "#777",
    marginBottom: 10,
  },

  docCard: {
    height: 60,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 10,
  },

  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#00897B",
    alignItems: "center",
    justifyContent: "center",
  },

  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#00897B",
  },

  docContent: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 12,
  },

  docText: {
    fontSize: 13,
    marginLeft: 10,
    color: "#111",
    fontWeight: "500",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  dropdownWrapper: {
    width: "48%",
  },

  dropdownBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    overflow: "hidden",
  },

  priceContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    overflow: "hidden",
  },

  priceInput: {
    flex: 1,
    height: 48,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#111",
  },

  estimateBox: {
    width: 90,
    backgroundColor: "#E5F3F1",
    alignItems: "center",
    justifyContent: "center",
  },

  estimateText: {
    color: "#00796B",
    fontSize: 12,
    fontWeight: "600",
  },

  securityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 28,
  },

  securityText: {
    marginLeft: 8,
    fontSize: 11,
    color: "#666",
  },

  confirmButton: {
    height: 55,
    backgroundColor: "#00796B",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
  },

  confirmButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  swipeContainer: {
    height: 60,
    backgroundColor: "#DDEDEA",
    borderRadius: 35,
    justifyContent: "center",
    paddingHorizontal: 6,
    marginBottom: 20,
  },

  swipeText: {
    position: "absolute",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "600",
    color: "#00796B",
  },

  swipeButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#00796B",
    alignItems: "center",
    justifyContent: "center",
  },

});
