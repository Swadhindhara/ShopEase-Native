import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Image } from "expo-image";
import google from "../../assets/images/googleLogo.png";

const Login = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to ShopEase</Text>
        <Text style={styles.subtitle}>
          Sign in to start shopping for your little ones
        </Text>
      </View>

      <TouchableOpacity activeOpacity={0.5} style={styles.googleButton}>
        <Image
          source={google}
          contentFit="contain"
          style={styles.logo}
        />
        <Text style={styles.googleText}>Continue with Google</Text>
      </TouchableOpacity>

      <Text style={styles.terms}>
        By continuing, you agree to our Terms & Privacy Policy
      </Text>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 30,
    backgroundColor: "#fff",
    alignItems: 'center',
    height: 400
  },

  header: {
    marginBottom: 30,
    alignItems: 'center'
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    lineHeight: 20,
  },

  googleButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    paddingVertical: 14,
    width: '100%',
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,

    // Soft premium shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },

  googleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },

  logo: {
    width: 24,
    height: 24,
  },

  terms: {
    marginTop: 18,
    fontSize: 12,
    color: "#999",
    textAlign: "center",
  },
});
