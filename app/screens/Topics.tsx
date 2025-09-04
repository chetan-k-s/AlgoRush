import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useRouter } from "expo-router";

const topics = [
  { id: "arrays", title: "Arrays & Strings", description: "Problems on arrays and string manipulation" },
  { id: "recursion", title: "Recursion", description: "Recursive problem solving and backtracking" },
  { id: "sorting", title: "Sorting & Searching", description: "Sorting techniques and search algorithms" },
  { id: "linkedlists", title: "Linked Lists", description: "Singly, doubly and circular linked lists" },
  { id: "stacks", title: "Stacks & Queues", description: "LIFO/FIFO based problems" },
  { id: "trees", title: "Trees", description: "Binary trees, BSTs and traversal problems" },
  { id: "graphs", title: "Graphs", description: "Graph traversals, shortest paths, connectivity" },
  { id: "dp", title: "Dynamic Programming", description: "Classic DP problems and patterns" },
  { id: "greedy", title: "Greedy Algorithms", description: "Optimization using greedy strategies" },
  { id: "bit", title: "Bit Manipulation", description: "Bitwise tricks and optimization" },
];

const TopicsPage = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push('../screens/Quizzes')} // need to replace with proper pages
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDesc}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default TopicsPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    padding: 20,
    paddingTop: 80,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#3A9BDC",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#161B22",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: "#aaa",
  },
});
