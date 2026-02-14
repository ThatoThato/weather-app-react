import { StyleSheet, Text, TextProps, TextStyle, View } from "react-native";
import React, { ReactNode } from "react";

export default function WTText({ children, style, ...restProps }: WTTextProps) {
  return (
    <Text style={[styles.normal, style]} {...restProps}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  normal: {
    color: "white",
  },
});

interface WTTextProps extends TextProps {
  children: ReactNode;
  style?: TextStyle | TextStyle[];
}
