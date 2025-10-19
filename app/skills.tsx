// components/NavigationButton.tsx
import React from "react";
import { TouchableOpacity, Text, TouchableOpacityProps } from "react-native";

interface NavigationButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "secondary";
  className?: string; // <-- agrega className aquí
}

export const NavigationButton = ({
  title,
  variant = "primary",
  className = "",
  ...props
}: NavigationButtonProps) => {
  const baseStyle = "py-3 px-5 rounded-lg items-center justify-center";
  const variantStyle =
    variant === "primary"
      ? "bg-blue-500"
      : "bg-gray-300";

  return (
    <TouchableOpacity className={`${baseStyle} ${variantStyle} ${className}`} {...props}>
      <Text className={variant === "primary" ? "text-white font-semibold" : "text-gray-800 font-semibold"}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
