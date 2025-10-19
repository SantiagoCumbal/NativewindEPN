import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Alert,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { Experience } from "../types/cv.types";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useForm, Controller } from "react-hook-form";

export default function ExperienceScreen() {
  const router = useRouter();
  const { cvData, addExperience, deleteExperience } = useCVContext();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<Omit<Experience, "id">>({
    defaultValues: {
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  });

  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const startDate = watch("startDate");
  const endDate = watch("endDate");

  const onSubmit = (data: Omit<Experience, "id">) => {
    if (endDate && new Date(endDate) < new Date(startDate)) {
      Alert.alert("Error", "La fecha de fin no puede ser anterior a la de inicio");
      return;
    }

    const newExperience: Experience = {
      id: Date.now().toString(),
      ...data,
    };

    addExperience(newExperience);
    reset();

    Alert.alert("Éxito", "Experiencia agregada correctamente");
  };

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta experiencia?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: () => deleteExperience(id) },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="p-5">
        <Text className="text-2xl font-bold text-gray-800 mb-4">Agregar Nueva Experiencia</Text>

        {/* Empresa */}
        <Controller
          control={control}
          name="company"
          rules={{ required: "La empresa es obligatoria" }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Empresa *"
              placeholder="Nombre de la empresa"
              value={value}
              onChangeText={onChange}
              error={errors.company?.message}
            />
          )}
        />

        {/* Cargo */}
        <Controller
          control={control}
          name="position"
          rules={{ required: "El cargo es obligatorio" }}
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Cargo *"
              placeholder="Tu posición"
              value={value}
              onChangeText={onChange}
              error={errors.position?.message}
            />
          )}
        />

        {/* Fecha de inicio */}
        <Controller
          control={control}
          name="startDate"
          rules={{ required: "La fecha de inicio es obligatoria" }}
          render={({ field: { onChange, value } }) => (
            <>
              <TouchableOpacity onPress={() => setShowStartPicker(true)}>
                <InputField
                  label="Fecha de Inicio *"
                  placeholder="Selecciona una fecha"
                  value={value ? new Date(value).toLocaleDateString() : ""}
                  editable={false}
                  error={errors.startDate?.message}
                />
              </TouchableOpacity>

              {showStartPicker && (
                <DateTimePicker
                  value={value ? new Date(value) : new Date()}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={(event, date) => {
                    setShowStartPicker(false);
                    if (date) onChange(date.toISOString());
                  }}
                />
              )}
            </>
          )}
        />

        {/* Fecha de fin */}
        <Controller
          control={control}
          name="endDate"
          render={({ field: { onChange, value } }) => (
            <>
              <TouchableOpacity onPress={() => setShowEndPicker(true)}>
                <InputField
                  label="Fecha de Fin"
                  placeholder="Selecciona una fecha o deja en blanco"
                  value={value ? new Date(value).toLocaleDateString() : ""}
                  editable={false}
                />
              </TouchableOpacity>

              {showEndPicker && (
                <DateTimePicker
                  value={value ? new Date(value) : new Date()}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={(event, date) => {
                    setShowEndPicker(false);
                    if (date) onChange(date.toISOString());
                  }}
                />
              )}
            </>
          )}
        />

        {/* Descripción */}
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Descripción"
              placeholder="Describe tus responsabilidades y logros..."
              value={value}
              onChangeText={onChange}
              multiline
              numberOfLines={4}
              className="h-24 text-top"
            />
          )}
        />

        <NavigationButton title="Agregar Experiencia" onPress={handleSubmit(onSubmit)} />

        {cvData.experiences.length > 0 && (
          <>
            <Text className="text-xl font-semibold text-gray-800 mt-6 mb-3">Experiencias Agregadas</Text>
            {cvData.experiences.map((exp) => (
              <View key={exp.id} className="bg-white rounded-lg p-4 mb-3 flex-row shadow-sm">
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-gray-800 mb-1">{exp.position}</Text>
                  <Text className="text-gray-500 mb-1">{exp.company}</Text>
                  <Text className="text-gray-400 text-sm">
                    {new Date(exp.startDate).toLocaleDateString()} -{" "}
                    {exp.endDate ? new Date(exp.endDate).toLocaleDateString() : "Actual"}
                  </Text>
                </View>
                <TouchableOpacity
                  className="w-8 h-8 rounded-full bg-red-500 justify-center items-center"
                  onPress={() => handleDelete(exp.id)}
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
          className="mt-4"
        />
      </View>
    </ScrollView>
  );
}
