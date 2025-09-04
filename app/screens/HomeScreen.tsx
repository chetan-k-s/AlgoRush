// app/screens/HomeScreen.tsx
import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text, BottomNavigation } from "react-native-paper";
import QuizScreen from "./Quizzes";
import TopicsPage from "./Topics";

const QuizzesRoute = () => (
  <QuizScreen/>
);

const ProfileRoute = () => (
  <View style={styles.page}>
    <Text style={styles.text}>Profile</Text>
  </View>
);

const TopicsRoute = () => (
  <TopicsPage />
);

export default function HomeScreen() {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: "quizzes", title: "Quizzes"},
    { key: "profile", title: "Profile"},
    { key: "topics", title: "Topics"},
  ]);

  const renderScene = BottomNavigation.SceneMap({
    quizzes: QuizzesRoute,
    profile: ProfileRoute,
    topics: TopicsRoute,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
      barStyle={styles.navbar}
      activeColor="#3A9BDC"
      inactiveColor="#aaa"
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  navbar: {
    backgroundColor: "#161B22",
  },
});
