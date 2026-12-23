
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
} from "react-native";
import { router } from "expo-router";

export default function WelcomeScreen() {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.7)).current;
  const float = useRef(new Animated.Value(0)).current;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const entrance = Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 35,
        useNativeDriver: true,
      }),
    ]);

    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -10,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    entrance.start();
    floating.start();

    Animated.timing(progress, {
      toValue: 1,
      duration: 2600,
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      router.replace("/");
    }, 3000);

    return () => {
      clearTimeout(timer);
      entrance.stop();
      floating.stop();
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Background glows */}
      <View style={styles.glow1} />
      <View style={styles.glow2} />

      {/* Stars */}
      {Array.from({ length: 18 }).map((_, i) => (
        <Text
          key={i}
          style={[
            styles.star,
            {
              top: `${(i * 17 + 8) % 90}%`,
              left: `${(i * 29 + 5) % 95}%`,
              opacity: 0.4 + (i % 5) * 0.12,
              fontSize: 10 + (i % 3) * 6,
            },
          ]}
        >
          ✦
        </Text>
      ))}

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fade,
            transform: [
              { scale },
              { translateY: float },
            ],
          },
        ]}
      >
        {/* Alien mascot */}
        <View style={styles.mascotArea}>
          <View style={styles.orbit} />
          <View style={styles.antennaLeft} />
          <View style={styles.antennaRight} />
          <View style={styles.antennaBallLeft} />
          <View style={styles.antennaBallRight} />

          <View style={styles.alien}>
            <View style={styles.eyesRow}>
              <View style={styles.eye}>
                <View style={styles.pupil} />
              </View>
              <View style={styles.eye}>
                <View style={styles.pupil} />
              </View>
            </View>

            <View style={styles.mouth}>
              <View style={styles.tongue} />
            </View>

            <View style={styles.cheekLeft} />
            <View style={styles.cheekRight} />
          </View>
        </View>

        {/* Brand */}
        <Text style={styles.language}>LANGUAGE</Text>
        <Text style={styles.galaxy}>GALAXY</Text>

        <View style={styles.divider} />

        <Text style={styles.tagline}>
          Your universe of languages
        </Text>

        <Text style={styles.subtitle}>
          Discover. Learn. Connect.
        </Text>
      </Animated.View>

      {/* Loading */}
      <View style={styles.loadingArea}>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0%", "100%"],
                }),
              },
            ]}
          />
        </View>

        <Text style={styles.loadingText}>
          PREPARING YOUR UNIVERSE...
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#08001F",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  glow1: {
    position: "absolute",
    width: 350,
    height: 350,
    borderRadius: 200,
    backgroundColor: "#713CEB",
    opacity: 0.16,
    top: -150,
    left: -120,
  },

  glow2: {
    position: "absolute",
    width: 350,
    height: 350,
    borderRadius: 200,
    backgroundColor: "#087BAA",
    opacity: 0.17,
    bottom: -150,
    right: -120,
  },

  star: {
    position: "absolute",
    color: "#C8B7FF",
  },

  content: {
    alignItems: "center",
    justifyContent: "center",
  },

  mascotArea: {
    width: 230,
    height: 220,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  orbit: {
    position: "absolute",
    width: 215,
    height: 125,
    borderWidth: 3,
    borderColor: "#A65CFF",
    borderRadius: 120,
    transform: [{ rotate: "-18deg" }],
  },

  antennaLeft: {
    position: "absolute",
    width: 6,
    height: 42,
    backgroundColor: "#55DDF5",
    top: 4,
    left: 79,
    transform: [{ rotate: "-25deg" }],
    borderRadius: 5,
  },

  antennaRight: {
    position: "absolute",
    width: 6,
    height: 42,
    backgroundColor: "#55DDF5",
    top: 4,
    right: 79,
    transform: [{ rotate: "25deg" }],
    borderRadius: 5,
  },

  antennaBallLeft: {
    position: "absolute",
    width: 22,
    height: 22,
    borderRadius: 15,
    backgroundColor: "#F36BCE",
    top: -5,
    left: 65,
  },

  antennaBallRight: {
    position: "absolute",
    width: 22,
    height: 22,
    borderRadius: 15,
    backgroundColor: "#F36BCE",
    top: -5,
    right: 65,
  },

  alien: {
    width: 160,
    height: 155,
    borderRadius: 85,
    backgroundColor: "#55DDF5",
    borderWidth: 4,
    borderColor: "#B5F5FF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#55DDF5",
    shadowOpacity: 0.8,
    shadowRadius: 22,
    elevation: 15,
  },

  eyesRow: {
    flexDirection: "row",
    gap: 18,
    marginTop: 8,
  },

  eye: {
    width: 43,
    height: 48,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  pupil: {
    width: 29,
    height: 34,
    borderRadius: 20,
    backgroundColor: "#21105B",
  },

  mouth: {
    width: 49,
    height: 27,
    backgroundColor: "#32105F",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    marginTop: 9,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  tongue: {
    width: 22,
    height: 10,
    backgroundColor: "#F36BCE",
    borderRadius: 12,
  },

  cheekLeft: {
    position: "absolute",
    width: 17,
    height: 9,
    borderRadius: 10,
    backgroundColor: "#F36BCE",
    left: 15,
    top: 91,
  },

  cheekRight: {
    position: "absolute",
    width: 17,
    height: 9,
    borderRadius: 10,
    backgroundColor: "#F36BCE",
    right: 15,
    top: 91,
  },

  language: {
    fontSize: 34,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 3,
  },

  galaxy: {
    fontSize: 48,
    fontWeight: "900",
    color: "#55DDF5",
    letterSpacing: 5,
    textShadowColor: "#713CEB",
    textShadowRadius: 15,
  },

  divider: {
    width: 80,
    height: 4,
    borderRadius: 5,
    backgroundColor: "#F36BCE",
    marginTop: 12,
  },

  tagline: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 18,
    letterSpacing: 0.5,
  },

  subtitle: {
    color: "#AFA6D8",
    fontSize: 12,
    marginTop: 8,
    letterSpacing: 2,
  },

  loadingArea: {
    position: "absolute",
    bottom: "9%",
    width: "75%",
    maxWidth: 320,
    alignItems: "center",
  },

  progressTrack: {
    width: "100%",
    height: 6,
    backgroundColor: "#29204D",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#55DDF5",
    borderRadius: 10,
  },

  loadingText: {
    color: "#BBA5FF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    marginTop: 14,
  },
});
