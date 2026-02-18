import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="(modals)/LogoutSheet"
          options={{
            presentation: "containedTransparentModal",
            animation: "slide_from_bottom",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="product/[id]"
          // options={{
          //   presentation: "modal",
          //   animation: "slide_from_bottom",
          //   headerShown: false,
          //   title: "Product Details",
          // }}
        />
        <Stack.Screen name="orders/Orders" />
        <Stack.Screen name="orders/[id]" />
        <Stack.Screen name="address/address" />
        <Stack.Screen name="address/ChooseAddress" />
        <Stack.Screen name="orderSummery/OrderSummery" />
        <Stack.Screen name="(auth)/Login"  options={{
          presentation: "formSheet",
          animation: "slide_from_bottom",
          sheetAllowedDetents: [0.28],
          sheetGrabberVisible: true,
          sheetCornerRadius: 28,
          sheetElevation: 1,
          
        }}/>
      </Stack>
    </GestureHandlerRootView>
  );
}
