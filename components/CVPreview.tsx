// components/CVPreview.tsx

import React from "react";
import { Image, ScrollView, Text, View, Button } from "react-native";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { CVData } from "../types/cv.types";

interface CVPreviewProps {
  cvData: CVData;
}

export const CVPreview = ({ cvData }: CVPreviewProps) => {
  const { personalInfo, experiences, education, skills } = cvData;

  const handleExportPDF = async () => {
    const html = `
      <h1>${personalInfo.fullName}</h1>
      <p>${personalInfo.summary || ""}</p>
      <h2>Experiencia Laboral</h2>
      <ul>
        ${experiences
          .map(
            (exp) =>
              `<li>${exp.position} - ${exp.company} (${exp.startDate} - ${
                exp.endDate || "Actual"
              })</li>`
          )
          .join("")}
      </ul>
      <h2>Educación</h2>
      <ul>
        ${education
          .map(
            (edu) =>
              `<li>${edu.degree} en ${edu.field || ""} - ${edu.institution} (${edu.graduationYear})</li>`
          )
          .join("")}
      </ul>
      <h2>Habilidades Técnicas</h2>
      <ul>
        ${skills?.map((skill) => `<li>${skill.name} - ${skill.level}</li>`).join("")}
      </ul>
    `;
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-5">
        {/* Header con foto */}
        <View className="flex-row items-center mb-6">
          {personalInfo.profileImage ? (
            <Image
              source={{ uri: personalInfo.profileImage }}
              className="w-24 h-24 rounded-full border-4 border-blue-500 mr-4"
            />
          ) : (
            <View className="w-24 h-24 rounded-full bg-gray-300 border-4 border-gray-400 mr-4 justify-center items-center">
              <Text className="text-gray-600">Sin foto</Text>
            </View>
          )}
          <View className="flex-1">
            <Text className="text-2xl font-bold text-gray-800 mb-1">
              {personalInfo.fullName || "Nombre"}
            </Text>
            {personalInfo.email && <Text className="text-gray-600 mb-1">📧 {personalInfo.email}</Text>}
            {personalInfo.phone && <Text className="text-gray-600 mb-1">📱 {personalInfo.phone}</Text>}
            {personalInfo.location && <Text className="text-gray-600 mb-1">📍 {personalInfo.location}</Text>}
          </View>
        </View>

        {/* Resumen */}
        {personalInfo.summary && (
          <View className="mb-6">
            <Text className="text-blue-500 font-bold text-lg border-b-2 border-blue-500 pb-1 mb-2">
              Resumen Profesional
            </Text>
            <Text className="text-gray-800">{personalInfo.summary}</Text>
          </View>
        )}

        {/* Experiencia */}
        {experiences.length > 0 && (
          <View className="mb-6">
            <Text className="text-blue-500 font-bold text-lg border-b-2 border-blue-500 pb-1 mb-2">
              Experiencia Laboral
            </Text>
            {experiences.map((exp) => (
              <View key={exp.id} className="mb-4">
                <Text className="text-gray-800 font-semibold text-base">{exp.position}</Text>
                <Text className="text-gray-500">{exp.company}</Text>
                <Text className="text-gray-400 text-sm">
                  {exp.startDate} - {exp.endDate || "Actual"}
                </Text>
                {exp.description && <Text className="text-gray-800 mt-1">{exp.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Educación */}
        {education.length > 0 && (
          <View className="mb-6">
            <Text className="text-blue-500 font-bold text-lg border-b-2 border-blue-500 pb-1 mb-2">
              Educación
            </Text>
            {education.map((edu) => (
              <View key={edu.id} className="mb-4">
                <Text className="text-gray-800 font-semibold text-base">{edu.degree}</Text>
                {edu.field && <Text className="text-gray-500">{edu.field}</Text>}
                <Text className="text-gray-500">{edu.institution}</Text>
                <Text className="text-gray-400 text-sm">{edu.graduationYear}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Habilidades */}
        {skills && skills.length > 0 && (
          <View className="mb-6">
            <Text className="text-blue-500 font-bold text-lg border-b-2 border-blue-500 pb-1 mb-2">
              Habilidades Técnicas
            </Text>
            {skills.map((skill) => (
              <Text key={skill.id} className="text-gray-800 mb-1">
                {skill.name} - {skill.level}
              </Text>
            ))}
          </View>
        )}

        <View className="my-4">
          <Button title="Exportar CV a PDF" onPress={handleExportPDF} />
        </View>
      </View>
    </ScrollView>
  );
};
