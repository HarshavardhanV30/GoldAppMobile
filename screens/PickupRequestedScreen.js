// PickupSuccessScreen.js
// FULL CORRECT CODE
// API RESPONSE ORDER DETAILS SCREEN

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";

import {
  Ionicons,
  Feather,
} from "@expo/vector-icons";

export default function PickupSuccessScreen({
  navigation,
  route,
}) {

  /////////////////////////////////////////////////////////////
  // API RESPONSE
  /////////////////////////////////////////////////////////////

  const apiData =
    route?.params?.apiData?.data;

  /////////////////////////////////////////////////////////////
  // API VALUES
  /////////////////////////////////////////////////////////////

  const orderId =
    apiData?.id || "N/A";

  const productName =
    apiData?.name || "Goldchain";

  const category =
    apiData?.category || "Chain";

  const price =
    apiData?.price || "0";

  const image =
    apiData?.images?.[0] || "";

  const createdAt =
    apiData?.created_at || "";

  /////////////////////////////////////////////////////////////
  // DATE FORMAT
  /////////////////////////////////////////////////////////////

  const dateObject =
    createdAt
      ? new Date(createdAt)
      : new Date();

  const orderDate =
    dateObject.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );

  /////////////////////////////////////////////////////////////
  // UI
  /////////////////////////////////////////////////////////////

  return (

    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F7FA"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >

        {/* HEADER */}

        <View style={styles.header}>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              navigation.goBack()
            }
          >

            <Ionicons
              name="arrow-back"
              size={22}
              color="#00796B"
            />

          </TouchableOpacity>

        </View>

        {/* SUCCESS */}

        <View style={styles.successContainer}>

          <View style={styles.iconCircle}>

            <Feather
              name="check"
              size={45}
              color="#fff"
            />

          </View>

          <Text style={styles.successTitle}>
            Order Successful
          </Text>

          <Text style={styles.successSubTitle}>
            Your gold selling request
            submitted successfully
          </Text>

        </View>

        {/* PRODUCT CARD */}

        <View style={styles.productCard}>

          <Image
            source={{
              uri: image,
            }}
            style={styles.productImage}
          />

          <View style={styles.productInfo}>

            <Text style={styles.productName}>
              {productName}
            </Text>

            <Text style={styles.productCategory}>
              {category}
            </Text>

            <Text style={styles.productPrice}>
              ₹ {price}
            </Text>

          </View>

        </View>

        {/* ORDER DETAILS */}

        <View style={styles.detailsCard}>

          <Text style={styles.detailsTitle}>
            Order Details
          </Text>

          {/* ORDER ID */}

          <View style={styles.row}>

            <Text style={styles.label}>
              Order ID
            </Text>

            <Text style={styles.value}>
              #{orderId}
            </Text>

          </View>

          <View style={styles.divider} />

          {/* PRODUCT NAME */}

          <View style={styles.row}>

            <Text style={styles.label}>
              Product Name
            </Text>

            <Text style={styles.value}>
              {productName}
            </Text>

          </View>

          <View style={styles.divider} />

          {/* CATEGORY */}

          <View style={styles.row}>

            <Text style={styles.label}>
              Category
            </Text>

            <Text style={styles.value}>
              {category}
            </Text>

          </View>

          <View style={styles.divider} />

          {/* PRICE */}

          <View style={styles.row}>

            <Text style={styles.label}>
              Price
            </Text>

            <Text style={styles.value}>
              ₹ {price}
            </Text>

          </View>

          <View style={styles.divider} />

          {/* DATE */}

          <View style={styles.row}>

            <Text style={styles.label}>
              Created Date
            </Text>

            <Text style={styles.value}>
              {orderDate}
            </Text>

          </View>

        </View>

        {/* BUTTON */}

        <TouchableOpacity
          style={styles.homeButton}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate("Home")
          }
        >

          <Text style={styles.homeButtonText}>
            Go To Home
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  successContainer: {
    alignItems: "center",
    marginTop: 25,
  },

  iconCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#00796B",
    justifyContent: "center",
    alignItems: "center",
  },

  successTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#00796B",
    marginTop: 20,
  },

  successSubTitle: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 22,
  },

  productCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 14,
    marginTop: 28,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },

  productImage: {
    width: 95,
    height: 95,
    borderRadius: 16,
    backgroundColor: "#EEE",
  },

  productInfo: {
    flex: 1,
    marginLeft: 15,
  },

  productName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },

  productCategory: {
    fontSize: 13,
    color: "#777",
    marginTop: 5,
  },

  productPrice: {
    fontSize: 24,
    fontWeight: "800",
    color: "#00796B",
    marginTop: 10,
  },

  detailsCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 20,
    paddingVertical: 10,
    marginTop: 24,
    elevation: 3,
  },

  detailsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
    paddingHorizontal: 18,
    paddingVertical: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 18,
  },

  label: {
    fontSize: 13,
    color: "#666",
    fontWeight: "500",
  },

  value: {
    fontSize: 14,
    color: "#111",
    fontWeight: "700",
  },

  divider: {
    height: 1,
    backgroundColor: "#EFEFEF",
    marginHorizontal: 18,
  },

  homeButton: {
    height: 56,
    backgroundColor: "#00796B",
    marginHorizontal: 20,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },

  homeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

});