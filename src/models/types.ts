import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

export type Playlist = {
  id: number;
  title: string;
  author: string;
  imageUrl: string;
};

export type FeaturedCollection = {
  id: number;
  title: string;
};

export type Audiobook = {
  id: number;
  title: string;
  coverUrl: string;
};

export type SafeAreaProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export type PressableViewProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  pressedOpacity?: number;
  disabled?: boolean;
};
