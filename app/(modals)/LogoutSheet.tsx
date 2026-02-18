import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function LogoutSheet() {
  const close = () => router.back();

  const handleLogout = () => {
    close();
    console.log("logout user");
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={{ flex: 1 }} onPress={close} />

      <View style={styles.sheet}>
        <Text style={styles.title}>Logout?</Text>
        <Text style={styles.sub}>Are you sure you want to logout?</Text>

        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={{ color: "#fff" }}>Yes, Logout</Text>
        </Pressable>

        <Pressable style={styles.cancelBtn} onPress={close}>
          <Text>Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  sheet: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    gap: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  sub: {
    color: "#666",
  },

  logoutBtn: {
    backgroundColor: "#ef4444",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  cancelBtn: {
    backgroundColor: "#eee",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
});
