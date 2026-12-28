
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  useWindowDimensions,
  Alert,
} from "react-native";
import { router } from "expo-router";

export default function Signup() {
  const { width } = useWindowDimensions();

  const isMobile = width < 600;
  const cardWidth = Math.min(width - 36, 430);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        "Missing details",
        "Please fill in every field."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert(
        "Invalid email",
        "Please enter a valid email."
      );
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Weak password",
        "Use at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Password mismatch",
        "Passwords do not match."
      );
      return;
    }

    // Connect your signup API here.
    router.replace("/language");
  };

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#080B2B"
      />

      <View style={styles.background} pointerEvents="none">
        <View style={styles.glowTop} />
        <View style={styles.glowRight} />
        <View style={styles.glowBottom} />

        <View style={styles.planet}>
          <View style={styles.planetRing} />
        </View>

        <Text style={styles.starOne}>✦</Text>
        <Text style={styles.starTwo}>✧</Text>
        <Text style={styles.starThree}>✦</Text>
        <Text style={styles.starFour}>✧</Text>
        <Text style={styles.rocket}>✧</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.topRow, { width: cardWidth }]}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.8}
            >
              <Text style={styles.backText}>‹ Back</Text>
            </TouchableOpacity>

            <Text style={styles.brand}>
              LANGUAGE{" "}
              <Text style={styles.brandAccent}>GALAXY</Text>
            </Text>
          </View>

          <View style={[styles.card, { width: cardWidth }]}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>A</Text>
              <Text style={styles.logoStar}>✦</Text>
            </View>

            <Text
              style={[
                styles.heading,
                { fontSize: isMobile ? 24 : 28 },
              ]}
            >
              Create Account
            </Text>

            <Text style={styles.subtitle}>
              Your language adventure starts here.
            </Text>

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.dividerStar}>✦</Text>
              <View style={styles.line} />
            </View>

            <Text style={styles.label}>Full name</Text>

            <View style={styles.inputBox}>
              <Text style={styles.inputIcon}>♙</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#9297B9"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

            <Text style={styles.label}>Email address</Text>

            <View style={styles.inputBox}>
              <Text style={styles.inputIcon}>✉</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#9297B9"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <Text style={styles.label}>Password</Text>

            <View style={styles.inputBox}>
              <Text style={styles.inputIcon}>◇</Text>

              <TextInput
                style={styles.input}
                placeholder="At least 8 characters"
                placeholderTextColor="#9297B9"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.showText}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Confirm password</Text>

            <View style={styles.inputBox}>
              <Text style={styles.inputIcon}>◇</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter password again"
                placeholderTextColor="#9297B9"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                <Text style={styles.showText}>
                  {showConfirmPassword ? "Hide" : "Show"}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.signupButton}
              onPress={handleSignup}
              activeOpacity={0.85}
            >
              <Text style={styles.signupButtonText}>
                Create account
              </Text>

              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>
                Already have an account?
              </Text>

              <TouchableOpacity
                onPress={() => router.replace("/Login")}
              >
                <Text style={styles.loginLink}> Log in</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.footer}>
              ✦ Explore languages. Discover the universe. ✦
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#080B2B",
    overflow: "hidden",
  },

  keyboard: {
    flex: 1,
    zIndex: 2,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 28,
    paddingBottom: 35,
    paddingHorizontal: 18,
  },

  background: {
<<<<<<< HEAD

    ...StyleSheet.absoluteFillObject,

position: "absolute",
top: 0,
right: 0,
bottom: 0,
left: 0,
=======
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
  },

  glowTop: {
    position: "absolute",
    width: 330,
    height: 330,
    borderRadius: 165,
    backgroundColor: "#30216D",
    opacity: 0.45,
    top: -200,
    left: -130,
  },

  glowRight: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#713CEB",
    opacity: 0.16,
    right: -150,
    top: "30%",
  },

  glowBottom: {
    position: "absolute",
    width: 350,
    height: 250,
    borderRadius: 175,
    backgroundColor: "#174D85",
    opacity: 0.23,
    bottom: -180,
    left: "15%",
  },

  planet: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#713CEB",
    opacity: 0.65,
    right: "8%",
    top: "10%",
    justifyContent: "center",
    alignItems: "center",
  },

  planetRing: {
    width: 145,
    height: 35,
    borderWidth: 2,
    borderColor: "#A65CFF",
    borderRadius: 30,
    transform: [{ rotate: "-25deg" }],
  },

  starOne: {
    position: "absolute",
    top: "18%",
    left: "12%",
    fontSize: 27,
    color: "#55DDF5",
  },

  starTwo: {
    position: "absolute",
    top: "32%",
    right: "12%",
    fontSize: 24,
    color: "#F36BCE",
  },

  starThree: {
    position: "absolute",
    bottom: "15%",
    left: "10%",
    fontSize: 25,
    color: "#A65CFF",
  },

  starFour: {
    position: "absolute",
    bottom: "22%",
    right: "10%",
    fontSize: 28,
    color: "#55DDF5",
  },

  rocket: {
    position: "absolute",
    top: "45%",
    left: "5%",
    fontSize: 35,
    color: "#A65CFF",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 48,
    paddingHorizontal: 2,
  },

  backButton: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: "#171A43",
    borderWidth: 1,
    borderColor: "#484477",
  },

  backText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  brand: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.3,
  },

  brandAccent: {
    color: "#55DDF5",
  },

  card: {
    backgroundColor: "#15183D",
    borderRadius: 27,
    borderWidth: 1.5,
    borderColor: "#6650A9",
    paddingHorizontal: 23,
    paddingTop: 30,
    paddingBottom: 25,
    alignItems: "center",
    shadowColor: "#713CEB",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },

  logo: {
    width: 56,
    height: 56,
    borderRadius: 19,
    backgroundColor: "#713CEB",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginBottom: 17,
    borderWidth: 2,
    borderColor: "#A65CFF",
  },

  logoText: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    fontFamily: "Georgia",
  },

  logoStar: {
    color: "#55DDF5",
    fontSize: 10,
    marginTop: -18,
  },

  heading: {
    color: "#FFFFFF",
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0.3,
  },

  subtitle: {
    color: "#AEB3D4",
    fontSize: 12,
    marginTop: 8,
    textAlign: "center",
  },

  divider: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 19,
    marginBottom: 13,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#41446C",
  },

  dividerStar: {
    color: "#55DDF5",
    fontSize: 16,
    marginHorizontal: 12,
  },

  label: {
    alignSelf: "flex-start",
    fontSize: 12,
    fontWeight: "700",
    color: "#D8D9F1",
    marginBottom: 7,
    marginTop: 11,
  },

  inputBox: {
    width: "100%",
    height: 49,
    borderWidth: 1.2,
    borderColor: "#454975",
    borderRadius: 13,
    backgroundColor: "#0D1030",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  inputIcon: {
    fontSize: 17,
    color: "#55DDF5",
    marginRight: 10,
  },

  input: {
    flex: 1,
    minWidth: 0,
    fontSize: 13,
    color: "#FFFFFF",
    paddingVertical: 6,
    ...(Platform.OS === "web"
      ? { outlineStyle: "none" }
      : {}),
  } as any,

  showText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#55DDF5",
    marginLeft: 5,
  },

  signupButton: {
    width: "100%",
    height: 52,
    backgroundColor: "#713CEB",
    borderRadius: 14,
    marginTop: 23,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#A65CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },

  signupButtonText: {
    fontSize: 15,
    color: "#FFFFFF",
    fontWeight: "800",
  },

  arrow: {
    position: "absolute",
    right: 17,
    fontSize: 23,
    color: "#FFFFFF",
  },

  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 21,
  },

  loginText: {
    fontSize: 12,
    color: "#AEB3D4",
  },

  loginLink: {
    fontSize: 13,
    fontWeight: "800",
    color: "#55DDF5",
  },

  footer: {
    color: "#777DAA",
    fontSize: 10,
    marginTop: 22,
    textAlign: "center",
  },
});
