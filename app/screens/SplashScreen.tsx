// app/screens/SplashScreen.tsx
import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
//import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        // simulate loading delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const token = true //await AsyncStorage.getItem("userToken");

        if (token) {
          router.replace("/screens/HomeScreen"); // ✅ if logged in
        } else {
          router.replace("/screens/LoginScreen"); // ✅ if not logged in
        }
      } catch (error) {
        console.log("Error checking login status:", error);
        router.replace("/screens/LoginScreen");
      }
    };

    checkLoginStatus();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AlgoRush</Text>
      <ActivityIndicator size="large" color="#3A9BDC" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#3A9BDC",
  },
});
