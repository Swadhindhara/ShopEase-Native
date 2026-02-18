import {
  View,
  Text,
  Button,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import { Image } from "expo-image";
import ProductCard from "@/components/ProductCard";

export default function HomeScreen() {
  const categories = [
    "https://ik.imagekit.io/jf33aeziv/2148445672.jpg",
    "https://ik.imagekit.io/jf33aeziv/2147825040.jpg",
    "https://ik.imagekit.io/jf33aeziv/92642.jpg",
    "https://ik.imagekit.io/jf33aeziv/2148737510.jpg",
    "https://ik.imagekit.io/jf33aeziv/2148329773.jpg",
    "https://ik.imagekit.io/jf33aeziv/2148817360.jpg",
  ];
  const data = [1, 2, 4, 3, 5, 6, 7, 8];
  const { width } = useWindowDimensions();
  const columns = 3;
  const gap = 12;

  const ITEM_SIZE = (width - 32 - gap * (columns - 1)) / columns;
  return (
    <SafeAreaView style={styles.safe} edges={["left", "right", "top"]}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 }}
        >
          <Header />
          <HeroBanner />
          <View style={styles.categories}>
            <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 14 }}>
              Categories
            </Text>
            <View style={styles.grid}>
              {categories.map((item, index) => (
                <View
                  key={index}
                  style={[styles.card, { width: ITEM_SIZE, height: ITEM_SIZE }]}
                >
                  <Image
                    source={{ uri: item }}
                    style={styles.image}
                    contentFit="cover"
                  />
                </View>
              ))}
            </View>
          </View>
          <View style={styles.trending}>
            <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 14 }}>
              Trending Products
            </Text>
            <View style={styles.trendingProducts}>
              {data.map((item, index) => (
                <View key={index} style={{width: width/2 - 24}}>
                  <ProductCard />
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
  },
  categories: {
    marginTop: 14,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  
  card: {
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#e2e8f0",
  },
  
  image: {
    width: "100%",
    height: "100%",
  },
  
  trending: {
    marginTop: 14,
  },
  trendingProducts: {
    paddingBottom: 16,
    flexDirection: "row",
    flexWrap: 'wrap',
    gap: 14,
  },
});
