import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { CaretLeftIcon } from "phosphor-react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";

const order = {
  id: "1",
  title: "Yellow Floral Embroidered Tiered Dress with Sheer Cape",
  price: 799,
  originalPrice: 999,
  size: "S",
  color: "yellow",
  image: "https://ik.imagekit.io/jf33aeziv/92619.jpg",
  qty: 1,
};

const OrderDetails = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable style={styles.back} onPress={() => router.back()}>
            <CaretLeftIcon />
          </Pressable>
          <Text style={{ fontSize: 24, fontWeight: "bold", margin: 16 }}>
            Order Details
          </Text>
        </View>
        <View style={styles.details}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ gap: 4 }}>
              <Text style={{ fontSize: 18, color: "#777b7e" }}>
                Order Number
              </Text>
              <Text style={{ fontSize: 20, color: "#000" }}>
                #ORD-1770750617968
              </Text>
            </View>
            <View style={{ gap: 4 }}>
              <Text
                style={{ fontSize: 18, color: "#777b7e", textAlign: "right" }}
              >
                Total
              </Text>
              <Text style={{ fontSize: 20, color: "#000" }}>₹3509.00</Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 16,
            }}
          >
            <View style={{ gap: 4 }}>
              <Text style={{ fontSize: 18, color: "#777b7e" }}>Order Date</Text>
              <Text style={{ fontSize: 20, color: "#000" }}>
                23rd January, 2026
              </Text>
            </View>
            <View
              style={{
                borderWidth: 1,
                borderColor: "#777b7e",
                borderRadius: 8,
                alignSelf: "flex-end",
                padding: 4,
                paddingHorizontal: 8,
              }}
            >
              <Text style={{ fontSize: 16 }}>Ordered</Text>
            </View>
          </View>
        </View>
        <View style={styles.product}>
          <Image
            source={{ uri: order.image }}
            contentFit="cover"
            style={styles.image}
            contentPosition={"center"}
          />
          <View>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.title}>
              {order.title}
            </Text>
            <View
              style={{
                flexDirection: "row",
                gap: 8,
                alignItems: "center",
                marginTop: 8,
              }}
            >
              <View
                style={{ flexDirection: "row", gap: 4, alignItems: "center" }}
              >
                <Text style={{ fontSize: 18, fontWeight: 500 }}>Size:</Text>
                <Text style={{ fontSize: 18, fontWeight: 400, color: "#000" }}>
                  {order.size}
                </Text>
              </View>
              <View
                style={{ flexDirection: "row", gap: 4, alignItems: "center" }}
              >
                <Text style={{ fontSize: 18, fontWeight: 500, color: "#000" }}>
                  Color:
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: 400,
                    color: "#000",
                    textTransform: "capitalize",
                  }}
                >
                  {order.color}
                </Text>
              </View>
            </View>
            <View
                style={{ flexDirection: "row", gap: 4, alignItems: "center", marginTop: 8 }}
              >
                <Text style={{ fontSize: 18, fontWeight: 500, color: "#000" }}>
                  Quantity:
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: 400,
                    color: "#000",
                    textTransform: "capitalize",
                  }}
                >
                  {order.qty}
                </Text>
              </View>
              <View style={{flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 8}}>
                <Text style={{ fontSize: 20, fontWeight: 500, color: "#000" }}>
                  ₹{order.price}
                </Text>
                <Text style={{ fontSize: 16, fontWeight: 400, color: "#777b7e", textDecorationLine: 'line-through' }}>₹{order.originalPrice}</Text>
              </View>
          </View>
        </View>
        <View style={styles.address}>
            <Text style={{fontSize: 18, color: "#777b7e"}}>Shipping Address</Text>
            <Text style={{fontSize: 22, color: "#000", marginTop: 4, textTransform: 'uppercase'}}>Swadhin Dhara</Text>
            <Text style={{fontSize: 18, color: '#777b7e', lineHeight: 26}}>123 Main Street, New York, NY 10001, United States, 200 100</Text>
            <Text style={{fontSize: 18, color: '#777b7e', lineHeight: 26}}>+1 8780 99 9998</Text>
        </View>
        <View style={styles.priceDetails}>
          <View>
            <Text style={{fontSize: 20, color: "#000", fontWeight: 600}}>Price Details</Text>
            <Text style={{fontSize: 14, color: "#777b7e", marginTop: 4}}>Price are inclusive of all texes</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceHeading}>Bag Total</Text>
            <Text style={styles.priceContent}>₹4769.00</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceHeading}>Discount on MRP</Text>
            <Text style={[styles.priceContent, {color: '#1DC464'}]}>-₹1270.00</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceHeading}>Sub Total</Text>
            <Text style={[styles.priceContent]}>₹3499.00</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceHeading}>Convenience Charges</Text>
            <Text style={[styles.priceContent]}>₹10.00</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={{fontWeight: 600, fontSize: 20, color: '#000'}}>Grand Total</Text>
            <Text style={{fontWeight: 600, fontSize: 20, color: '#000'}}>₹3509.00</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.download}>
          <Text style={styles.downloadText}>Download Invoice</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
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
    left: 0,
  },
  details: {
    backgroundColor: "#fff",
    marginTop: 12,
    borderRadius: 14,
    padding: 12,
  },
  product: {
    backgroundColor: "#fff",
    marginTop: 16,
    borderRadius: 14,
    padding: 8,
    flexDirection: "row",
    gap: 8,
  },
  image: {
    width: 100,
    height: 120,
    borderRadius: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 500,
    width: 230,
  },
  address: {
    backgroundColor: "#fff",
    marginTop: 16,
    borderRadius: 14,
    padding: 12,
    gap: 6
  },
  priceDetails: {
    backgroundColor: "#fff",
    marginTop: 16,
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
  download: {
    backgroundColor: '#1DC464',
    paddingVertical: 16,
    borderRadius: 15,
    marginVertical: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },
  downloadText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 500
  }
});
