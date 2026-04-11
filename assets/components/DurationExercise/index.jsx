import React, { useState, useEffect, useRef } from "react"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

const DurationExercise = ({ name, onSelectExercise }) => {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => s + 1)
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const reset = () => {
    setRunning(false)
    setSeconds(0)
  }

  const format = (total) => {
    const mins = Math.floor(total / 60)
    const secs = total % 60
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.timer}>{format(seconds)}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setRunning(!running)}>
        <Text style={styles.buttonText}>{running ? "Pause" : "Start"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={reset}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>

      <View style={styles.recommendation}>
        <Text style={styles.recommendText}>Next up: Try Running!</Text>
        <TouchableOpacity
          style={styles.recommendButton}
          onPress={() => onSelectExercise({ name: "Running", type: "running" })}
        >
          <Text style={styles.buttonText}>Go to Running</Text>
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
  timer: {
    fontSize: 48,
    fontWeight: "bold",
    fontVariant: ["tabular-nums"],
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

export default DurationExercise