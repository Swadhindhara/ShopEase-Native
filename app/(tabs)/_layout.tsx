import { router, Tabs } from "expo-router";
import {
  HouseIcon,
  HeartIcon,
  ShoppingCartIcon,
  PackageIcon,
  UserIcon,
} from "phosphor-react-native";
import { StyleSheet, View } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1DC464",
        tabBarInactiveTintColor: "#616161",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <HouseIcon
              size={size}
              color={color}
              weight={focused ? "fill" : "regular"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="products"
        options={{
          title: "Products",
          tabBarIcon: ({ color, size, focused }) => (
            <PackageIcon
              size={size}
              color={color}
              weight={focused ? "fill" : "regular"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ width: size, height: size }}>
              <ShoppingCartIcon
                size={size}
                color={color}
                weight={focused ? "fill" : "regular"}
              />

              {/* Green dot */}
              <View style={styles.dot} />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="wishlist"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color, size, focused }) => (
            <HeartIcon
              size={size}
              color={color}
              weight={focused ? "fill" : "regular"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <UserIcon
              size={size}
              color={color}
              weight={focused ? "fill" : "regular"}
            />
          ),
        }}
        listeners={{
          tabPress: (e) => {
            const authenticated = false;
            if(!authenticated){
              e.preventDefault()
              router.push('/(auth)/Login')
            }
          }
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  dot: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#1DC464",
    borderWidth: 1.5,
    borderColor: "#fff", // makes it clean on any bg
  },
});
