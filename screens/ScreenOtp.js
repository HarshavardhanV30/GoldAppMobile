import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons, Feather } from "@expo/vector-icons";

const OtpVerificationScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { phone, formData } = route.params || {}; // phone + user data from previous screen

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [resendLoading, setResendLoading] = useState(false);
  const [showChangePhoneModal, setShowChangePhoneModal] = useState(false);
  const [currentPhone, setCurrentPhone] = useState(phone);

  const inputRefs = Array(6)
    .fill()
    .map(() => useRef(null));

  // ✅ Handle OTP input typing
  const handleChange = (text, index) => {
    if (/^\d$/.test(text) || text === "") {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (text && index < 5) {
        inputRefs[index + 1].current.focus();
      }
    }
  };

  // ✅ Verify OTP using backend API
  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      Alert.alert("Error", "Please enter the 6-digit OTP");
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(
        "https://goldbackend-auyv.onrender.com/otpverify/verify-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: currentPhone, otp: code }),
        }
      );

      const data = await response.json();
      setIsLoading(false);

      if (response.ok) {
        Alert.alert("Success", data.message || "OTP verified successfully!", [
          {
            text: "OK",
            onPress: () => navigation.navigate("Login"),
          },
        ]);
      } else {
        Alert.alert("Error", data.message || "Invalid OTP. Please try again.");
      }
    } catch (error) {
      setIsLoading(false);
      console.error("OTP Verification Error:", error);
      Alert.alert("Error", "Failed to verify OTP. Please try again.");
    }
  };

  // ✅ Resend OTP API
  const handleResendOtp = async () => {
    try {
      setResendLoading(true);
      const response = await fetch(
        "https://goldbackend-auyv.onrender.com/otpverify/resend-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: currentPhone }),
        }
      );

      const data = await response.json();
      setResendLoading(false);

      if (response.ok) {
        Alert.alert("Success", data.message || "OTP resent successfully!");
      } else {
        Alert.alert("Error", data.message || "Failed to resend OTP.");
      }
    } catch (error) {
      setResendLoading(false);
      console.error("Resend OTP Error:", error);
      Alert.alert("Error", "Failed to resend OTP. Please try again.");
    }
  };

  // ✅ Update phone number
  const handleUpdatePhone = () => {
    if (!/^\d{10}$/.test(currentPhone)) {
      Alert.alert("Error", "Please enter a valid 10-digit phone number");
      return;
    }
    setShowChangePhoneModal(false);
    Alert.alert("Success", `Phone number updated to +91 ${currentPhone}`);
  };

  return (
    <View style={styles.container}>
      {/* ✅ Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={28} color="#222" />
      </TouchableOpacity>

      <Text style={styles.title}>Verify OTP</Text>

      <View style={styles.subtitleContainer}>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to{" "}
          <Text style={styles.phoneText}>+91 {currentPhone}</Text>
        </Text>
        <TouchableOpacity
          style={styles.editIcon}
          onPress={() => setShowChangePhoneModal(true)}
        >
          <Feather name="edit" size={18} color="#008080" />
        </TouchableOpacity>
      </View>

      {/* ✅ OTP Input Boxes */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={inputRefs[index]}
            style={[
              styles.otpInput,
              focusedIndex === index && styles.otpInputFocused,
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
          />
        ))}
      </View>

      {/* ✅ Verify Button */}
      <TouchableOpacity
        style={[styles.verifyButton, isLoading && { opacity: 0.7 }]}
        onPress={handleVerifyOtp}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.verifyText}>Verify OTP</Text>
        )}
      </TouchableOpacity>

      {/* ✅ Resend OTP */}
      <TouchableOpacity
        style={styles.resendContainer}
        onPress={handleResendOtp}
        disabled={resendLoading}
      >
        {resendLoading ? (
          <ActivityIndicator color="#008080" />
        ) : (
          <Text style={styles.resendText}>Didn't receive OTP? Resend</Text>
        )}
      </TouchableOpacity>

      {/* ✅ Change Phone Modal */}
      <Modal visible={showChangePhoneModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Change Phone Number</Text>
            <TextInput
              style={styles.modalInput}
              keyboardType="number-pad"
              maxLength={10}
              value={currentPhone}
              onChangeText={setCurrentPhone}
            />
            <TouchableOpacity
              style={styles.modalButton}
              onPress={handleUpdatePhone}
            >
              <Text style={styles.modalButtonText}>Update</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setShowChangePhoneModal(false)}
            >
              <Text style={styles.modalCancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    zIndex: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
  },
  phoneText: {
    fontWeight: "700",
    color: "#008080",
  },
  editIcon: {
    marginLeft: 8,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
    marginBottom: 30,
  },
  otpInput: {
    width: 50,
    height: 60,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "600",
    backgroundColor: "#fafafa",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  otpInputFocused: {
    borderColor: "#008080",
    shadowOpacity: 0.3,
  },
  verifyButton: {
    backgroundColor: "#008080",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  verifyText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  resendContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  resendText: {
    color: "#008080",
    fontSize: 15,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
  },
  modalInput: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  modalButton: {
    backgroundColor: "#008080",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginBottom: 10,
  },
  modalButtonText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "700",
  },
  modalCancelButton: {},
  modalCancelButtonText: {
    fontSize: 16,
    color: "#222",
    fontWeight: "600",
  },
});
export default OtpVerificationScreen;
