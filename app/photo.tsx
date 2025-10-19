import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";

export default function PhotoScreen() {
  const router = useRouter();
  const { cvData, updatePersonalInfo } = useCVContext();
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    cvData.personalInfo.profileImage
  );

  const takePhoto = async () => {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    if (!cameraPermission.granted) {
      Alert.alert("Permiso Denegado", "Necesitamos acceso a tu cámara para tomar fotos.");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) setSelectedImage(result.assets[0].uri);
  };

  const pickImage = async () => {
    const galleryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!galleryPermission.granted) {
      Alert.alert("Permiso Denegado", "Necesitamos acceso a tu galería para seleccionar fotos.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) setSelectedImage(result.assets[0].uri);
  };

  const handleSave = () => {
    updatePersonalInfo({ ...cvData.personalInfo, profileImage: selectedImage });
    Alert.alert("Éxito", "Foto guardada correctamente", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  const handleRemove = () => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar la foto de perfil?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => {
          setSelectedImage(undefined);
          updatePersonalInfo({ ...cvData.personalInfo, profileImage: undefined });
        },
      },
    ]);
  };

  return (
    <View className="flex-1 bg-gray-100 p-5">
      <Text className="text-2xl font-bold text-center text-gray-800 mb-5">Foto de Perfil</Text>

      <View className="items-center mb-7">
        {selectedImage ? (
          <Image
            source={{ uri: selectedImage }}
            className="w-52 h-52 rounded-full border-4 border-blue-500"
          />
        ) : (
          <View className="w-52 h-52 rounded-full bg-gray-300 border-4 border-gray-400 justify-center items-center">
            <Text className="text-gray-500 text-lg">Sin foto</Text>
          </View>
        )}
      </View>

      <View className="mb-5 space-y-3">
        <TouchableOpacity
          className="bg-blue-500 py-4 rounded-lg items-center"
          onPress={takePhoto}
        >
          <Text className="text-white font-semibold text-base">📷 Tomar Foto</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-blue-500 py-4 rounded-lg items-center"
          onPress={pickImage}
        >
          <Text className="text-white font-semibold text-base">🖼️ Seleccionar de Galería</Text>
        </TouchableOpacity>

        {selectedImage && (
          <TouchableOpacity
            className="bg-red-500 py-4 rounded-lg items-center"
            onPress={handleRemove}
          >
            <Text className="text-white font-semibold text-base">🗑️ Eliminar Foto</Text>
          </TouchableOpacity>
        )}
      </View>

      <NavigationButton title="Guardar" onPress={handleSave} />
      <NavigationButton
        title="Cancelar"
        onPress={() => router.back()}
        variant="secondary"
        className="mt-3"
      />
    </View>
  );
}
