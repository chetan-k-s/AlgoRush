// components/XPAnimation.tsx
import React, { useRef, useEffect } from "react";
import { Animated, StyleSheet } from "react-native";

export type XPVariation = {
  text: string;
  color: string;
};

const XPAnimation = ({
  variation,
  onEnd,
}: {
  variation: XPVariation;
  onEnd: () => void;
}) => {
  const opacity = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: -60,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start(() => onEnd());
  }, []);

  return (
    <Animated.Text
      style={[
        styles.xpText,
        {
          color: variation.color,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      {variation.text}
    </Animated.Text>
  );
};

export default XPAnimation;

const styles = StyleSheet.create({
  xpText: {
    position: "absolute",
    top: "40%",
    left: "35%",
    fontSize: 24,
    fontWeight: "bold",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
});
