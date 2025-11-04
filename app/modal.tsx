import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Modal() {
  return (
    <View style={styles.container}>
      <Text>This is the modal screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff", // or your theme background
  },
});
