import React from "react";
import { View, Text as RNText, Image as RNImage, TouchableOpacity } from "react-native";

export function Box({ children, style, ...rest }: any) {
  return <View style={style} {...rest}>{children}</View>;
}

export function VStack({ children, style, ...rest }: any) {
  return (
    <View style={[{ flexDirection: "column" }, style]} {...rest}>
      {children}
    </View>
  );
}

export function HStack({ children, style, ...rest }: any) {
  return (
    <View style={[{ flexDirection: "row", alignItems: "center" }, style]} {...rest}>
      {children}
    </View>
  );
}

export function Text({ children, style, ...rest }: any) {
  return (
    <RNText style={[{ fontSize: 16 }, style]} {...rest}>
      {children}
    </RNText>
  );
}

export function Button({ children, onPress, style, ...rest }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        {
          backgroundColor: "#007bff",
          paddingVertical: 10,
          paddingHorizontal: 16,
          borderRadius: 8,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
      {...rest}
    >
      <RNText style={{ color: "#fff", fontWeight: "600" }}>{children}</RNText>
    </TouchableOpacity>
  );
}

export function Image({ style, ...rest }: any) {
  return <RNImage style={style} {...rest} />;
}
