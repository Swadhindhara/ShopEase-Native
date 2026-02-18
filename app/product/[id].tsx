import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Image } from "expo-image";
import {
  CaretLeftIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  StarIcon,
} from "phosphor-react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import InfoSection from "@/components/InfoSection";
import ProductCard from "@/components/ProductCard";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const colors = ["red", "yellow", "pink", "green", "blue", "black"];

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const [openSection, setOpenSection] = useState(null);

  const [selectedSize, setSelectedSize] = useState("S");
  const [selectedColor, setSelectedColor] = useState("yellow");
  const [quantity, setQuantity] = useState(1);
  const [expanded, setExpanded] = useState(false);

  return (
    // <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>

    // </SafeAreaView>
    <ScrollView
      style={[styles.container, { marginTop: Platform.OS === "ios" ? 0 : 30 }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.top}>
        <View style={styles.imageShadow}>
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: "https://ik.imagekit.io/jf33aeziv/92619.jpg" }}
              style={styles.image}
            />
          </View>
        </View>
        <View style={styles.buttons}>
          <Pressable style={styles.back} onPress={() => router.back()}>
            <CaretLeftIcon />
          </Pressable>
          <Pressable style={styles.wishlist}>
            <HeartIcon weight="fill" color="#1DC464" />
          </Pressable>
        </View>
      </View>
      <View style={styles.bottom}>
        <Text style={{ fontSize: 24, fontWeight: "500" }}>
          Yellow Floral Embroidered Tiered Dress with Sheer Cape
        </Text>
        <View style={styles.details}>
          <View style={styles.price}>
            <Text style={styles.priceText}>₹7899</Text>
            <Text
              style={{
                textDecorationLine: "line-through",
                color: "#777",
                fontSize: 16,
              }}
            >
              ₹9999
            </Text>
          </View>
          <View style={styles.rating}>
            <StarIcon color="rgb(255, 230, 7)" weight="fill" size={18} />
            <Text style={{ fontSize: 18, color: "#000" }}>4.2</Text>
            <Text style={{ color: "#777" }}> (126 reviews)</Text>
          </View>
        </View>
        <View style={styles.content}>
          <View style={styles.sizeBox}>
            <View style={styles.size}>
              <Text style={{ fontSize: 22, fontWeight: 500 }}>Size:</Text>
              <Text style={{ fontSize: 22, fontWeight: 400, color: "#2d2d2d" }}>
                {selectedSize}
              </Text>
            </View>
            <View style={styles.sizes}>
              {sizes.map((item, index) => (
                <Pressable
                  onPress={() => setSelectedSize(item)}
                  key={index}
                  style={[
                    styles.sizeValue,
                    selectedSize === item && styles.selectedSize,
                  ]}
                >
                  <Text
                    style={[
                      { fontSize: 18, fontWeight: 500 },
                      selectedSize === item && { color: "#fff" },
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View style={styles.colorBox}>
            <View style={styles.size}>
              <Text style={{ fontSize: 22, fontWeight: 500 }}>
                Selected Color:
              </Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: 400,
                  color: "#2d2d2d",
                  textTransform: "capitalize",
                  borderWidth: 1,
                  borderColor: "#ffff",
                }}
              >
                {selectedColor}
              </Text>
            </View>
            <View style={styles.sizes}>
              {colors.map((item, index) => (
                <Pressable
                  onPress={() => setSelectedColor(item)}
                  key={index}
                  style={[styles.colorValue, { backgroundColor: item }]}
                >
                  {selectedColor === item && (
                    <View
                      style={{
                        width: 14,
                        height: 14,
                        backgroundColor: "#fff",
                        borderRadius: 50,
                      }}
                    />
                  )}
                </Pressable>
              ))}
            </View>
          </View>
        </View>
        <View style={styles.quantityBox}>
          <Text style={{ fontSize: 22, fontWeight: 500 }}>Quantity: </Text>
          <View style={styles.qunatityButtons}>
            <Pressable
              onPress={() => setQuantity(quantity - 1)}
              style={styles.qunatityButton}
              disabled={quantity <= 1}
            >
              <MinusIcon size={18} />
            </Pressable>
            <View style={{ width: 20, alignItems: "center" }}>
              <Text style={{ fontSize: 20 }}>{quantity}</Text>
            </View>
            <Pressable
              onPress={() => setQuantity(quantity + 1)}
              style={styles.qunatityButton}
            >
              <PlusIcon size={18} />
            </Pressable>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginTop: 20,
          }}
        >
          <TouchableOpacity style={styles.addToCart}>
            <ShoppingBagIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.BuyNow}>
            <Text style={styles.addCartText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.description}>
          <Text style={styles.heading}>Description</Text>

          <Text style={styles.text} numberOfLines={expanded ? undefined : 3}>
            This yellow floral embroidered tiered dress with sheer cape is a
            stunning piece that combines elegance and femininity. The dress
            features intricate floral embroidery throughout, adding a touch of
            sophistication to the design. The tiered silhouette creates a flowy
            and romantic look, while the sheer cape adds an ethereal and
            whimsical element. Perfect for special occasions or a stylish day
            out, this dress is sure to make you stand out with its unique and
            eye-catching design.
          </Text>

          <Pressable onPress={() => setExpanded(!expanded)}>
            <Text style={styles.readMore}>
              {expanded ? "Read Less" : "Read More"}
            </Text>
          </Pressable>
        </View>

        <InfoSection
          title="Care Instructions"
          sectionKey="care"
          openSection={openSection}
          setOpenSection={setOpenSection}
          content="• Dry clean recommended
• Do not bleach
• Steam iron only
• Store in a cool, dry place
• Handle embroidery with care"
        />

        <InfoSection
          title="Return & Refund Policy"
          sectionKey="return"
          openSection={openSection}
          setOpenSection={setOpenSection}
          content="You can return this product within 7 days of delivery. The item must be unused, unwashed, and in original packaging. Refunds are processed within 5-7 business days after inspection."
        />

        <InfoSection
          title="Shipping Information"
          sectionKey="shipping"
          openSection={openSection}
          setOpenSection={setOpenSection}
          content="• Free shipping on orders above ₹1999
• Delivery time: 3-5 business days
• Express delivery available in select cities"
        />
        <View style={styles.description}>
          <Text style={styles.heading}>You May Also Like</Text>
          <View style={{ marginTop: 14, flexDirection: "row", justifyContent:'space-between', flexWrap: "wrap" }}>
            {
              [1, 2, 3, 4, 5, 6].map((item) => (
                <View style={{ width: "48%", marginBottom: 14 }} key={item}>
                  <ProductCard  />
                </View>
              ))
            }
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffff",
  },
  top: {
    position: "relative",
  },
  imageShadow: {
    // borderBottomLeftRadius: 40,
    // borderBottomRightRadius: 40,

    // ⭐ Shadow (iOS)
    shadowColor: "#767676",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,

    // ⭐ Shadow (Android)
    elevation: 8,
    backgroundColor: "#fff",
  },

  imageWrapper: {
    overflow: "hidden",
    // borderBottomLeftRadius: 40,
    // borderBottomRightRadius: 40,
  },

  image: {
    width: "100%",
    aspectRatio: 2 / 3,
    resizeMode: "cover",
  },
  buttons: {
    position: "absolute",
    top: 52,
    flexDirection: "row",
    paddingHorizontal: 16,
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 8,
  },
  wishlist: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 8,
  },
  bottom: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  price: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  priceText: {
    fontSize: 20,
    fontWeight: 600,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  content: {
    marginTop: 14,
  },
  sizeBox: {
    gap: 8,
  },
  size: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  sizes: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  sizeValue: {
    borderWidth: 1,
    borderRadius: 12,
    height: 45,
    width: 45,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#ddd",
  },
  selectedSize: {
    borderColor: "#1DC464",
    backgroundColor: "#1DC464",
  },
  colorBox: {
    gap: 8,
    marginTop: 14,
  },
  colorValue: {
    width: 30,
    height: 30,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  BuyNow: {
    backgroundColor: "#1DC464",
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: "center",
    flex: 1,
  },
  addCartText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#fff",
  },
  addToCart: {
    backgroundColor: "#e6e6e6",
    padding: 12,
    borderRadius: 50,
  },
  quantityBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 20,
  },
  qunatityButton: {
    borderWidth: 1,
    borderRadius: 10,
    height: 30,
    width: 30,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#bcbcbc",
  },
  qunatityButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  description: {
    marginTop: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "600",
  },
  text: {
    fontSize: 16,
    color: "#2d2d2d",
    marginTop: 8,
    lineHeight: 22,
  },
  readMore: {
    color: "#000",
    marginTop: 6,
    fontWeight: "600",
  },
});
