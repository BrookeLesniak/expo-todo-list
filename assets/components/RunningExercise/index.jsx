import React, { useState, useEffect, useRef } from "react"
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native"

const RunningExercise = ({ name, onSelectExercise }) => {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)
  const [laps, setLaps] = useState([])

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

  const lap = () => {
    setLaps(prevLaps => [...prevLaps, seconds])
    setRunning(false)
    setSeconds(0)
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.timer}>{format(seconds)}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setRunning(!running)}>
        <Text style={styles.buttonText}>{running ? "Pause" : "Start"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={reset}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={lap}>
        <Text style={styles.buttonText}>Lap</Text>
      </TouchableOpacity>

      {laps.length > 0 && (
        <View style={styles.lapsContainer}>
          <Text style={styles.lapsHeading}>Laps</Text>
          {laps.map((lapTime, index) => (
            <Text key={index} style={styles.lapItem}>
              Lap {index + 1}: {format(lapTime)}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.recommendation}>
        <Text style={styles.recommendText}>Next up: Try Push Ups!</Text>
        <TouchableOpacity
          style={styles.recommendButton}
          onPress={() => onSelectExercise({ name: "Push Ups", type: "repetition" })}
        >
          <Text style={styles.buttonText}>Go to Push Ups</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 16,
    paddingBottom: 32,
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
  lapsContainer: {
    width: "100%",
    paddingHorizontal: 16,
    gap: 8,
  },
  lapsHeading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  lapItem: {
    fontSize: 16,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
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

export default RunningExercise