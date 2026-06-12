// SellGoldScreen.js
// FULL CORRECT CODE
// DRAG TO REFRESH + IMAGE UPLOAD + NAVIGATION

//////////////////////////////////////////////////////////////
// INSTALL PACKAGES
//////////////////////////////////////////////////////////////

// expo install expo-image-picker
// expo install @expo/vector-icons

//////////////////////////////////////////////////////////////

import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import * as ImagePicker from "expo-image-picker";

export default function SellGoldScreen({
  navigation,
}) {

  /////////////////////////////////////////////////////////////
  // STATES
  /////////////////////////////////////////////////////////////

  const [selectedCategory, setSelectedCategory] =
    useState("Chain");

  const [selectedPurity, setSelectedPurity] =
    useState("22k");

  const [weight, setWeight] =
    useState("");

  const [uploadedImages, setUploadedImages] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [refreshing, setRefreshing] =
    useState(false);

  /////////////////////////////////////////////////////////////
  // CATEGORY DATA
  /////////////////////////////////////////////////////////////

  const categories = [
    {
      id: 1,
      name: "Chain",
      icon: "necklace",
      type: "MaterialCommunityIcons",
    },
    {
      id: 2,
      name: "Earrings",
      icon: "earrings",
      type: "MaterialCommunityIcons",
    },
    {
      id: 3,
      name: "Ring",
      icon: "ring",
      type: "MaterialCommunityIcons",
    },
    {
      id: 4,
      name: "Bracelet",
      icon: "bracelet",
      type: "MaterialCommunityIcons",
    },
    {
      id: 5,
      name: "Coin",
      icon: "coins",
      type: "FontAwesome5",
    },
    {
      id: 6,
      name: "Other",
      icon: "dots-horizontal",
      type: "MaterialCommunityIcons",
    },
  ];

  /////////////////////////////////////////////////////////////
  // PURITY
  /////////////////////////////////////////////////////////////

  const purityOptions = [
    "24k",
    "22k",
    "18k",
  ];

  /////////////////////////////////////////////////////////////
  // REFRESH
  /////////////////////////////////////////////////////////////

  const onRefresh = () => {

    setRefreshing(true);

    setSelectedCategory("Chain");

    setSelectedPurity("22k");

    setWeight("");

    setUploadedImages([]);

    setTimeout(() => {

      setRefreshing(false);

    }, 1500);
  };

  /////////////////////////////////////////////////////////////
  // ICON
  /////////////////////////////////////////////////////////////

  const renderIcon = (item) => {

    const color = "#D4A017";

    if (
      item.type ===
      "MaterialCommunityIcons"
    ) {

      return (
        <MaterialCommunityIcons
          name={item.icon}
          size={28}
          color={color}
        />
      );
    }

    return (
      <FontAwesome5
        name={item.icon}
        size={22}
        color={color}
      />
    );
  };

  /////////////////////////////////////////////////////////////
  // GALLERY PICKER
  /////////////////////////////////////////////////////////////

  const pickImagesFromGallery =
    async () => {

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {

        Alert.alert(
          "Permission Required",
          "Gallery permission is needed"
        );

        return;
      }

      const result =
        await ImagePicker.launchImageLibraryAsync(
          {
            mediaTypes:
              ImagePicker.MediaTypeOptions.Images,
            allowsMultipleSelection: true,
            quality: 1,
          }
        );

      if (!result.canceled) {

        const newImages =
          result.assets.map(
            (item) => item.uri
          );

        setUploadedImages(
          (prev) => [
            ...prev,
            ...newImages,
          ]
        );
      }
    };

  /////////////////////////////////////////////////////////////
  // CAMERA
  /////////////////////////////////////////////////////////////

  const captureImage = async () => {

    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {

      Alert.alert(
        "Permission Required",
        "Camera permission is needed"
      );

      return;
    }

    const result =
      await ImagePicker.launchCameraAsync(
        {
          allowsEditing: true,
          quality: 1,
        }
      );

    if (!result.canceled) {

      setUploadedImages(
        (prev) => [
          ...prev,
          result.assets[0].uri,
        ]
      );
    }
  };

  /////////////////////////////////////////////////////////////
  // DELETE IMAGE
  /////////////////////////////////////////////////////////////

  const removeImage = (index) => {

    const updatedImages =
      uploadedImages.filter(
        (_, i) => i !== index
      );

    setUploadedImages(updatedImages);
  };

  /////////////////////////////////////////////////////////////
  // SUBMIT
  /////////////////////////////////////////////////////////////

  const submitGold = async () => {

    if (!weight) {

      Alert.alert(
        "Error",
        "Please enter weight"
      );

      return;
    }

    try {

      setLoading(true);

      navigation.navigate(
        "customerdetail",
        {
          category:
            selectedCategory,
          purity:
            selectedPurity,
          weight: weight,
          images:
            uploadedImages,
        }
      );

    } catch (error) {

      Alert.alert(
        "Error",
        "Something went wrong"
      );

    } finally {

      setLoading(false);
    }
  };

  /////////////////////////////////////////////////////////////
  // UI
  /////////////////////////////////////////////////////////////

  return (

    <SafeAreaView
      style={styles.container}
    >

      <StatusBar
        backgroundColor="#fff"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 40,
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#007C7A"]}
            tintColor="#007C7A"
          />
        }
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
              color="#006D6B"
            />

          </TouchableOpacity>

          <View>

            <Text
              style={
                styles.headerTitle
              }
            >
              Sell Your Gold
            </Text>

            <Text
              style={
                styles.headerSubtitle
              }
            >
              Upload gold details
            </Text>

          </View>

        </View>

        {/* BANNER */}

        <Image
          source={require("../assets/Sellingagold.jpg")}
          style={styles.bannerImage}
          resizeMode="cover"
        />

        {/* CARD */}

        <View
          style={
            styles.cardContainer
          }
        >

          {/* CATEGORY */}

          <Text
            style={
              styles.sectionTitle
            }
          >
            Select Category
          </Text>

          <View
            style={
              styles.categoryGrid
            }
          >

            {categories.map(
              (item) => {

                const selected =
                  selectedCategory ===
                  item.name;

                return (

                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={
                      0.8
                    }
                    onPress={() =>
                      setSelectedCategory(
                        item.name
                      )
                    }
                    style={[
                      styles.categoryCard,
                      selected &&
                        styles.selectedCategoryCard,
                    ]}
                  >

                    {renderIcon(item)}

                    <Text
                      style={[
                        styles.categoryText,
                        selected &&
                          styles.selectedCategoryText,
                      ]}
                    >
                      {item.name}
                    </Text>

                  </TouchableOpacity>
                );
              }
            )}

          </View>

          {/* PURITY */}

          <Text style={styles.title}>
            Select Purity
          </Text>

          <View
            style={
              styles.purityContainer
            }
          >

            {purityOptions.map(
              (
                item,
                index
              ) => {

                const selected =
                  selectedPurity ===
                  item;

                return (

                  <TouchableOpacity
                    key={index}
                    onPress={() =>
                      setSelectedPurity(
                        item
                      )
                    }
                    style={[
                      styles.purityButton,
                      selected &&
                        styles.selectedPurityButton,
                    ]}
                  >

                    <Text
                      style={[
                        styles.purityText,
                        selected &&
                          styles.selectedPurityText,
                      ]}
                    >
                      {item}
                    </Text>

                  </TouchableOpacity>
                );
              }
            )}

          </View>

          {/* WEIGHT */}

          <Text style={styles.title}>
            Weight (grams)
          </Text>

          <View
            style={styles.inputBox}
          >

            <TextInput
              value={weight}
              onChangeText={
                setWeight
              }
              keyboardType="numeric"
              placeholder="Enter weight"
              style={styles.input}
            />

            <Text
              style={
                styles.gramText
              }
            >
              grams
            </Text>

          </View>

          {/* UPLOAD */}

          <Text
            style={
              styles.uploadTitle
            }
          >
            Upload Images
          </Text>

          <View
            style={
              styles.uploadRow
            }
          >

            <TouchableOpacity
              style={
                styles.uploadBox
              }
              activeOpacity={0.8}
              onPress={
                pickImagesFromGallery
              }
            >

              <Ionicons
                name="cloud-upload-outline"
                size={30}
                color="#006D6B"
              />

              <Text
                style={
                  styles.uploadText
                }
              >
                Gallery
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.uploadBox
              }
              activeOpacity={0.8}
              onPress={
                captureImage
              }
            >

              <Ionicons
                name="camera-outline"
                size={30}
                color="#006D6B"
              />

              <Text
                style={
                  styles.uploadText
                }
              >
                Camera
              </Text>

            </TouchableOpacity>

          </View>

          {/* IMAGE PREVIEW */}

          {uploadedImages.length >
            0 && (

            <View
              style={
                styles.imagePreviewContainer
              }
            >

              {uploadedImages.map(
                (
                  item,
                  index
                ) => (

                  <View
                    key={index}
                    style={
                      styles.imageWrapper
                    }
                  >

                    <Image
                      source={{
                        uri: item,
                      }}
                      style={
                        styles.previewImage
                      }
                    />

                    <TouchableOpacity
                      style={
                        styles.deleteButton
                      }
                      onPress={() =>
                        removeImage(
                          index
                        )
                      }
                    >

                      <Ionicons
                        name="close"
                        size={16}
                        color="#fff"
                      />

                    </TouchableOpacity>

                  </View>
                )
              )}

            </View>
          )}

          {/* BUTTON */}

          <TouchableOpacity
            style={
              styles.continueButton
            }
            activeOpacity={0.8}
            onPress={submitGold}
            disabled={loading}
          >

            {loading ? (

              <ActivityIndicator color="#fff" />

            ) : (

              <Text
                style={
                  styles.continueText
                }
              >
                Continue
              </Text>

            )}

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

//////////////////////////////////////////////////////////////
// STYLES
//////////////////////////////////////////////////////////////

const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        "#F5F6F8",
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 18,
      marginTop: 8,
      marginBottom: 14,
    },

    backButton: {
      marginRight: 12,
    },

    headerTitle: {
      fontSize: 22,
      fontWeight: "700",
      color: "#111",
    },

    headerSubtitle: {
      fontSize: 12,
      color: "#666",
      marginTop: 2,
    },

    bannerImage: {
      width: "90%",
      height: 190,
      borderRadius: 20,
      alignSelf: "center",
    },

    cardContainer: {
      backgroundColor: "#fff",
      marginHorizontal: 16,
      marginTop: -22,
      borderRadius: 24,
      padding: 18,
      elevation: 4,
    },

    sectionTitle: {
      fontSize: 20,
      fontWeight: "700",
      color: "#111",
      marginBottom: 18,
    },

    categoryGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent:
        "space-between",
    },

    categoryCard: {
      width: "31%",
      height: 105,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: "#E5E5E5",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#fff",
      marginBottom: 14,
    },

    selectedCategoryCard: {
      borderWidth: 2,
      borderColor: "#007C7A",
      backgroundColor:
        "#F2FBFA",
    },

    categoryText: {
      marginTop: 8,
      fontSize: 12,
      color: "#222",
      fontWeight: "500",
      textAlign: "center",
    },

    selectedCategoryText: {
      color: "#007C7A",
      fontWeight: "700",
    },

    title: {
      fontSize: 16,
      fontWeight: "700",
      color: "#111",
      marginBottom: 12,
      marginTop: 14,
    },

    purityContainer: {
      flexDirection: "row",
      justifyContent:
        "space-between",
    },

    purityButton: {
      width: "31%",
      height: 46,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: "#DDD",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#fff",
    },

    selectedPurityButton: {
      backgroundColor:
        "#007C7A",
      borderColor:
        "#007C7A",
    },

    purityText: {
      fontSize: 12,
      fontWeight: "600",
      color: "#111",
    },

    selectedPurityText: {
      color: "#fff",
    },

    inputBox: {
      height: 54,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: "#DDD",
      paddingHorizontal: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent:
        "space-between",
      backgroundColor: "#fff",
    },

    input: {
      flex: 1,
      fontSize: 16,
      fontWeight: "700",
      color: "#111",
    },

    gramText: {
      fontSize: 12,
      color: "#777",
    },

    uploadTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: "#111",
      marginTop: 24,
      marginBottom: 14,
    },

    uploadRow: {
      flexDirection: "row",
      justifyContent:
        "space-between",
    },

    uploadBox: {
      width: "48%",
      height: 118,
      borderRadius: 16,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: "#D8D8D8",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#fff",
    },

    uploadText: {
      fontSize: 13,
      fontWeight: "700",
      color: "#222",
      marginTop: 8,
    },

    imagePreviewContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: 18,
    },

    imageWrapper: {
      width: "31%",
      height: 100,
      marginRight: "3%",
      marginBottom: 12,
      position: "relative",
    },

    previewImage: {
      width: "100%",
      height: "100%",
      borderRadius: 14,
    },

    deleteButton: {
      position: "absolute",
      top: -6,
      right: -6,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor:
        "#FF4D4F",
      alignItems: "center",
      justifyContent: "center",
    },

    continueButton: {
      height: 56,
      backgroundColor:
        "#007C7A",
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 20,
    },

    continueText: {
      color: "#fff",
      fontSize: 17,
      fontWeight: "700",
    },

  });