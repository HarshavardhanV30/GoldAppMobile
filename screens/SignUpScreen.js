import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Linking,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

const CreateAccountScreen = () => {
  const navigation = useNavigation();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    setMessage("");
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);

  const sendOtp = async (phone) => {
    try {
      setIsLoading(true);
      const response = await fetch(
        "https://goldbackend-auyv.onrender.com/users/otpverify/send-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone }),
        }
      );

      const data = await response.json();
      setIsLoading(false);

      if (response.ok) {
        navigation.navigate("otpverify", {
          phone,
          formData: form,
        });
      } else {
        setMessage(data.message || "Failed to send OTP");
      }
    } catch (error) {
      setIsLoading(false);
      setMessage("Failed to send OTP. Please try again.");
    }
  };

  const signupUser = async () => {
    const { fullName, email, phone, password } = form;
    try {
      setIsLoading(true);
      const response = await fetch(
        "https://goldbackend-auyv.onrender.com/users/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fullName, email, phone, password }),
        }
      );

      const data = await response.json();
      setIsLoading(false);

      if (response.ok) {
        sendOtp(phone);
      } else {
        setMessage(data.message || "Signup failed");
      }
    } catch (error) {
      setIsLoading(false);
      setMessage("Signup failed. Please try again.");
    }
  };

  const handleSignUp = () => {
    const { fullName, email, phone, password, confirmPassword } = form;

    if (!fullName || !email || !phone || !password || !confirmPassword)
      return setMessage("Please fill in all fields.");

    if (!validateEmail(email))
      return setMessage("Please enter a valid email.");

    if (!validatePhone(phone))
      return setMessage("Phone number must be 10 digits.");

    if (password.length < 6)
      return setMessage("Password must be at least 6 characters.");

    if (password !== confirmPassword)
      return setMessage("Passwords do not match.");

    if (!isChecked)
      return setMessage("Please agree to Terms & Conditions.");

    signupUser();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.header}>Create Account</Text>

          <TextInput
            style={styles.input}
            placeholder="Full Name"
            value={form.fullName}
            onChangeText={(text) => handleChange("fullName", text)}
          />

          <TextInput
            style={styles.input}
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            value={form.email}
            onChangeText={(text) => handleChange("email", text)}
          />

          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            keyboardType="number-pad"
            maxLength={10}
            value={form.phone}
            onChangeText={(text) => handleChange("phone", text)}
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={form.password}
              onChangeText={(text) => handleChange("password", text)}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Feather
                name={showPassword ? "eye" : "eye-off"}
                size={20}
                color="#888"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Confirm Password"
              secureTextEntry={!showConfirmPassword}
              value={form.confirmPassword}
              onChangeText={(text) =>
                handleChange("confirmPassword", text)
              }
            />
            <TouchableOpacity
              onPress={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              <Feather
                name={showConfirmPassword ? "eye" : "eye-off"}
                size={20}
                color="#888"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setIsChecked(!isChecked)}
          >
            <Feather
              name={isChecked ? "check-square" : "square"}
              size={22}
              color="#008080"
            />
            <Text style={styles.terms}>
              I agree to the{" "}
              <Text
                style={styles.link}
                onPress={() =>
                  Linking.openURL(
                    "https://termsandconditionsgbuyers.netlify.app/"
                  )
                }
              >
                Terms & Conditions
              </Text>
            </Text>
          </TouchableOpacity>

          {message ? (
            <Text style={styles.message}>{message}</Text>
          ) : null}

          <TouchableOpacity
            style={[styles.signupButton, isLoading && { opacity: 0.7 }]}
            onPress={handleSignUp}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.signupText}>Sign Up</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#222",
  },
  input: {
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 15,
    height: 50,
    backgroundColor: "#fafafa",
  },
  passwordInput: { flex: 1, fontSize: 16 },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 12,
  },
  terms: { fontSize: 14, marginLeft: 8, color: "#333", flexShrink: 1 },
  link: { color: "#008080", fontWeight: "600" },
  message: {
    color: "red",
    textAlign: "center",
    marginBottom: 10,
    fontSize: 14,
  },
  signupButton: {
    backgroundColor: "#008080",
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 12,
    alignItems: "center",
    elevation: 3,
  },
  signupText: { color: "#fff", fontWeight: "700", fontSize: 17 },
});

export default CreateAccountScreen;
