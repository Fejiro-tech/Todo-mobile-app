import { useTheme } from "@/context/ThemeContext";
import { useMutation } from "convex/react";
import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";
import { api } from "../convex/_generated/api";
import React from "react";

export default function TodoInput() {
  const { colors, theme } = useTheme(); // access theme if needed
  const [text, setText] = useState<string>("");
  const addTodo = useMutation(api.todo.addTodo);

  const handleAddTodo = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setText("");
      return;
    }

    try {
      console.log("Adding:", trimmed);
      const id = await addTodo({ text: trimmed });
      console.log("SUCCESS: Todo added with ID:", id);
      setText("");
    } catch (error: any) {
      console.error("ERROR:", error);
      Alert.alert("Error", error.message || "Failed to add todo");
    }
  };

  return (
    <View style={[styles.inputContainer, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.checkbox,
          {
            borderColor: colors.lightTextColor,
            backgroundColor: colors.background,
          },
        ]}
      />
      <TextInput
        style={[styles.input, { color: colors.textColor }]}
        placeholder="Create a new todo..."
        placeholderTextColor={colors.lightTextColor}
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleAddTodo}
        returnKeyType="done"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 15,
  paddingVertical: 8,
  borderRadius: 12,
  marginHorizontal: 18,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 4,
  alignSelf: "center", 
  width: "50%", 
},

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: "JosefinSans-Regular",
    paddingVertical: 8,
  },
});
