import ProductCard from "@/components/ProductCard";
import {
  MagnifyingGlassIcon,
  SlidersHorizontalIcon,
} from "phosphor-react-native";
import { View, Text, StyleSheet, Pressable, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function productsScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "right", "top"]}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Products</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Pressable style={styles.iconButton}>
            <MagnifyingGlassIcon />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <SlidersHorizontalIcon />
          </Pressable>
        </View>
      </View>
      <FlatList
        data={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
        numColumns={2}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ProductCard id={item} />
          </View>
        )}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 10
  },
  headerText: {
    fontSize: 24,
    fontWeight: 700,
  },
  iconButton: {
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 50,
  },
  container: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 14
  },

  row: {
    justifyContent: "space-between", 
    marginBottom: 14,
  },

  cardWrapper: {
    width: "48%",
  },
});
