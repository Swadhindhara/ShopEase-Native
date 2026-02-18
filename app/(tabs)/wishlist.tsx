import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { HeartIcon, TrashIcon } from "phosphor-react-native";
import EmptyWishlist from "@/components/EmptyWishlist";

const INITIAL_DATA = [
  {
    id: "1",
    title: "Yellow Floral Embroidered Tiered Dress with Sheer Cape",
    price: 799,
    originalPrice: 999,
    image: "https://ik.imagekit.io/jf33aeziv/92619.jpg",
  },
  {
    id: "2",
    title: "White Sweater Embroidered Dress",
    price: 499,
    originalPrice: 799,
    image: "https://ik.imagekit.io/jf33aeziv/2148329773.jpg",
  },
  {
    id: "3",
    title: "Red Checked Casual Shirt",
    price: 1299,
    originalPrice: 1599,
    image: "https://ik.imagekit.io/jf33aeziv/2148445672.jpg",
  },
  {
    id: "4",
    title: "Red Checked Casual Shirt",
    price: 1299,
    originalPrice: 1599,
    image:
      "https://ik.imagekit.io/jf33aeziv/2147825040.jpg?updatedAt=1770662272584",
  },
];

const WishlistCard = ({ item, onRemove }) => {
  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          contentFit="cover"
        />

        {/* Heart */}
        <Pressable style={styles.heart} onPress={() => onRemove(item.id)}>
          <TrashIcon weight="fill" size={16} color="#ff4d4f" />
        </Pressable>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>
          {item.title}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{item.price}</Text>

          <Text style={styles.oldPrice}>₹{item.originalPrice}</Text>
        </View>

        {/* Add to cart */}
        <Pressable style={styles.cartBtn}>
          <Text style={styles.cartText}>Move to Cart</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default function wishlist() {
  const [wishlist, setWishlist] = useState(INITIAL_DATA);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // simulate API call
    setTimeout(() => {
      setWishlist(INITIAL_DATA); // or fetch again
      setRefreshing(false);
    }, 1200);
  };

  const removeItem = (id) => {
    setWishlist((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Header */}
      <Text style={styles.header}>My Wishlist</Text>

      <FlatList
        data={wishlist}
        numColumns={2}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#1DC464"]}
            tintColor="#1DC464"
          />
        }
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ gap: 14 }}
        contentContainerStyle={{ padding: 16, gap: 16, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <WishlistCard item={item} onRemove={removeItem} />
        )}
        ListEmptyComponent={<EmptyWishlist />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    fontSize: 24,
    fontWeight: "700",
    margin: 16,
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    elevation: 2,
    paddingBottom: 10,
  },

  imageWrapper: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 14,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  heart: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 20,
  },

  info: {
    paddingHorizontal: 8,
    marginTop: 8,
  },

  title: {
    fontSize: 13,
    fontWeight: "500",
    color: "#222",
  },

  priceRow: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    marginTop: 6,
  },

  price: {
    fontWeight: "700",
    fontSize: 16,
  },

  oldPrice: {
    textDecorationLine: "line-through",
    color: "#888",
    fontSize: 13,
  },

  cartBtn: {
    marginTop: 8,
    backgroundColor: "#effff6",
    borderWidth: 1,
    borderColor: "#1DC464",
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
  },

  cartText: {
    color: "#000",
    fontSize: 14,
    fontWeight: "500",
  },

  empty: {
    textAlign: "center",
    marginTop: 80,
    color: "#888",
  },
});
