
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
} from "react-native";
import { router } from "expo-router";

const COLORS = {
  background: "#080B2B",
  card: "#15163F",
  cardInner: "#1C1D50",
  purple: "#713CEB",
  violet: "#A65CFF",
  cyan: "#55DDF5",
  white: "#FFFFFF",
  muted: "#C4C8E9",
  border: "#51428E",
  pink: "#F36BCE",
};

export default function Login() {
  const { width } = useWindowDimensions();

  const isMobile = width < 600;
  const isDesktop = width >= 1024;

  const cardWidth = Math.min(
    width - (isMobile ? 30 : 60),
    isDesktop ? 440 : 420
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // TEMPORARY LOGIN
  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    router.replace("/language");
  };

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      {/* BACKGROUND DECORATIONS */}

      <View style={styles.background} pointerEvents="none">
        <View style={styles.glowTop} />
        <View style={styles.glowRight} />
        <View style={styles.glowBottom} />

        <View style={styles.orbitOne}>
          <View style={styles.orbitPlanet} />
        </View>

        <View style={styles.orbitTwo} />

        <Text style={styles.starOne}>✦</Text>
        <Text style={styles.starTwo}>✧</Text>
        <Text style={styles.starThree}>✦</Text>
        <Text style={styles.starFour}>✧</Text>
        <Text style={styles.starFive}>✦</Text>
        <Text style={styles.starSix}>✧</Text>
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
          {/* TOP NAVIGATION */}

          <View
            style={[
              styles.topBar,
              isDesktop && styles.topBarDesktop,
            ]}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.8}
            >
              <Text style={styles.backArrow}>←</Text>
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>

            <View style={styles.brand}>
              <Text style={styles.brandIcon}>✦</Text>
              <Text style={styles.brandName}>
                Language Galaxy
              </Text>
            </View>
          </View>

          {/* LOGIN CARD */}

          <View
            style={[
              styles.outerCard,
              { width: cardWidth },
            ]}
          >
            <View style={styles.innerCard}>

              {/* LOGO */}

              <View style={styles.logo}>
                <Text style={styles.logoText}>A</Text>
                <Text style={styles.logoStar}>✦</Text>
              </View>

              {/* HEADING */}

              <Text
                style={[
                  styles.heading,
                  { fontSize: isMobile ? 25 : 29 },
                ]}
              >
                Welcome Back!
              </Text>

              <Text style={styles.subtitle}>
                Your language adventure continues here.
              </Text>

              {/* DECORATIVE DIVIDER */}

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerIcon}>✦</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* EMAIL */}

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Email address
                </Text>

                <View style={styles.inputBox}>
                  <Text style={styles.inputIcon}>✉</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor="#9999BB"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              </View>

              {/* PASSWORD */}

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Password
                </Text>

                <View style={styles.inputBox}>
                  <Text style={styles.inputIcon}>♙</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor="#9999BB"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />

                  <TouchableOpacity
                    onPress={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    <Text style={styles.showPassword}>
                      {showPassword ? "Hide" : "Show"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* LOGIN BUTTON */}

              <TouchableOpacity
                style={styles.loginButton}
                activeOpacity={0.85}
                onPress={handleLogin}
              >
                <Text style={styles.loginText}>
                  Log in
                </Text>

                <Text style={styles.loginArrow}>→</Text>
              </TouchableOpacity>

              {/* DIVIDER */}

              <View style={styles.bottomDivider}>
                <View style={styles.dividerLine} />
                <Text style={styles.orText}>NEW HERE?</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* SIGNUP */}

              <TouchableOpacity
                style={styles.signupButton}
                onPress={() => router.push("/signup")}
                activeOpacity={0.8}
              >
                <Text style={styles.signupText}>
                  Create an account
                </Text>
                <Text style={styles.signupArrow}>→</Text>
              </TouchableOpacity>

              <Text style={styles.footerText}>
                Explore. Learn. Connect.
              </Text>
            </View>
          </View>

          {/* BOTTOM TEXT */}

          <Text style={styles.bottomText}>
            Your universe of languages. ✦
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    overflow: "hidden",
  },

  keyboard: {
    flex: 1,
    zIndex: 2,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 15,
    paddingBottom: 25,
  },

  /* BACKGROUND */

  background: {
    ...StyleSheet.absoluteFillObject,
  },

  glowTop: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: COLORS.purple,
    opacity: 0.18,
    top: -180,
    left: -130,
  },

    position: "absolute",
top: 0,
right: 0,
bottom: 0,
left: 0,
  },

  glowTop: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: COLORS.purple,
    opacity: 0.18,
    top: -180,
    left: -130,
  },

>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
  glowRight: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: COLORS.pink,
    opacity: 0.12,
    right: -140,
    top: "35%",
  },

  glowBottom: {
    position: "absolute",
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: COLORS.cyan,
    opacity: 0.08,
    bottom: -210,
    left: "20%",
  },

  orbitOne: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 1,
    borderColor: "#7053BC",
    right: "9%",
    top: "12%",
    justifyContent: "center",
    alignItems: "center",
  },

  orbitPlanet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.violet,
  },

  orbitTwo: {
    position: "absolute",
    width: 160,
    height: 70,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: "#55438F",
    left: -65,
    bottom: "13%",
    transform: [{ rotate: "-25deg" }],
  },

  starOne: {
    position: "absolute",
    top: "18%",
    left: "13%",
    color: COLORS.cyan,
    fontSize: 23,
  },

  starTwo: {
    position: "absolute",
    top: "30%",
    right: "17%",
    color: COLORS.white,
    fontSize: 18,
  },

  starThree: {
    position: "absolute",
    bottom: "20%",
    right: "12%",
    color: COLORS.pink,
    fontSize: 24,
  },

  starFour: {
    position: "absolute",
    top: "65%",
    left: "10%",
    color: COLORS.white,
    fontSize: 17,
  },

  starFive: {
    position: "absolute",
    top: "8%",
    left: "50%",
    color: COLORS.violet,
    fontSize: 16,
  },

  starSix: {
    position: "absolute",
    bottom: "8%",
    right: "35%",
    color: COLORS.cyan,
    fontSize: 19,
  },

  /* TOP BAR */

  topBar: {
    width: "100%",
    maxWidth: 1100,
    height: 85,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    alignSelf: "center",
  },

  topBarDesktop: {
    height: 100,
    paddingHorizontal: 20,
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 25,
    backgroundColor: "#17183F",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  backArrow: {
    color: COLORS.cyan,
    fontSize: 19,
    marginRight: 7,
  },

  backText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  brandIcon: {
    color: COLORS.cyan,
    fontSize: 20,
  },

  brandName: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "800",
  },

  /* CARD */

  outerCard: {
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.violet,
    borderRadius: 30,
    padding: 5,
    marginTop: 35,
    marginBottom: 25,
    shadowColor: COLORS.violet,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 9,
  },

  innerCard: {
    backgroundColor: COLORS.cardInner,
    borderWidth: 1,
    borderColor: "#45417D",
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 35,
    paddingBottom: 27,
    alignItems: "center",
    overflow: "visible",
  },

  /* LOGO */

  logo: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: COLORS.purple,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: -68,
    marginBottom: 22,
    borderWidth: 4,
    borderColor: COLORS.cardInner,
    zIndex: 5,
    elevation: 5,
  },

  logoText: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: "bold",
    fontFamily: "Georgia",
  },

  logoStar: {
    color: COLORS.cyan,
    fontSize: 12,
    marginTop: -15,
  },

  /* HEADING */

  heading: {
    color: COLORS.white,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 8,
    letterSpacing: -0.5,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 22,
  },

  divider: {
    width: "90%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    gap: 12,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#514C83",
  },

  dividerIcon: {
    fontSize: 19,
    color: COLORS.cyan,
  },

  /* INPUTS */

  inputGroup: {
    width: "100%",
    marginBottom: 17,
  },

  inputLabel: {
    color: "#E5E1FF",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 9,
    marginLeft: 3,
  },

  inputBox: {
    width: "100%",
    height: 54,
    borderWidth: 1.3,
    borderColor: "#55518A",
    borderRadius: 15,
    backgroundColor: "#131538",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  inputIcon: {
    fontSize: 20,
    color: COLORS.cyan,
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.white,
    paddingVertical: 8,
    outlineStyle: "none",
  } as any,

  showPassword: {
    color: COLORS.cyan,
    fontSize: 12,
    fontWeight: "700",
    paddingLeft: 5,
  },

  /* LOGIN BUTTON */

  loginButton: {
    width: "100%",
    height: 55,
    backgroundColor: COLORS.purple,
    borderRadius: 16,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.violet,
    shadowColor: COLORS.purple,
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 5,
  },

  loginText: {
    fontSize: 17,
    color: COLORS.white,
    fontWeight: "800",
  },

  loginArrow: {
    position: "absolute",
    right: 20,
    fontSize: 25,
    color: COLORS.white,
  },

  /* SIGNUP */

  bottomDivider: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginTop: 25,
    marginBottom: 20,
    gap: 12,
  },

  orText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.muted,
    letterSpacing: 1.5,
  },

  signupButton: {
    width: "100%",
    height: 49,
    borderWidth: 1.3,
    borderColor: COLORS.violet,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#202052",
  },

  signupText: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.white,
  },

  signupArrow: {
    position: "absolute",
    right: 17,
    color: COLORS.cyan,
    fontSize: 20,
  },

  footerText: {
    color: "#A9A9D3",
    fontSize: 11,
    marginTop: 20,
    letterSpacing: 1,
  },

  bottomText: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: "auto",
    paddingTop: 15,
    paddingBottom: 15,
    letterSpacing: 0.5,
  },
});
