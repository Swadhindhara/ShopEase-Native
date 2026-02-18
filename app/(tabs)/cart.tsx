import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Image } from "expo-image";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import {
  CaretLeftIcon,
  MinusIcon,
  PlusIcon,
  StarIcon,
  TrashIcon,
} from "phosphor-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import EmptyCart from "@/components/EmptyCart";

const CART_DATA = [
  {
    id: "1",
    title: "Yellow Floral Embroidered Tiered Dress with Sheer Cape",
    price: 799,
    originalPrice: 999,
    size: "S",
    color: "yellow",
    image: "https://ik.imagekit.io/jf33aeziv/92619.jpg",
    qty: 1,
  },
  {
    id: "2",
    title: "White Sweater Embroidered Tiered Dress",
    price: 499,
    originalPrice: 799,
    size: "XL",
    color: "white",
    image: "https://ik.imagekit.io/jf33aeziv/2148329773.jpg",
    qty: 2,
  },
  {
    id: "3",
    title: "Red Boy Checked Shirt Tiered Dress",
    price: 1299,
    originalPrice: 1599,
    size: "M",
    color: "red",
    image: "https://ik.imagekit.io/jf33aeziv/2148445672.jpg",
    qty: 1,
  },
];

export default function cart() {
  const [cart, setCart] = useState(CART_DATA);

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // simulate API call
    setTimeout(() => {
      setCart(CART_DATA); // or fetch again
      setRefreshing(false);
    }, 1200);
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, type) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1),
            }
          : item,
      ),
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const CartItem = ({ item }) => {
    const renderRightActions = () => (
      <Pressable onPress={() => removeItem(item.id)} style={styles.deleteBox}>
        <TrashIcon color="#fff" size={24} />
      </Pressable>
    );

    return (
      <Swipeable
        renderRightActions={renderRightActions}
        // onSwipeableOpen={() => removeItem(item.id)}
      >
        <View style={styles.card}>
          <Image
            source={{ uri: item.image }}
            style={styles.image}
            contentFit="cover"
            contentPosition="top center"
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <View
              style={{
                flexDirection: "row",
                gap: 8,
                alignItems: "center",
                marginTop: 6,
              }}
            >
              <Text style={styles.price}>₹{item.price}</Text>
              <Text
                style={{ textDecorationLine: "line-through", color: "#bdbdbd" }}
              >
                ₹{item?.originalPrice}
              </Text>
            </View>
            <Text style={{ color: "#888", marginTop: 4 }}>
              Size: {item.size}, Color: {item.color}
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 8,
              }}
            >
              <View style={styles.qtyRow}>
                <Pressable
                  onPress={() => updateQty(item.id, "dec")}
                  style={styles.qtyBtn}
                >
                  <MinusIcon size={14} />
                </Pressable>

                <Text style={styles.qtyText}>{item.qty}</Text>

                <Pressable
                  onPress={() => updateQty(item.id, "inc")}
                  style={styles.qtyBtn}
                >
                  <PlusIcon size={14} />
                </Pressable>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 2 }}
              >
                <StarIcon color="#ffe600" weight="fill" size={18} />
                <Text style={{ color: "#000", fontSize: 16 }}>4.2</Text>
                <Text style={{ color: "#969696", fontSize: 12 }}>
                  (1k+ reviews)
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Swipeable>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <CaretLeftIcon />
        </Pressable>
        <Text style={{ fontSize: 24, fontWeight: "bold", margin: 16 }}>
          My Cart
        </Text>
      </View>
      <FlatList
        data={cart}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#1DC464"]}
            tintColor="#1DC464"
          />
        }
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CartItem item={item} />}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyCart />}
      />

      {/* Sticky bottom checkout */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.total}>Total: ₹{total}</Text>
          <Text style={{ color: "#c4c4c4" }}>Delivery charges will apply.</Text>
        </View>

        <TouchableOpacity style={styles.checkoutBtn} onPress={() => router.push('/orderSummery/OrderSummery')}>
          <Text style={{ color: "#fff", fontWeight: "600", fontSize: 18 }}>
            Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  image: {
    width: 90,
    height: "100%",
    borderRadius: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
  },

  price: {
    fontSize: 18,
    fontWeight: 600,
    color: "#292929",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  qtyBtn: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 6,
  },

  qtyText: {
    fontSize: 18,
    width: 20,
    textAlign: "center",
  },

  deleteBox: {
    backgroundColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
    width: 90,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },

  total: {
    fontSize: 20,
    fontWeight: "700",
  },

  checkoutBtn: {
    backgroundColor: "#1DC464",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  header: {
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  back: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 8,
    position: "absolute",
    left: 16,
  },
});
