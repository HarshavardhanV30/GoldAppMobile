// ReviewConfirmScreen.js
// API RESPONSE DATA SHOW SCREEN
// FULL CORRECT CODE

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function ReviewConfirmScreen({
  navigation,
  route,
}) {

  /////////////////////////////////////////////////////////////
  // API RESPONSE DATA
  /////////////////////////////////////////////////////////////

  const apiData =
    route?.params?.apiData?.data;

  /////////////////////////////////////////////////////////////
  // FALLBACK VALUES
  /////////////////////////////////////////////////////////////

  const productName =
    apiData?.name || "Gold Chain";

  const category =
    apiData?.category || "Chain";

  const weight =
    apiData?.weight || "0";

  const purity =
    apiData?.purity || "22k";

  const condition =
    apiData?.condition || "new";

  const price =
    apiData?.price || "0";

  const description =
    apiData?.description ||
    "No description";

  const images =
    apiData?.images || [];

  const fullName =
    apiData?.full_name ||
    "User";

  const mobileNumber =
    apiData?.mobilenumber ||
    "+91 0000000000";

  const typeOfSelling =
    apiData?.typeofselling ||
    "myself";

  const createdAt =
    apiData?.created_at || "";

  /////////////////////////////////////////////////////////////
  // UI
  /////////////////////////////////////////////////////////////

  return (

    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F8F8"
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
              size={20}
              color="#00796B"
            />

          </TouchableOpacity>

          <View style={styles.headerCenter}>

            <Text style={styles.headerTitle}>
              Review & Confirm
            </Text>

            <Text style={styles.headerSubtitle}>
              API Response Details
            </Text>

          </View>

          <View style={{ width: 38 }} />

        </View>

        {/* GOLD CARD */}

        <View style={styles.card}>

          <View style={styles.cardHeader}>

            <Text style={styles.cardTitle}>
              Gold Item Details
            </Text>

          </View>

          <View style={styles.goldContainer}>

            <Image
              source={{
                uri:
                  images?.length > 0
                    ? images[0]
                    : "https://i.imgur.com/oYiTqum.png",
              }}
              style={styles.goldImage}
              resizeMode="cover"
            />

            <View style={styles.goldDetails}>

              <Text style={styles.productName}>
                {productName}
              </Text>

              <Text style={styles.goldType}>
                {purity}
              </Text>

              <View style={styles.detailBox}>

                <Text style={styles.subLabel}>
                  Category
                </Text>

                <Text style={styles.value}>
                  {category}
                </Text>

              </View>

              <View style={styles.detailBox}>

                <Text style={styles.subLabel}>
                  Weight
                </Text>

                <Text style={styles.value}>
                  {weight} grams
                </Text>

              </View>

              <View style={styles.detailBox}>

                <Text style={styles.subLabel}>
                  Condition
                </Text>

                <Text style={styles.value}>
                  {condition}
                </Text>

              </View>

            </View>

          </View>

        </View>

        {/* VALUE CARD */}

        <View style={styles.valueCard}>

          <View>

            <Text style={styles.valueTitle}>
              Estimated Value
            </Text>

            <Text style={styles.price}>
              ₹ {price}
            </Text>

          </View>

          <View style={styles.liveRateContainer}>

            <View style={styles.liveDot} />

            <Text style={styles.liveRate}>
              Live Rate
            </Text>

          </View>

        </View>

        {/* USER DETAILS */}

        <View style={styles.card}>

          <View style={styles.cardHeader}>

            <Text style={styles.cardTitle}>
              Seller Details
            </Text>

          </View>

          {/* FULL NAME */}

          <View style={styles.infoSection}>

            <Text style={styles.infoLabel}>
              Full Name
            </Text>

            <Text style={styles.infoValue}>
              {fullName}
            </Text>

          </View>

          {/* MOBILE */}

          <View style={styles.infoSection}>

            <Text style={styles.infoLabel}>
              Mobile Number
            </Text>

            <Text style={styles.infoValue}>
              {mobileNumber}
            </Text>

          </View>

          {/* TYPE OF SELLING */}

          <View style={styles.infoSection}>

            <Text style={styles.infoLabel}>
              Type Of Selling
            </Text>

            <Text style={styles.infoValue}>
              {typeOfSelling}
            </Text>

          </View>

          {/* DESCRIPTION */}

          <View style={styles.infoSection}>

            <Text style={styles.infoLabel}>
              Description
            </Text>

            <Text style={styles.infoValue}>
              {description}
            </Text>

          </View>

          {/* CREATED DATE */}

          <View style={styles.infoSection}>

            <Text style={styles.infoLabel}>
              Created At
            </Text>

            <Text style={styles.infoValue}>
              {createdAt}
            </Text>

          </View>

        </View>

        {/* MULTIPLE IMAGES */}

        {images?.length > 0 && (

          <View style={styles.card}>

            <Text style={styles.cardTitle}>
              Uploaded Images
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={
                false
              }
              style={{
                marginTop: 14,
              }}
            >

              {images.map(
                (item, index) => (

                  <Image
                    key={index}
                    source={{ uri: item }}
                    style={styles.previewImage}
                  />

                )
              )}

            </ScrollView>

          </View>
        )}

        {/* BUTTON */}

        <TouchableOpacity
          style={styles.confirmButton}
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate(
              "pickupScreen"
            )
          }
        >

          <Text style={styles.confirmButtonText}>
            Confirm & Continue
          </Text>

          <Ionicons
            name="arrow-forward"
            size={18}
            color="#FFFFFF"
            style={{ marginLeft: 8 }}
          />

        </TouchableOpacity>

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
    backgroundColor: "#F8F8F8",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 10,
    marginBottom: 18,
  },

  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  headerCenter: {
    flex: 1,
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 3,
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 18,
    borderRadius: 20,
    padding: 16,
    marginBottom: 18,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },

  goldContainer: {
    flexDirection: "row",
  },

  goldImage: {
    width: 110,
    height: 110,
    borderRadius: 14,
    marginRight: 14,
  },

  goldDetails: {
    flex: 1,
    justifyContent: "center",
  },

  productName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  goldType: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 3,
    fontWeight: "500",
  },

  detailBox: {
    marginTop: 10,
  },

  subLabel: {
    fontSize: 11,
    color: "#9CA3AF",
    marginBottom: 2,
  },

  value: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },

  valueCard: {
    backgroundColor: "#FFF8E8",
    marginHorizontal: 18,
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  valueTitle: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "600",
  },

  price: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    marginTop: 6,
  },

  liveRateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
    marginRight: 6,
  },

  liveRate: {
    fontSize: 12,
    color: "#10B981",
    fontWeight: "600",
  },

  infoSection: {
    marginBottom: 16,
  },

  infoLabel: {
    fontSize: 11,
    color: "#9CA3AF",
    marginBottom: 4,
  },

  infoValue: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "600",
    lineHeight: 22,
  },

  previewImage: {
    width: 120,
    height: 120,
    borderRadius: 14,
    marginRight: 12,
  },

  confirmButton: {
    backgroundColor: "#00796B",
    marginHorizontal: 18,
    height: 56,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

});