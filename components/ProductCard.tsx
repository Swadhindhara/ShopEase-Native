import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { HeartIcon, StarIcon } from "phosphor-react-native";
import { router } from "expo-router";

const ProductCard = () => {
  return (
    <Pressable style={styles.card} onPress={() => router.push('/product/1')}>
      <View style={styles.top}>
        <Image
          source={{ uri: "https://ik.imagekit.io/jf33aeziv/92619.jpg" }}
          style={{
            width: "100%",
            height: 200,
            borderRadius: 12,
            resizeMode: "cover",
            objectFit: 'cover'
          }}
        />
        <View style={styles.wishlist}>
          <HeartIcon size={16} />
        </View>
      </View>
      <View style={styles.bottom}>
        <Text style={styles.title}>
          Yellow Floral Embroidered Tiered Dress with Sheer Cape
        </Text>
        <View style={styles.details}>
          <View style={styles.price}>
            <Text style={{ fontWeight: "600", fontSize: 20 }}>₹200</Text>
            <Text
              style={{
                fontSize: 15,
                color: "#727171",
                textDecorationLine: "line-through",
              }}
            >
              ₹9699
            </Text>
          </View>
          <View style={styles.rating}>
            <StarIcon color="#ffe032" weight="fill" size={16}/>
            <Text style={{fontWeight: "400", fontSize: 16 }}>4.8</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 12,
    // borderWidth: 1
  },
  top: {
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
    aspectRatio: 1,
    position: "relative",
  },
  wishlist: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#f1f1f1",
    borderRadius: 50,
    height: 25,
    width: 25,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9,
  },
  bottom: {
    paddingVertical: 8,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 2
  },
  title: {
    fontWeight: 500,
    color: "#000",
    lineHeight: 18,
    fontSize: 14,
  },
  price: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    marginTop: 6,
  },
  rating: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
});
