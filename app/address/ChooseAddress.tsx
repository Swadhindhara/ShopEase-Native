import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { CaretLeftIcon } from "phosphor-react-native";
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
    addressLine1: "Tech Technologies Pvt Ltd",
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

const ChooseAddress = () => {
    const [selectedId, setSelectedId] = useState(data[0].id); 

  const handleDeliver = () => {
    const selectedAddress = data.find(d => d.id === selectedId);
    console.log(selectedAddress);
    // navigate or pass params
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f6f6f6" }}>
      <View style={{ flex: 1 }}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}
        >
          <View style={styles.header}>
            <Pressable style={styles.back} onPress={() => router.back()}>
              <CaretLeftIcon />
            </Pressable>
            <Text style={{ fontSize: 24, fontWeight: "bold", margin: 16 }}>
              Choose Address
            </Text>
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12,   marginTop: 16 }}>
            <Text style={{ fontSize: 20, fontWeight: "600" }}>
            All Addresses
            </Text>
            <TouchableOpacity >
                <Text style={{ color: "#1DC464", fontWeight: "500", fontSize: 16 }}>Add New </Text>
            </TouchableOpacity>
          </View>

          
          {data.map((item) => {
            const isSelected = selectedId === item.id;

            return (
              <Pressable
                key={item.id}
                onPress={() => setSelectedId(item.id)}
                style={[
                  styles.card,
                  isSelected && styles.selectedCard,
                ]}
              >
                <Text style={styles.name}>{item.fullName}</Text>

                <Text style={styles.address}>
                  {item.addressLine1}, {item.addressLine2},{" "}
                  {item.landmark}, {item.city}, {item.state} -{" "}
                  {item.postalCode}
                </Text>

                <Text style={styles.phone}>
                  Phone No. {item.phone}
                </Text>

                {isSelected && (
                  <Text style={styles.selectedLabel}>Selected</Text>
                )}
              </Pressable>
            );
          })}

          <TouchableOpacity style={{ marginTop: 16, alignSelf: "center" }} onPress={() => router.push(`/cart`)}>
            <Text style={{ color: "#989898", fontWeight: "400", fontSize: 16 }}>
              Back to Cart
            </Text>
          </TouchableOpacity>
        </ScrollView>


        <View style={styles.footer}>
          <Pressable style={styles.btn} onPress={handleDeliver}>
            <Text style={{ color: "#fff", fontWeight: "500", fontSize: 18 }}>
              Deliver to this Address
            </Text>
          </Pressable>
        </View>

      </View>
    </SafeAreaView>
  );
};

export default ChooseAddress;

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
    left: 0,
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#e5e5e5",
  },

  selectedCard: {
    borderColor: "#1DC464",
    backgroundColor: "#eafaf1",
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  address: {
    fontSize: 14,
    marginTop: 4,
    lineHeight: 20,
  },

  phone: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: "500",
  },

  selectedLabel: {
    color: "#1DC464",
    fontWeight: "600",
    marginTop: 6,
  },

  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    padding: 16,
  },

  btn: {
    backgroundColor: "#1DC464",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
});

