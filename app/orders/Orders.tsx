import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  CaretLeftIcon,
  FunnelSimpleIcon,
  StarIcon,
} from "phosphor-react-native";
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

const OrderCard = ({ item }) => {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        contentFit="cover"
        contentPosition="top center"
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {item.title}
        </Text>
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            marginTop: 6,
          }}
        >
          <Text style={styles.price}>₹{item.price}</Text>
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
          <View>
            <Text style={{ fontSize: 15, fontWeight: 500 }}>
              #ORD-1770750617968
            </Text>
          </View>
          <Pressable onPress={() => router.push('/orders/1')}>
            <Text style={{ color: "#969696", fontSize: 16 }}>View Details</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const Orders = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [order, setOrder] = useState(data)

  const onRefresh = async () => {
    setRefreshing(true);
    // simulate API call
    setTimeout(() => {
      setOrder(data); // or fetch again
      setRefreshing(false);
    }, 1200);
  };
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <CaretLeftIcon />
        </Pressable>
        <Text style={{ fontSize: 24, fontWeight: "bold", margin: 16 }}>
          My Orders
        </Text>
        <Pressable style={styles.filter}>
          <FunnelSimpleIcon />
        </Pressable>
      </View>
      <FlatList
        data={order}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OrderCard item={item} />}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#1DC464"]}
            tintColor="#1DC464"
          />
        }
        // ListEmptyComponent={<EmptyCart />}
      />
    </SafeAreaView>
  );
};

export default Orders;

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
  filter: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 8,
    position: "absolute",
    right: 16,
  },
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
});
