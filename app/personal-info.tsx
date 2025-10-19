import React, { useEffect } from "react";
import { View, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { PersonalInfo } from "../types/cv.types";

export default function PersonalInfoScreen() {
  const router = useRouter();
  const { cvData, updatePersonalInfo } = useCVContext();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<PersonalInfo>({
    defaultValues: cvData.personalInfo,
  });

  useEffect(() => {
    Object.entries(cvData.personalInfo).forEach(([key, value]) => {
      setValue(key as keyof PersonalInfo, value);
    });
  }, [cvData.personalInfo]);

  const onSubmit = (data: PersonalInfo) => {
    updatePersonalInfo(data);
    Alert.alert("Éxito", "Información guardada correctamente", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="p-5">

        {/* Nombre Completo */}
        <Controller
          control={control}
          name="fullName"
          rules={{
            required: "El nombre completo es obligatorio",
            minLength: { value: 3, message: "Debe tener al menos 3 caracteres" },
            maxLength: { value: 40, message: "No puede tener más de 40 caracteres" },
          }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Nombre Completo *"
              placeholder="Juan Pérez"
              value={value}
              onChangeText={onChange}
              error={errors.fullName?.message}
            />
          )}
        />

        {/* Email */}
        <Controller
          control={control}
          name="email"
          rules={{
            required: "El email es obligatorio",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Formato de email no válido",
            },
          }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Email *"
              placeholder="juan@email.com"
              value={value}
              onChangeText={onChange}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email?.message}
            />
          )}
        />

        {/* Teléfono */}
        <Controller
          control={control}
          name="phone"
          rules={{
            pattern: {
              value: /^[0-9+\-\s()]*$/,
              message: "Solo se permiten números y símbolos + - ()",
            },
          }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Teléfono"
              placeholder="+593 99 999 9999"
              value={value}
              onChangeText={onChange}
              keyboardType="phone-pad"
              error={errors.phone?.message}
            />
          )}
        />

        {/* Ubicación */}
        <Controller
          control={control}
          name="location"
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Ubicación"
              placeholder="Quito, Ecuador"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        {/* Resumen Profesional */}
        <Controller
          control={control}
          name="summary"
          rules={{ maxLength: { value: 300, message: "Máximo 300 caracteres permitidos" } }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Resumen Profesional"
              placeholder="Describe brevemente tu perfil profesional..."
              value={value}
              onChangeText={onChange}
              multiline
              numberOfLines={4}
              className="h-24 text-top"
              error={errors.summary?.message}
            />
          )}
        />

        {/* Botones */}
        <NavigationButton title="Guardar Información" onPress={handleSubmit(onSubmit)} />
        <NavigationButton
          title="Cancelar"
          onPress={() => router.back()}
          variant="secondary"
          className="mt-3"
        />
      </View>
    </ScrollView>
  );
}
