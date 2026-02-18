import { Image } from "expo-image";
import * as React from "react";
import { Text, View, useWindowDimensions } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";

const data = [
  "https://ik.imagekit.io/jf33aeziv/16138159_5659936.jpg",
  "https://ik.imagekit.io/jf33aeziv/16138164_5692852.jpg",
  "https://ik.imagekit.io/jf33aeziv/7310210_3619574.jpg",
];

function HeroBanner() {
  const ref = React.useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);
  const { width } = useWindowDimensions();


  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      /**
       * Calculate the difference between the current index and the target index
       * to ensure that the carousel scrolls to the nearest index
       */
      count: index - progress.value,
      animated: true,
    });
  };

  const gap = 16;
  const itemWidth = width - gap * 1.2;

  return (
    <View style={{ marginTop: 14 }}>
      <Carousel
        autoPlay
        autoPlayInterval={3000}
        scrollAnimationDuration={2700}
        loop={true}
        ref={ref}
        width={itemWidth}
        height={width / 2}
        style={{ alignSelf: "center" }}
        data={data}
        pagingEnabled
        snapEnabled
        onProgressChange={progress}
        renderItem={({ item }) => (
          <View
            style={{
              flex: 1,
              borderRadius: 12,
              overflow: "hidden",
              marginHorizontal: gap / 2,
            }}
          >
            <Image source={{ uri: item }} style={{ flex: 1 }} />
          </View>
        )}
      />

      <View style={{ marginTop: 6 }}>
        <Pagination.Basic<{ color: string }>
          progress={progress}
          data={data.map((color) => ({ color }))}
          dotStyle={{
            width: 20,
            height: 4,
            backgroundColor: "#cccccc",
            borderRadius: 10,
          }}
          activeDotStyle={{
            overflow: "hidden",
            backgroundColor: "#1DC464",
          }}
          containerStyle={{
            gap: 5,
            marginBottom: 10,
          }}
          horizontal
          onPress={onPressPagination}
        />
      </View>
    </View>
  );
}

export default HeroBanner;
