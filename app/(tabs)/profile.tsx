import { Image } from "expo-image";
import { router } from "expo-router";
import {
  CaretLeftIcon,
  CaretRightIcon,
  FileTextIcon,
  HeartIcon,
  MapPinIcon,
  QuestionIcon,
  SignOutIcon,
} from "phosphor-react-native";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ paddingHorizontal: 16 }}>
        <View style={styles.header}>
          <Pressable style={styles.back} onPress={() => router.back()}>
            <CaretLeftIcon />
          </Pressable>
          <Text style={{ fontSize: 24, fontWeight: "bold", margin: 16 }}>
            Swadhin Dhara
          </Text>
        </View>
        <View style={styles.profile}>
          <Image
            source={{
              uri: "https://ik.imagekit.io/jf33aeziv/IMG_5080.jpeg",
            }}
            style={styles.image}
            contentFit="cover"
            contentPosition="top center"
          />
          <View>
            <Text style={{ fontSize: 20, fontWeight: "500" }}>
              +91 7797707517
            </Text>
            <Text style={{ color: "#868686", fontSize: 16 }}>
              swadhindhara@gmail.com
            </Text>
          </View>
        </View>
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 500 }}>Account</Text>
          <View style={styles.boxes}>
            <Pressable style={styles.button} onPress={() => router.push('/(tabs)/wishlist')}>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
                <View
                  style={{
                    backgroundColor: "#eeeeee",
                    height: 30,
                    width: 30,
                    borderRadius: 50,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <HeartIcon size={16} />
                </View>
                <Text style={{ fontSize: 19, fontWeight: 400 }}>
                  My Favorites
                </Text>
              </View>
              <CaretRightIcon size={18}/>
            </Pressable>
            <Pressable style={styles.button} onPress={() => router.push('/orders/Orders')}>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
                <View
                  style={{
                    backgroundColor: "#eeeeee",
                    height: 30,
                    width: 30,
                    borderRadius: 50,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FileTextIcon size={16} />
                </View>
                <Text style={{ fontSize: 19, fontWeight: 400 }}>
                  My Orders
                </Text>
              </View>
              <CaretRightIcon size={18}/>
            </Pressable>
            <Pressable style={[styles.button, {borderBottomWidth: 0}]} onPress={() => router.push('/address/address')}>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
                <View
                  style={{
                    backgroundColor: "#eeeeee",
                    height: 30,
                    width: 30,
                    borderRadius: 50,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MapPinIcon size={16} />
                </View>
                <Text style={{ fontSize: 19, fontWeight: 400 }}>
                  Saved Address
                </Text>
              </View>
              <CaretRightIcon size={18}/>
            </Pressable>
          </View>
        </View>
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 500 }}>Support</Text>
          <View style={styles.boxes}>
            <Pressable style={styles.button} onPress={() => router.push('/(tabs)/wishlist')}>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
                <View
                  style={{
                    backgroundColor: "#eeeeee",
                    height: 30,
                    width: 30,
                    borderRadius: 50,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <QuestionIcon size={16} />
                </View>
                <Text style={{ fontSize: 19, fontWeight: 400 }}>
                  Help Center
                </Text>
              </View>
              <CaretRightIcon size={18}/>
            </Pressable>
            <Pressable style={[styles.button, {borderBottomWidth: 0}]} onPress={() => router.push("/(modals)/LogoutSheet")}>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
                <View
                  style={{
                    backgroundColor: "#eeeeee",
                    height: 30,
                    width: 30,
                    borderRadius: 50,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SignOutIcon size={16} />
                </View>
                <Text style={{ fontSize: 19, fontWeight: 400 }}>
                  Logout
                </Text>
              </View>
              <CaretRightIcon size={18}/>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
  profile: {
    gap: 8,
    marginTop: 14,
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 50,
    alignItems: "center",
    flexDirection: "row",
    padding: 8,
    elevation: 1,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 50,
  },
  boxes: {
    backgroundColor: "#fff",
    borderRadius: 14,
    marginTop: 12,
    elevation: 1,
    width: "100%",
    padding: 8,
  },
  button: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  
});
