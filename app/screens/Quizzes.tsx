import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";
import XPAnimation, { XPVariation } from "../components/XPComponent";

type Question = {
  text: string;
  options: string[];
  answer: string;
  explanation: string;
};

const xpVariations: XPVariation[] = [
  { text: "+10 XP", color: "#4CAF50" },
  { text: "Great job! +10", color: "#2196F3" },
  { text: "Awesome! +10 XP", color: "#FF9800" },
  { text: "Well done! +10", color: "#9C27B0" },
  { text: "Brilliant! +10", color: "#E91E63" },
  { text: "On fire! +10 XP", color: "#F44336" },
  { text: "Keep it up! +10", color: "#00BCD4" },
  { text: "Nice work! +10 XP", color: "#8BC34A" },
  { text: "Legendary! +10", color: "#FFC107" },
  { text: "Superb! +10 XP", color: "#673AB7" },
];

const questions: Question[] = [
  {
    text: "Which of the following algorithms has the best average time complexity for searching in a sorted array?",
    options: ["Linear Search", "Binary Search", "Jump Search", "Exponential Search"],
    answer: "Binary Search",
    explanation:
      "Binary Search works in O(log n) time for sorted arrays, which is faster than linear or jump search on average.",
  },
  {
    text: "What is the time complexity of inserting an element at the end of a dynamic array (like ArrayList in Java)?",
    options: ["O(1) amortized", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(1) amortized",
    explanation:
      "Dynamic arrays resize occasionally, but on average, insertion at the end is O(1) amortized.",
  },
];

const QuizScreen = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<"neutral" | "correct" | "incorrect">("neutral");
  const [xpVariation, setXpVariation] = useState<XPVariation | null>(null);

  const handleCheck = () => {
    if (!selected) return;
    if (selected === questions[current].answer) {
      setStatus("correct");

      const randomXP =
        xpVariations[Math.floor(Math.random() * xpVariations.length)];
      setXpVariation(randomXP);

      setTimeout(() => {
        if (current < questions.length - 1) {
          setCurrent((prev) => prev + 1);
          setSelected(null);
          setStatus("neutral");
        }
      }, 1500);
    } else {
      setStatus("incorrect");
    }
  };

  const q = questions[current];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz</Text>

      <View style={styles.questionCard}>
        <Text style={styles.question}>{q.text}</Text>

        {q.options.map((option, idx) => {
          const isSelected = selected === option;
          return (
            <TouchableOpacity
              key={idx}
              style={[
                styles.option,
                { borderColor: isSelected ? "#3A9BDC" : "#555" },
              ]}
              onPress={() => {
                setSelected(option);
                setStatus("neutral");
              }}
            >
              <View
                style={[
                  styles.radioOuter,
                  isSelected && { borderColor: "#3A9BDC" },
                ]}
              >
                {isSelected && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={[
            styles.checkButton,
            status === "correct" && { backgroundColor: "#2E7D32" },
            status === "incorrect" && { backgroundColor: "#B71C1C" },
          ]}
          onPress={handleCheck}
          disabled={!selected}
        >
          <Text style={styles.checkText}>
            {status === "neutral"
              ? "CHECK"
              : status === "correct"
              ? "Correct"
              : "Try again"}
          </Text>
        </TouchableOpacity>

        {status === "incorrect" && (
          <View style={styles.explanationBox}>
            <Text style={styles.explanationTitle}>Explanation:</Text>
            <Text style={styles.explanationText}>{q.explanation}</Text>
          </View>
        )}
      </View>

      {/* Confetti + XP */}
      {status === "correct" && (
        <>
          <ConfettiCannon
            key={`left-confetti-${current}`}
            count={40}
            origin={{ x: 0, y: 0 }}
            fadeOut
          />
          <ConfettiCannon
            key={`right-confetti-${current}`}
            count={40}
            origin={{ x: 400, y: 0 }}
            fadeOut
          />
          {xpVariation && (
            <XPAnimation variation={xpVariation} onEnd={() => setXpVariation(null)} />
          )}
        </>
      )}
    </View>
  );
};

export default QuizScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    padding: 20,
    paddingTop: 100,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#3A9BDC",
    marginBottom: 20,
    textAlign: "center",
  },
  questionCard: {
    backgroundColor: "#161B22",
    padding: 20,
    borderRadius: 12,
  },
  question: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 20,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 2,
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 12,
  },
  radioOuter: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#555",
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "#3A9BDC",
  },
  checkButton: {
    marginTop: 20,
    backgroundColor: "#3A9BDC",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  checkText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  explanationBox: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#1E1E1E",
    borderRadius: 10,
  },
  explanationTitle: {
    color: "#3A9BDC",
    fontWeight: "bold",
    marginBottom: 6,
  },
  explanationText: {
    color: "#ddd",
    fontSize: 14,
  },
});
