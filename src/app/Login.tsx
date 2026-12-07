import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_BASE_URL =
  Platform.OS === "android"
    ? "http://10.0.2.2:8000"
    : "http://127.0.0.1:8000";

    
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing Details", "Please enter email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert("Invalid Email", "Please enter a valid email.");
      return;
    }

    router.replace("/language");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.page}>
            <View style={styles.pinkCircle} />
            <View style={styles.blueCircle} />
            <View style={styles.lavenderCircle} />

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backText}>‹ Back</Text>
            </TouchableOpacity>

            <View style={styles.header}>
              <View style={styles.logo}>
                <Text style={styles.logoLetter}>A</Text>
                <View style={styles.logoDot} />
              </View>

              <Text style={styles.brand}>Auvyant</Text>
              <Text style={styles.tagline}>LANGUAGE LEARNING</Text>
            </View>

            <View style={styles.headingBlock}>
              <Text style={styles.heading}>Welcome</Text>
              <Text style={styles.headingSecond}>
                <Text style={styles.headingAccent}>back.</Text>
              </Text>
              <Text style={styles.subtitle}>
                Continue your language-learning journey with us.
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Log in</Text>
              <Text style={styles.cardSubtitle}>
                Enter your details to continue.
              </Text>

              <Text style={styles.label}>Email address</Text>
              <View style={styles.inputBox}>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@example.com"
                  placeholderTextColor="#8998AC"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordBox}>
                <TextInput
                  style={styles.passwordInput}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#8998AC"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  onSubmitEditing={handleLogin}
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Text style={styles.showText}>
                    {showPassword ? "Hide" : "Show"}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.forgotButton}
                onPress={() =>
                  Alert.alert(
                    "Forgot Password?",
                    "Password reset is not available in demo mode."
                  )
                }
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.loginButton}
                onPress={handleLogin}
                activeOpacity={0.85}
              >
                <Text style={styles.loginButtonText}>Log In</Text>
                <Text style={styles.buttonArrow}>→</Text>
              </TouchableOpacity>

              <View style={styles.signupRow}>
                <Text style={styles.signupText}>
                  Don't have an account? 
                </Text>
                <TouchableOpacity
                  onPress={() => router.replace("/signup")}
                >
                  <Text style={styles.signupLink}> Sign up</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.colorDots}>
              {["#F29ABF", "#86CFF2", "#B6A5F6", "#fa934f", "#79d4b6"].map(
                (color, i) => (
                  <View
                    key={i}
                    style={[styles.dot, { backgroundColor: color }]}
                  />
                )
              )}
            </View>

            <Text style={styles.footer}>
              Every word takes you somewhere new.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#ece0f8" },
  scrollContent: { flexGrow: 1 },
  page: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 12,
    paddingBottom: 25,
    alignItems: "center",
    overflow: "hidden",
  },
  pinkCircle: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#f8cfe3",
    top: -65,
    right: -65,
  },
  blueCircle: {
    position: "absolute",
    width: 135,
    height: 135,
    borderRadius: 68,
    backgroundColor: "#b7dff7",
    bottom: 90,
    left: -95,
  },
  lavenderCircle: {
    position: "absolute",
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: "#d3c8f2",
    top: "38%",
    right: -48,
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    marginBottom: 10,
  },
  backText: { fontSize: 15, fontWeight: "600", color: "#813E76" },
  header: { alignItems: "center", marginBottom: 25 },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#F3B5D2",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    elevation: 4,
  },
  logoLetter: { color: "#813E76", fontSize: 30, fontWeight: "900" },
  logoDot: {
    position: "absolute",
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#fa934f",
    right: 3,
    top: 3,
    borderWidth: 2,
    borderColor: "#F3B5D2",
  },
  brand: {
    marginTop: 9,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 0.5,
    color: "#34445D",
  },
  tagline: {
    marginTop: 3,
    fontSize: 9,
    letterSpacing: 3,
    fontWeight: "700",
    color: "#8998AC",
  },
  headingBlock: { width: "100%", marginBottom: 25 },
  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#29384F",
    lineHeight: 39,
  },
  headingSecond: {
    fontSize: 32,
    fontWeight: "800",
    color: "#29384F",
    lineHeight: 39,
  },
  headingAccent: { color: "#D85F9A" },
  subtitle: { marginTop: 9, fontSize: 14, lineHeight: 21, color: "#131414" },
  card: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 21,
    borderWidth: 1,
    borderColor: "#B9E2FA",
    elevation: 3,
  },
  cardTitle: { fontSize: 21, fontWeight: "800", color: "#29384F" },
  cardSubtitle: {
    fontSize: 13,
    color: "#77869A",
    marginTop: 5,
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#34445D",
    marginTop: 17,
    marginBottom: 7,
  },
  inputBox: {
    height: 51,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#B9E2FA",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  input: { flex: 1, fontSize: 14, color: "#29384F" },
  passwordBox: {
    height: 51,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#B9E2FA",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  passwordInput: {
    flex: 1,
    height: "100%",
    fontSize: 14,
    color: "#29384F",
  },
  showText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#367CA8",
    marginLeft: 8,
  },
  forgotButton: { alignSelf: "flex-end", marginTop: 12 },
  forgotText: { fontSize: 12, fontWeight: "700", color: "#367CA8" },
  loginButton: {
    height: 52,
    marginTop: 25,
    borderRadius: 15,
    backgroundColor: "#D85F9A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
  },
  buttonArrow: {
    position: "absolute",
    right: 18,
    fontSize: 21,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 22,
  },
  signupText: { fontSize: 12, color: "#77869A" },
  signupLink: { fontSize: 12, fontWeight: "800", color: "#367CA8" },
  colorDots: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 25,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  footer: {
    marginTop: 10,
    fontSize: 11,
    color: "#8998AC",
    textAlign: "center",
  },
});
