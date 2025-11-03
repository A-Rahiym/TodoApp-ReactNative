"use client"

import { useState } from "react"
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native"
import MaterialIcons from "@expo/vector-icons/MaterialIcons"
import { getThemeColors } from "../theme/colors"

/**
 * AddTodo Component
 * Provides input field for adding new todos and theme toggle button
 */
export default function AddTodo({ onAddTodo, isDarkMode, onToggleTheme }) {
  const [text, setText] = useState("")
  const colors = getThemeColors(isDarkMode)

  const handleAddTodo = () => {
    onAddTodo(text)
    setText("")
  }

  const styles = StyleSheet.create({
    container: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: isDarkMode ? "#1a0033" : "#7b68ee",
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    themeButton: {
      padding: 8,
    },
    inputContainer: {
      flex: 1,
    },
    input: {
      backgroundColor: colors.cardBackground,
      color: colors.text,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 8,
      fontSize: 16,
    },
  })

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.themeButton} onPress={onToggleTheme}>
        <MaterialIcons name={isDarkMode ? "light-mode" : "dark-mode"} size={24} color={colors.text} />
      </TouchableOpacity>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Create a new todo..."
          placeholderTextColor={colors.placeholder}
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleAddTodo}
        />
      </View>
    </View>
  )
}
