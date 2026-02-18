import React, { useEffect } from "react";
import {
  Text,
  StyleSheet,
  ImageBackground,
  View,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn } from "react-native-reanimated";

export default function StartScreen() {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      router.replace("/(tabs)");
    }, 2000);
  }, []);

  return (
    <ImageBackground
      source={{uri: 'https://ik.imagekit.io/jf33aeziv/2148905700.jpg'}}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* Gradient overlay */}
      <LinearGradient
        colors={["rgba(0,0,0,0.7)", "rgba(0,0,0,0.4)", "rgba(0,0,0,0.7)"]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View
        entering={FadeIn.duration(800)}
        style={styles.content}
      >
        <Text style={styles.title}>ShopEase</Text>
        <Text style={styles.subtitle}>Smart shopping made simple</Text>

        <ActivityIndicator
          size="small"
          color="#fff"
          style={{ marginTop: 28 }}
        />
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },

  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 42,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.85)",
    marginTop: 6,
  },
});
