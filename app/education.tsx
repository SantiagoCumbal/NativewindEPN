import React from "react";
import { View, Text, ScrollView, Alert, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { Education } from "../types/cv.types";
import { useForm, Controller } from "react-hook-form";

export default function EducationScreen() {
  const router = useRouter();
  const { cvData, addEducation, deleteEducation } = useCVContext();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Omit<Education, "id">>({
    defaultValues: {
      institution: "",
      degree: "",
      field: "",
      graduationYear: "",
    },
  });

  const onSubmit = (data: Omit<Education, "id">) => {
    const currentYear = new Date().getFullYear();
    const gradYear = parseInt(data.graduationYear, 10);

    if (data.graduationYear && (isNaN(gradYear) || gradYear > currentYear)) {
      Alert.alert("Error", "El año de graduación debe ser un número válido y no puede ser futuro.");
      return;
    }

    const newEducation: Education = {
      id: Date.now().toString(),
      ...data,
    };

    addEducation(newEducation);
    reset();

    Alert.alert("Éxito", "Educación agregada correctamente");
  };

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta educación?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: () => deleteEducation(id) },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="p-5">
        <Text className="text-2xl font-bold text-gray-800 mb-4">Agregar Nueva Educación</Text>

        {/* Institución */}
        <Controller
          control={control}
          name="institution"
          rules={{ required: "La institución es obligatoria" }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Institución *"
              placeholder="Nombre de la universidad/institución"
              value={value}
              onChangeText={onChange}
              error={errors.institution?.message}
            />
          )}
        />

        {/* Título o Grado */}
        <Controller
          control={control}
          name="degree"
          rules={{ required: "El título o grado es obligatorio" }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Título/Grado *"
              placeholder="Ej: Licenciatura, Maestría"
              value={value}
              onChangeText={onChange}
              error={errors.degree?.message}
            />
          )}
        />

        {/* Área de estudio */}
        <Controller
          control={control}
          name="field"
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Área de Estudio"
              placeholder="Ej: Ingeniería en Sistemas"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        {/* Año de graduación */}
        <Controller
          control={control}
          name="graduationYear"
          rules={{
            pattern: {
              value: /^[0-9]{4}$/,
              message: "Debe ser un año válido de 4 dígitos",
            },
          }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Año de Graduación"
              placeholder="Ej: 2023"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              error={errors.graduationYear?.message}
            />
          )}
        />

        <NavigationButton title="Agregar Educación" onPress={handleSubmit(onSubmit)} />

        {cvData.education.length > 0 && (
          <>
            <Text className="text-xl font-semibold text-gray-800 mt-6 mb-3">Educación Agregada</Text>
            {cvData.education.map((edu) => (
              <View
                key={edu.id}
                className="bg-white rounded-lg p-4 mb-3 flex-row shadow-sm"
              >
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-gray-800 mb-1">{edu.degree}</Text>
                  {edu.field ? <Text className="text-gray-500 mb-1">{edu.field}</Text> : null}
                  <Text className="text-gray-400 mb-1">{edu.institution}</Text>
                  {edu.graduationYear ? (
                    <Text className="text-gray-400 text-sm">{edu.graduationYear}</Text>
                  ) : null}
                </View>
                <TouchableOpacity
                  className="w-8 h-8 rounded-full bg-red-500 justify-center items-center"
                  onPress={() => handleDelete(edu.id)}
                >
                  <Text className="text-white text-lg font-bold">✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        <NavigationButton
          title="Volver"
          onPress={() => router.back()}
          variant="secondary"
          className="mt-4" // equivalente a marginTop:16
        />
      </View>
    </ScrollView>
  );
}
