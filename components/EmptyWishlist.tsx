import { View, Text, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";

export default function EmptyWishlist() {
  return (
    <View style={styles.container}>
      <LottieView
        source={require("../assets/lottie/NoItems.json")}
        autoPlay
        loop
        style={{ width: 220, height: 220 }}
      />

      <Text style={styles.text}>Your wishlist is empty</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1
  },
  text: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: 400,
    color: "#777",
  },
});
