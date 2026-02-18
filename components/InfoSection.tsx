import { CaretDownIcon, CaretUpIcon } from "phosphor-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

const InfoSection = ({ title, content, sectionKey, openSection, setOpenSection }) => {
  const isOpen = openSection === sectionKey;

  return (
    <View style={styles.infoSection}>
      <Pressable
        style={styles.infoHeader}
        onPress={() => setOpenSection(isOpen ? null : sectionKey)}
      >
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoToggle}>
          {isOpen ? <CaretUpIcon size={18} color="#1DC464" /> : <CaretDownIcon size={18} color="#1DC464" />}
        </Text>
      </Pressable>

      {isOpen && (
        <Text style={styles.infoContent}>
          {content}
        </Text>
      )}
    </View>
  );
};

export default InfoSection;


const styles = StyleSheet.create({
    infoSection: {
  marginTop: 20,
  borderTopWidth: 1,
  borderTopColor: "#eee",
  paddingTop: 14,
},

infoHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

infoTitle: {
  fontSize: 20,
  fontWeight: "600",
},

infoToggle: {
  fontSize: 22,
  fontWeight: "600",
  color: "#1DC464",
},

infoContent: {
  marginTop: 10,
  fontSize: 15,
  color: "#555",
  lineHeight: 22,
},
})