import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import Slider from "@react-native-community/slider";
import {useRouter} from "expo-router";

const router = useRouter();

const topics = [
  "Arrays & Strings",
  "Recursion",
  "Sorting & Searching",
  "Linked Lists",
  "Stacks & Queues",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "Greedy Algorithms",
  "Bit Manipulation",
];

const InitialStatsScreen = () => {
  const [ratings, setRatings] = useState(
    topics.reduce((acc, topic) => ({ ...acc, [topic]: 5.0 }), {}) // default 5.0
  );

  const handleContinue = () => {
    router.replace("screens/HomeScreen");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rate Your Skills</Text>
      <Text style={styles.subtitle}>
        Drag the sliders to rate yourself
      </Text>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {topics.map((topic) => (
          <View key={topic} style={styles.sliderContainer}>
            <Text style={styles.topic}>{topic}</Text>
            <Slider
              style={{ width: "100%", height: 40 }}
              minimumValue={0}
              maximumValue={10}
              step={1}
              value={ratings[topic]}
              minimumTrackTintColor="#3A9BDC"
              maximumTrackTintColor="#555"
              thumbTintColor="#3A9BDC"
              onValueChange={(val) =>
                setRatings((prev) => ({ ...prev, [topic]: parseFloat(val.toFixed(1)) }))
              }
            />
            <Text style={styles.value}>{ratings[topic]}</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

export default InitialStatsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#3A9BDC",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
    marginBottom: 20,
  },
  scroll: {
    flex: 1,
    marginBottom: 20,
  },
  sliderContainer: {
    marginBottom: 25,
    backgroundColor: "#161B22",
    padding: 15,
    borderRadius: 12,
  },
  topic: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 8,
  },
  value: {
    color: "#3A9BDC",
    fontWeight: "bold",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#3A9BDC",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
