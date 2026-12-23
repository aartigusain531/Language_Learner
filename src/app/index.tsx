
import React, { useEffect, useRef } from "react";
import {
  View,
  Image,
  StyleSheet,
  Animated,
  useWindowDimensions,
  StatusBar,
} from "react-native";
import { router } from "expo-router";

export default function SplashScreen() {
  const { width, height } = useWindowDimensions();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  const isWideScreen = width > 700;

  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 35,
        useNativeDriver: true,
      }),
    ]);

    animation.start();

    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 3000);

    return () => {
      clearTimeout(timer);
      animation.stop();
    };
  }, [fadeAnim, scaleAnim]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <Animated.View
        style={[
          styles.imageContainer,
          {
            width: isWideScreen
              ? Math.min(height * 0.75, 650)
              : width * 0.96,
            height: isWideScreen ? height * 0.9 : height * 0.8,
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Image
          source={require("../../assets/images/splash.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#08001F",
    alignItems: "center",
    justifyContent: "center",
  },

  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    height: "100%",
  },
});
