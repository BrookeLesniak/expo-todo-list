import { useState } from "react";
import {View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet} from "react-native";
import { CheckBox } from "@rneui/themed";

const defaultTasks = [
  { key: "1", description: "Task 1", completed: true },
  { key: "2", description: "Task 2", completed: false },
  { key: "3", description: "Task 3", completed: false },
  { key: "4", description: "Task 4", completed: false },
];

export default function App() {
  const [tasks, setTasks] = useState(defaultTasks);
  const [newTask, setNewTask] = useState("");

  const toggleTask = (key) =>
    setTasks((prev) =>
      prev.map((t) => (t.key === key ? { ...t, completed: !t.completed } : t))
    );

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        key: Date.now().toString(),
        description: newTask.trim(),
        completed: false,
      },
    ]);
    setNewTask("");
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskRow}>
      <CheckBox
        checked={item.completed}
        onPress={() => toggleTask(item.key)}
        checkedColor="#4CAF50"
        uncheckedColor="#e53935"
        containerStyle={styles.checkboxContainer}
      />
      <Text
        style={[
          styles.taskName,
          item.completed && {
            textDecorationLine: "line-through",
            textDecorationStyle: "solid",
            color: "#999",
          },
        ]}
      >
        {item.description}
      </Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tasks</Text>
      </View>

      {/* Add task bar */}
      <View style={styles.addBar}>
        <TextInput
          style={styles.addInput}
          placeholder="New task..."
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* FlatList */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#5DC8E8",
    paddingVertical: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },
  addBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    gap: 8,
  },
  addInput: {
    flex: 1,
    padding: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    fontSize: 14,
    backgroundColor: "#f5f5f5",
  },
  addBtn: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    backgroundColor: "#4CAF50",
    borderRadius: 8,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  checkboxContainer: {
    backgroundColor: "transparent",
    borderWidth: 0,
    padding: 0,
    margin: 0,
    marginRight: 8,
  },
  taskName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    flexShrink: 1,
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginHorizontal: 16,
  },
});
