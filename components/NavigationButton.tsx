import React from "react";
import { TouchableOpacity, Text } from "react-native";
interface NavigationButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger";
  className?: string;
}

export const NavigationButton = ({
  title,
  onPress,
  variant = "primary",
}: NavigationButtonProps) => {
  // Clases base del botón
  const baseButton = "py-4 px-6 rounded-lg items-center justify-center my-2";

  // Clases según variante
  const variantClasses = {
    primary: "bg-blue-500",
    secondary: "bg-transparent border-2 border-blue-500",
    danger: "bg-red-500",
  };

  // Clases de texto
  const baseText = "text-base font-semibold";
  const textVariantClasses = {
    primary: "text-white",
    secondary: "text-blue-500",
    danger: "text-white",
  };

  return (
    <TouchableOpacity
      className={`${baseButton} ${variantClasses[variant]}`}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text className={`${baseText} ${textVariantClasses[variant]}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
