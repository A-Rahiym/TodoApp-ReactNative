"use client"
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native"
import TodoItem from "./TodoItem"
import { getThemeColors } from "../theme/colors"

/**
 * TodoList Component
 * Displays filtered todos, filter tabs, and todo counts
 */
export default function TodoList({
  todos,
  onToggleTodo,
  onDeleteTodo,
  filter,
  onSetFilter,
  activeCount,
  onClearCompleted,
  isDarkMode,
}) {
  const colors = getThemeColors(isDarkMode)

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? "#0a0015" : "#f5f7ff",
    },
    listContainer: {
      backgroundColor: colors.cardBackground,
      marginHorizontal: 16,
      marginVertical: 16,
      borderRadius: 8,
      overflow: "hidden",
    },
    emptyText: {
      textAlign: "center",
      color: colors.placeholder,
      paddingVertical: 24,
      fontSize: 16,
    },
    footerContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderTopWidth: 1,
      borderTopColor: colors.borderColor,
      backgroundColor: colors.cardBackground,
    },
    itemsLeftText: {
      color: colors.placeholder,
      fontSize: 14,
    },
    clearButton: {
      padding: 4,
    },
    clearButtonText: {
      color: colors.placeholder,
      fontSize: 14,
    },
    filterContainer: {
      flexDirection: "row",
      justifyContent: "center",
      gap: 16,
      paddingVertical: 16,
      backgroundColor: colors.cardBackground,
      marginHorizontal: 16,
      borderRadius: 8,
      marginTop: 16,
    },
    filterButton: {
      paddingVertical: 4,
      paddingHorizontal: 12,
      borderRadius: 4,
    },
    filterButtonActive: {
      borderBottomWidth: 2,
      borderBottomColor: "#2196F3",
    },
    filterButtonText: {
      fontSize: 14,
      fontWeight: "500",
    },
    dragText: {
      textAlign: "center",
      color: colors.placeholder,
      paddingVertical: 16,
      fontSize: 14,
      marginBottom: 16,
    },
  })

  const filters = ["All", "Active", "Completed"]

  return (
    <View style={styles.container}>
      <ScrollView style={styles.listContainer}>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggleTodo}
              onDelete={onDeleteTodo}
              isDarkMode={isDarkMode}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No todos to show</Text>
        )}
        <View style={styles.footerContainer}>
          <Text style={styles.itemsLeftText}>{activeCount} items left</Text>
          <TouchableOpacity style={styles.clearButton} onPress={onClearCompleted}>
            <Text style={styles.clearButtonText}>Clear Completed</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.filterContainer}>
        {filters.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => onSetFilter(f)}
          >
            <Text
              style={[
                styles.filterButtonText,
                {
                  color: filter === f ? "#2196F3" : colors.placeholder,
                },
              ]}
            >
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.dragText}>Drag and drop to reorder list</Text>
    </View>
  )
}
