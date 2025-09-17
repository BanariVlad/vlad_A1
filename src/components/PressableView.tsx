import { useState } from "react";
import { View } from "react-native";
import type { PressableViewProps } from "../models/types";

const PressableView = ({
  children,
  style,
  onPress,
  pressedOpacity = 0.7,
  disabled,
}: PressableViewProps) => {
  const [isPressed, setIsPressed] = useState(false);
  const handleStartShouldSetResponder = () => !disabled;

  const handleResponderGrant = () => {
    if (disabled) {
      return;
    }

    setIsPressed(true);
  };

  const handleResponderRelease = () => {
    if (disabled) {
      return;
    }

    setIsPressed(false);

    if (onPress) {
      onPress();
    }
  };

  const handleResponderTerminate = () => {
    if (disabled) {
      return;
    }

    setIsPressed(false);
  };

  return (
    <View
      style={[style, { opacity: isPressed ? pressedOpacity : 1 }]}
      onStartShouldSetResponder={handleStartShouldSetResponder}
      onResponderGrant={handleResponderGrant}
      onResponderRelease={handleResponderRelease}
      onResponderTerminate={handleResponderTerminate}
    >
      {children}
    </View>
  );
};

export default PressableView;
