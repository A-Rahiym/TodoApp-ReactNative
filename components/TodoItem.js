import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import MaterialIcons from "@expo/vector-icons/MaterialIcons"
import { getThemeColors } from "../theme/colors"

/**
 * TodoItem Component
 * Displays a single todo with checkbox and delete button
 */
export default function TodoItem({ todo, onToggle, onDelete, isDarkMode }) {
  const colors = getThemeColors(isDarkMode)

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderColor,
      backgroundColor: colors.cardBackground,
    },
    checkbox: {
      marginRight: 12,
    },
    textContainer: {
      flex: 1,
    },
    text: {
      fontSize: 16,
      color: colors.text,
      textDecorationLine: todo.completed ? "line-through" : "none",
      opacity: todo.completed ? 0.5 : 1,
    },
    deleteButton: {
      padding: 8,
      marginLeft: 8,
    },
  })

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.checkbox} onPress={() => onToggle(todo.id)}>
        <MaterialIcons
          name={todo.completed ? "check-circle" : "radio-button-unchecked"}
          size={24}
          color={todo.completed ? "#2196F3" : colors.placeholder}
        />
      </TouchableOpacity>
      <View style={styles.textContainer}>
        <Text style={styles.text}>{todo.text}</Text>
      </View>
      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(todo.id)}>
        <MaterialIcons name="close" size={20} color={colors.placeholder} />
      </TouchableOpacity>
    </View>
  )
}
