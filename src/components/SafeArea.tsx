import { Platform, StatusBar, View } from "react-native";
import type { SafeAreaProps } from "../models/types";

const SafeArea = ({ children, style }: SafeAreaProps) => {
  const androidInset = StatusBar.currentHeight ?? 0;
  const iosInset = 44;
  const topInset = Platform.OS === "android" ? androidInset : iosInset;

  return <View style={[{ paddingTop: topInset }, style]}>{children}</View>;
};

export default SafeArea;
