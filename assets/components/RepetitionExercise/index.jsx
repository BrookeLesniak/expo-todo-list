import React, { useState } from "react"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

const RepetitionExercise = ({ name, onSelectExercise }) => {
  const [count, setCount] = useState(0)

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.count}>{count}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
        <Text style={styles.buttonText}>Complete Rep</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => setCount(0)}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>

      <View style={styles.recommendation}>
        <Text style={styles.recommendText}>Next up: Try Plank!</Text>
        <TouchableOpacity
          style={styles.recommendButton}
          onPress={() => onSelectExercise({ name: "Plank", type: "duration" })}
        >
          <Text style={styles.buttonText}>Go to Plank</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: "600",
  },
  count: {
    fontSize: 72,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#4A90E2",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: "center",
    width: 160,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  recommendation: {
    marginTop: 32,
    alignItems: "center",
    gap: 8,
  },
  recommendText: {
    fontSize: 16,
    color: "#555",
  },
  recommendButton: {
    backgroundColor: "#27AE60",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: "center",
    width: 160,
  },
})

export default RepetitionExercise