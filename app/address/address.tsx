import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  CaretLeftIcon,
  DotsThreeIcon,
  PencilSimpleIcon,
  PlusIcon,
  TrashIcon,
} from "phosphor-react-native";
import { router } from "expo-router";

const data = [
  {
    id: "addr_001",
    type: "home",
    isDefault: true,
    fullName: "Swadhin Dhara",
    phone: "+91-9876543210",
    addressLine1: "Flat 3B, Shanti Residency",
    addressLine2: "Near Durgapur Railway Station",
    landmark: "Opposite City Center Mall",
    city: "Durgapur",
    state: "West Bengal",
    postalCode: "713201",
    country: "India",
  },
  {
    id: "addr_002",
    type: "office",
    isDefault: false,
    fullName: "Aparna Dhara",
    phone: "+91-9876543210",
    addressLine1: "Techwelt Technologies Pvt Ltd",
    addressLine2: "2nd Floor, Infinity IT Park",
    landmark: "Near Sector V Metro Gate 2",
    city: "Kolkata",
    state: "West Bengal",
    postalCode: "700091",
    country: "India",
  },
  {
    id: "addr_003",
    type: "others",
    isDefault: false,
    fullName: "Mike Sen",
    phone: "+91-9123456789",
    addressLine1: "Village Post Office Raniganj",
    addressLine2: "Ward No. 5, Main Road",
    landmark: "Beside Kali Temple",
    city: "Raniganj",
    state: "West Bengal",
    postalCode: "713347",
    country: "India",
  },
];

const OrderCard = ({ item, onEdit, onDelete }) => {
  const [menuVisible, setMenuVisible] = useState(false);
  return (
    <View style={styles.card}>
      {/* Top Row */}
      <View style={styles.header}>
        <View style={styles.left}>
          <Text style={styles.typeBadge}>{item?.type.toUpperCase()}</Text>

          {item?.isDefault && <Text style={styles.defaultBadge}>DEFAULT</Text>}
        </View>

        {/* 3 dots menu */}
        <Pressable onPress={() => setMenuVisible(true)}>
          <DotsThreeIcon size={22} color="#444" />
        </Pressable>
      </View>

      {/* Address Info */}
      <Text style={styles.name}>
        {item?.fullName} • {item?.phone}
      </Text>

      <Text style={styles.address}>
        {item?.addressLine1}, {item?.addressLine2}
      </Text>

      <Text style={styles.address}>
        {item?.city}, {item?.state} - {item?.postalCode}
      </Text>

      {/* Menu Modal */}
      <Modal
        transparent
        visible={menuVisible}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setMenuVisible(false)}>
          <View style={styles.menu}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                onEdit(address);
              }}
            >
              <PencilSimpleIcon size={18} />
              <Text style={styles.menuText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                onDelete(address.id);
              }}
            >
              <TrashIcon size={18} color="red" />
              <Text style={[styles.menuText, { color: "red" }]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const address = () => {
  const [address, setAddress] = useState(data);
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.headerBar}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <CaretLeftIcon />
        </Pressable>
        <Text style={{ fontSize: 24, fontWeight: "bold", margin: 16 }}>
          Saved Address
        </Text>
        <TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: "500", color: "#1DC464" }}>
            Add New
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={address}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={refreshing}
        //     onRefresh={onRefresh}
        //     colors={["#1DC464"]}
        //     tintColor="#1DC464"
        //   />
        // }
        keyExtractor={(item) => item.id}
        // horizontal={true}
        renderItem={({ item }) => (
          <OrderCard
            item={item}
            onEdit={(addr) => console.log("Edit", addr)}
            onDelete={(id) =>
              setAddress((prev) => prev.filter((a) => a.id !== id))
            }
          />
        )}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        // ListEmptyComponent={<EmptyCart />}
      />
    </SafeAreaView>
  );
};

export default address;

const styles = StyleSheet.create({
  headerBar: {
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    flexDirection: "row",
    paddingHorizontal: 16,
  },
  back: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 8,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  left: {
    flexDirection: "row",
    gap: 8,
  },

  typeBadge: {
    backgroundColor: "#eef2ff",
    color: "#4f46e5",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: "600",
  },

  defaultBadge: {
    backgroundColor: "#16a34a",
    color: "#fff",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: "600",
  },

  name: {
    fontWeight: "600",
    marginBottom: 6,
  },

  address: {
    color: "#555",
    fontSize: 13,
    marginBottom: 2,
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-end",
    backgroundColor: "rgba(0,0,0,0.1)",
  },

  menu: {
    backgroundColor: "#fff",
    marginTop: 60,
    marginRight: 20,
    borderRadius: 8,
    elevation: 5,
    paddingVertical: 8,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  menuText: {
    fontSize: 14,
  },
});
