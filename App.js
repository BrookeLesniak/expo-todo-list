import React, { useState } from "react"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

import RepetitionExercise from "./assets/components/RepetitionExercise"
import DurationExercise from "./assets/components/DurationExercise"
import RunningExercise from "./assets/components/RunningExercise"

const exercises = [
  { name: "Push Ups", type: "repetition" },
  { name: "Running", type: "running" },
  { name: "Plank", type: "duration" },
]

function App() {
  const [selected, setSelected] = useState(null)

  if (selected === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>To get started pick an Exercise:</Text>
        {exercises.map((exercise) => (
          <TouchableOpacity
            key={exercise.name}
            style={styles.button}
            onPress={() => setSelected(exercise)}
          >
            <Text style={styles.buttonText}>{exercise.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => setSelected(null)}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
      {selected.type === "repetition"
        ? <RepetitionExercise name={selected.name} onSelectExercise={setSelected} />
        : selected.type === "running"
          ? <RunningExercise name={selected.name} onSelectExercise={setSelected} />
          : <DurationExercise name={selected.name} onSelectExercise={setSelected} />
      }
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    marginTop: 48,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#4A90E2",
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  backButton: {
    backgroundColor: "#888",
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
})

export default App
