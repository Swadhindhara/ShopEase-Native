import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { CaretLeftIcon } from "phosphor-react-native";
import { router } from "expo-router";
import { Image } from "expo-image";

const data = [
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

const OrderSummery = () => {
  const [paymentMethod, setPaymentMethod] = useState("");
  return (
    <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
            <Pressable style={styles.back} onPress={() => router.back()}>
              <CaretLeftIcon />
            </Pressable>
            <Text style={{ fontSize: 24, fontWeight: "bold", margin: 16 }}>
              Checkout
            </Text>
          </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="automatic"
          style={{ flex: 1, paddingHorizontal: 16, paddingBottom: 24 }}
        >
          
          <Text style={{ fontSize: 20, fontWeight: "600", marginTop: 14 }}>
            Products
          </Text>
          <View style={styles.products}>
            {data.map((item) => (
              <View style={styles.product} key={item.id}>
                <Image
                  source={{ uri: item.image }}
                  contentFit="cover"
                  contentPosition="center"
                  style={styles.image}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={{ fontSize: 16, fontWeight: "500" }}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {item.title}
                  </Text>
                  <View
                    style={{ flexDirection: "row", gap: 12, marginVertical: 4 }}
                  >
                    <Text style={{ color: "#989898" }}>Size: {item.size}</Text>
                    <Text style={{ color: "#989898" }}>Qty: {item.qty}</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 8,
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ fontWeight: "600", fontSize: 16 }}>
                      Price: ₹{item.price}
                    </Text>
                    <Text
                      style={{
                        color: "#c4c4c4",
                        textDecorationLine: "line-through",
                      }}
                    >
                      ₹{item.originalPrice}
                    </Text>
                  </View>
                  <Text style={{ color: "#1DC464", marginTop: 4 }}>
                    Save{" "}
                    {(100 - (item.price / item.originalPrice) * 100).toFixed(0)}
                    % for this product
                  </Text>
                </View>
              </View>
            ))}
          </View>
          <Text style={{ fontSize: 20, fontWeight: "600", marginTop: 14 }}>
            Promo Code
          </Text>
          <Text style={{ fontSize: 12, color: "#979797", lineHeight: 22 }}>
            Apply promo code to get extra discount on your order.
          </Text>
          <View
            style={{
              marginTop: 16,
              backgroundColor: "#fff",
              padding: 16,
              borderRadius: 12,
              gap: 10,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <TextInput
              placeholder="Enter promo code"
              style={{
                backgroundColor: "#f5f5f5",
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderRadius: 8,
                flex: 1,
              }}
            />
            <TouchableOpacity
              style={{
                backgroundColor: "#1DC464",
                paddingVertical: 12,
                borderRadius: 13,
                alignItems: "center",
                width: 90,
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "600", fontSize: 18 }}>
                Apply
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              marginTop: 16,
              backgroundColor: "#fff",
              padding: 16,
              borderRadius: 12,
              gap: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={{ fontWeight: "400", fontSize: 18 }}>
                Shipping To
              </Text>
              <TouchableOpacity
                onPress={() => router.push(`/address/ChooseAddress`)}
              >
                <Text style={{ color: "#989898", fontWeight: 500 }}>
                  Change
                </Text>
              </TouchableOpacity>
            </View>
            <View>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: "#020202",
                  lineHeight: 22,
                }}
              >
                Swadhin Dhara
              </Text>
              <Text style={{ fontSize: 14, color: "#020202", lineHeight: 22 }}>
                Flat 3B, Shanti Residency, Near Railway Station, Kolkata, West
                Bengal, 700091
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#020202",
                  lineHeight: 22,
                }}
              >
                Phone No. +91 xxxxxxx210
              </Text>
            </View>
          </View>
          <Text style={{ fontSize: 20, fontWeight: "600", marginTop: 14 }}>
            Payment Method
          </Text>
          <Text style={{ fontSize: 12, color: "#979797", lineHeight: 22 }}>
            Choose your preferred payment method
          </Text>
          <View
            style={{
              marginTop: 6,
              backgroundColor: "#fff",
              padding: 16,
              borderRadius: 12,
              gap: 8,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Pressable style={[styles.paymentButton, { backgroundColor: paymentMethod === "cod" ? "#c5fadc" : "#fff" }]} onPress={() => setPaymentMethod("cod")}>
              <Text
                style={{ fontSize: 16, fontWeight: "400", wordWrap: "wrap" }}
              >
                Cash on Delivery
              </Text>
            </Pressable>
            <Pressable style={[styles.paymentButton, { backgroundColor: paymentMethod === "online" ? "#c5fadc" : "#fff" }]} onPress={() => setPaymentMethod("online")}>
              <Text style={{ fontSize: 16, fontWeight: "400" }}>
                Prepaid
              </Text>
            </Pressable>
          </View>
          <Text style={{ fontSize: 20, fontWeight: "600", marginTop: 14 }}>
            Price Breakup
          </Text>
          <Text style={{ fontSize: 12, color: "#979797", lineHeight: 22 }}>
            Price are inclusive of taxes and duties.
          </Text>
            <View style={styles.priceDetails}>
                    <View>
                      <Text style={{fontSize: 20, color: "#000", fontWeight: 600}}>Price Details</Text>
                      <Text style={{fontSize: 14, color: "#777b7e", marginTop: 4}}>Price are inclusive of all texes</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={styles.priceHeading}>Bag Total</Text>
                      <Text style={styles.priceContent}>₹4196.00</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={styles.priceHeading}>Discount on MRP</Text>
                      <Text style={[styles.priceContent, {color: '#1DC464'}]}>-₹1100.00</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={styles.priceHeading}>Sub Total</Text>
                      <Text style={[styles.priceContent]}>₹3096.00</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={styles.priceHeading}>Convenience Charges</Text>
                      <Text style={[styles.priceContent]}>₹10.00</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={styles.priceHeading}>Handling Charges</Text>
                      <Text style={[styles.priceContent]}>₹25.00</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={{fontWeight: 600, fontSize: 20, color: '#000'}}>Grand Total</Text>
                      <Text style={{fontWeight: 600, fontSize: 20, color: '#000'}}>₹3131.00</Text>
                    </View>
            </View>
            <TouchableOpacity style={{backgroundColor: '#1DC464', padding: 16, borderRadius: 16, alignItems: 'center', marginTop: 20}}>
              <Text style={{color: '#fff', fontSize: 18, fontWeight: 600}}>Proceed to Pay</Text>
            </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OrderSummery;

const styles = StyleSheet.create({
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
  products: {
    marginTop: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  product: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  paymentButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#1DC464",
    padding: 12,
    borderRadius: 8,
    flex: 1,
  },
  priceDetails: {
    backgroundColor: "#fff",
    marginTop: 6,
    borderRadius: 14,
    padding: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12
  },
  priceHeading: {
    fontSize: 18,
    color: '#777b7e'
  },
  priceContent: {
    fontSize: 18,
    color: '#000'
  },
});
