
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  ViewStyle,
} from "react-native";
import Svg, { Circle, Ellipse } from "react-native-svg";
import { router } from "expo-router";

const C = {
  navy: "#080B2B",
  purple: "#713CEB",
  violet: "#A65CFF",
  pink: "#F36BCE",
  cyan: "#55DDF5",
  white: "#FFFFFF",
  muted: "#C4C8E9",
};

function Stars() {
  const stars = [
    { top: "8%", left: "12%", size: 15 },
    { top: "17%", right: "12%", size: 18 },
    { top: "36%", left: "7%", size: 13 },
    { top: "55%", right: "8%", size: 15 },
    { top: "75%", left: "15%", size: 17 },
    { top: "88%", right: "18%", size: 12 },
    { top: "28%", right: "30%", size: 12 },
    { top: "65%", left: "45%", size: 14 },
  ];

  return (
    <View style={styles.stars} pointerEvents="none">
      {stars.map((star, index) => (
        <Text
          key={index}
          style={[
            styles.star,
            {
            
            },
          ]}
        >
          ✦
        </Text>
      ))}
    </View>
  );
}

function Planet({ size = 120 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 130 130">
      <Ellipse
        cx="65"
        cy="65"
        rx="61"
        ry="23"
        fill="none"
        stroke={C.pink}
        strokeWidth="2"
        transform="rotate(-25 65 65)"
      />

      <Circle cx="65" cy="65" r="35" fill={C.purple} />

      <Circle
        cx="53"
        cy="51"
        r="11"
        fill={C.violet}
        opacity="0.7"
      />
    </Svg>
  );
}

function LanguageCard({
  flag,
  title,
  language,
  style,
}: {
  flag: string;
  title: string;
  language: string;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.languageCard, style]}>
      <Text style={styles.flag}>{flag}</Text>

      <View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{language}</Text>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const { width } = useWindowDimensions();

  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const mascotSize = isMobile ? 165 : isTablet ? 205 : 245;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={C.navy}
      />

      <View style={styles.screen}>
        <Stars />

        <View style={styles.glowOne} />
        <View style={styles.glowTwo} />
        <View style={styles.glowThree} />

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}

          <View
            style={[
              styles.header,
              isDesktop && styles.headerDesktop,
            ]}
          >
            <View style={styles.brand}>
              <View style={styles.brandIcon}>
                <Text style={styles.brandAlien}>👽</Text>
              </View>

              <Text
                style={[
                  styles.brandName,
                  { fontSize: isMobile ? 20 : 27 },
                ]}
              >
                Language Galaxy
              </Text>
            </View>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => router.push("/Login")}
              activeOpacity={0.8}
            >
              <Text style={styles.loginText}>Log in →</Text>
            </TouchableOpacity>
          </View>

          {/* HERO SECTION */}

          <View
            style={[
              styles.hero,
              isDesktop && styles.heroDesktop,
            ]}
          >
            {/* LEFT CONTENT */}

            <View
              style={[
                styles.heroContent,
                isDesktop && styles.heroContentDesktop,
              ]}
            >
              <View style={styles.label}>
                <View style={styles.labelDot} />

                <Text style={styles.labelText}>
                  YOUR LANGUAGE ADVENTURE STARTS HERE
                </Text>
              </View>

              <Text
                style={[
                  styles.heading,
                  {
                    fontSize: isDesktop
                      ? 59
                      : isTablet
                      ? 53
                      : 37,

                    lineHeight: isDesktop
                      ? 70
                      : isTablet
                      ? 64
                      : 47,

                    textAlign: isDesktop ? "left" : "center",
                  },
                ]}
              >
                Explore{"\n"}
                Languages.{"\n"}
                <Text style={styles.headingAccent}>
                  Discover Worlds.
                </Text>
              </Text>

              <Text
                style={[
                  styles.description,
                  isDesktop && styles.descriptionDesktop,
                  {
                    textAlign: isDesktop ? "left" : "center",
                  },
                ]}
              >
                Learn new languages, explore different
                cultures, and connect with people
                around the world.
              </Text>

              {/* BUTTONS */}

              <View
                style={[
                  styles.actions,
                  isDesktop && styles.actionsDesktop,
                ]}
              >
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => router.push("/signup")}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryText}>
                    Start Your Journey
                  </Text>

                  <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => router.push("/Login")}
                  activeOpacity={0.85}
                >
                  <Text style={styles.secondaryText}>
                    I already have an account
                  </Text>
                </TouchableOpacity>
              </View>

              {/* TAGLINE */}

              <View
                style={[
                  styles.tagline,
                  isDesktop && styles.taglineDesktop,
                ]}
              >
                <Text style={styles.taglineText}>LEARN</Text>
                <Text style={styles.taglineDot}>✦</Text>
                <Text style={styles.taglineText}>EXPLORE</Text>
                <Text style={styles.taglineDot}>✦</Text>
                <Text style={styles.taglineText}>CONNECT</Text>
              </View>
            </View>

            {/* RIGHT ILLUSTRATION */}

            <View
              style={[
                styles.illustration,
                {
                  height: isMobile ? 310 : isTablet ? 390 : 480,
                  width: isDesktop ? "52%" : "100%",
                },
              ]}
            >
              <View style={styles.planetPosition}>
                <Planet size={isMobile ? 120 : 190} />
              </View>

              {/* MASCOT */}

              <View
                style={[
                  styles.mascot,
                  {
                    width: mascotSize,
                    height: mascotSize,
                    borderRadius: mascotSize / 2,
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: isMobile ? 82 : isTablet ? 105 : 125,
                  }}
                >
                  👽
                </Text>

                <Text style={styles.mascotText}>
                  Let's Explore!
                </Text>
              </View>

              {/* LANGUAGE CARDS */}

              <LanguageCard
                flag="🇬🇧"
                title="Hello!"
                language="English"
                style={styles.english}
              />

              <LanguageCard
                flag="🇫🇷"
                title="Bonjour!"
                language="French"
                style={styles.french}
              />

              <LanguageCard
                flag="🇯🇵"
                title="こんにちは"
                language="Japanese"
                style={styles.japanese}
              />

              <View style={styles.smallPlanet}>
                <Planet size={95} />
              </View>
            </View>
          </View>

          {/* FOOTER */}

          <View style={styles.footer}>
            <View style={styles.footerContent}>
              <Text style={styles.footerBrand}>
                LANGUAGE GALAXY
              </Text>

              <View style={styles.footerDivider} />

              <Text style={styles.footerText}>
                Your universe of languages.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.navy,
  },

  screen: {
    flex: 1,
    backgroundColor: C.navy,
    overflow: "hidden",
  },

  scroll: {
    flex: 1,
    width: "100%",
  },

  scrollContent: {
    flexGrow: 1,
    width: "100%",
    alignItems: "center",
  },

  /* STARS */

  stars: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 0,
  },

  star: {
    position: "absolute",
    color: C.white,
    textShadowColor: C.cyan,
    textShadowRadius: 12,
  },

  /* BACKGROUND GLOWS */

  glowOne: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: C.purple,
    opacity: 0.18,
    top: -130,
    left: -130,
  },

  glowTwo: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: C.pink,
    opacity: 0.12,
    right: -130,
    top: "35%",
  },

  glowThree: {
    position: "absolute",
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: C.cyan,
    opacity: 0.08,
    bottom: -170,
    left: "20%",
  },

  /* HEADER */

  header: {
    width: "100%",
    minHeight: 78,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 5,
  },

  headerDesktop: {
    maxWidth: 1240,
    minHeight: 105,
    paddingHorizontal: 35,
    alignSelf: "center",
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  brandIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#29235F",
    borderWidth: 1,
    borderColor: C.violet,
    alignItems: "center",
    justifyContent: "center",
  },

  brandAlien: {
    fontSize: 25,
  },

  brandName: {
    fontWeight: "900",
    color: C.white,
    letterSpacing: -0.5,
  },

  loginButton: {
    borderWidth: 1.5,
    borderColor: C.violet,
    borderRadius: 30,
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: "#17123D",
  },

  loginText: {
    fontSize: 14,
    fontWeight: "700",
    color: C.white,
  },

  /* HERO */

  hero: {
    width: "100%",
    maxWidth: 1240,
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 35,
    zIndex: 2,
  },

  heroDesktop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 35,
    paddingTop: 25,
    paddingBottom: 25,
    alignSelf: "center",
    flex: 1,
  },

  heroContent: {
    width: "100%",
    alignItems: "center",
  },

  heroContentDesktop: {
    width: "48%",
    alignItems: "flex-start",
    paddingRight: 15,
  },

  /* LABEL */

  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: "#7655B9",
    borderRadius: 30,
    backgroundColor: "#17123D",
  },

  labelDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: C.cyan,
  },

  labelText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#DCD5FF",
  },

  /* HEADING */

  heading: {
    fontWeight: "900",
    color: C.white,
    letterSpacing: -1.5,
    marginTop: 25,
  },

  headingAccent: {
    color: C.cyan,
  },

  description: {
    fontSize: 14,
    lineHeight: 24,
    color: C.muted,
    marginTop: 16,
    paddingHorizontal: 12,
    maxWidth: 540,
  },

  descriptionDesktop: {
    paddingHorizontal: 0,
    fontSize: 16,
    lineHeight: 27,
    marginTop: 20,
    maxWidth: 470,
  },

  /* ILLUSTRATION */

  illustration: {
    maxWidth: 650,
    alignSelf: "center",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },

  planetPosition: {
    position: "absolute",
    top: 10,
    alignSelf: "center",
    opacity: 0.45,
  },

  smallPlanet: {
    position: "absolute",
    left: "2%",
    bottom: 0,
    opacity: 0.65,
  },

  /* MASCOT */

  mascot: {
    backgroundColor: "#211B52",
    borderWidth: 2,
    borderColor: C.violet,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: C.violet,
    shadowOpacity: 0.65,
    shadowRadius: 25,
    elevation: 10,
    zIndex: 2,
  },

  mascotText: {
    color: C.cyan,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 5,
  },

  /* LANGUAGE CARDS */

  languageCard: {
    position: "absolute",
    zIndex: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#211B52",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#7053BC",
    paddingVertical: 10,
    paddingHorizontal: 11,
    elevation: 5,
    shadowColor: C.purple,
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },

  flag: {
    fontSize: 22,
  },

  cardTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: C.white,
  },

  cardSubtitle: {
    fontSize: 10,
    color: C.muted,
    marginTop: 3,
  },

  english: {
    left: "0%",
    top: "24%",
  },

  french: {
    right: "0%",
    top: "32%",
  },

  japanese: {
    right: "12%",
    bottom: "0%",
  },

  /* BUTTONS */

  actions: {
    width: "100%",
    maxWidth: 440,
    gap: 12,
    marginTop: 24,
  },

  actionsDesktop: {
    alignSelf: "flex-start",
    maxWidth: 400,
  },

  primaryButton: {
    height: 59,
    backgroundColor: C.purple,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: C.violet,
    shadowColor: C.purple,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 5,
  },

  primaryText: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },

  arrow: {
    position: "absolute",
    right: 20,
    color: C.white,
    fontSize: 22,
  },

  secondaryButton: {
    height: 54,
    borderWidth: 1.5,
    borderColor: "#8062C9",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#17123D",
  },

  secondaryText: {
    color: "#E8E2FF",
    fontSize: 13,
    fontWeight: "700",
  },

  /* TAGLINE */

  tagline: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 11,
    marginTop: 26,
    marginBottom: 30,
  },

  taglineDesktop: {
    justifyContent: "flex-start",
    alignSelf: "flex-start",
    marginTop: 25,
  },

  taglineText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
    color: "#DAD4FF",
  },

  taglineDot: {
    color: C.cyan,
    fontSize: 13,
  },

  /* FOOTER */

  footer: {
    width: "100%",
    backgroundColor: "#11113B",
    borderTopWidth: 1,
    borderTopColor: "#413174",
    marginTop: "auto",
    zIndex: 3,
  },

  footerContent: {
    minHeight: 75,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    paddingHorizontal: 12,
    flexWrap: "wrap",
  },

  footerBrand: {
    color: C.white,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 2,
  },

  footerDivider: {
    width: 1,
    height: 23,
    backgroundColor: C.violet,
  },

  footerText: {
    color: C.muted,
    fontSize: 12,
    fontStyle: "italic",
  },
});
