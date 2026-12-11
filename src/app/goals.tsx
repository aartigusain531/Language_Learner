 

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const goals = [
  {
    id: "career",
    title: "Career",
    subtitle: "Improve language skills for work",
    icon: "briefcase-outline",
    color: "#F8CFE3",
  },
  {
    id: "university",
    title: "University",
    subtitle: "Learn for academic purposes",
    icon: "school-outline",
    color: "#B7DFF7",
  },
  {
    id: "test",
    title: "Test Preparation",
    subtitle: "Prepare for language exams",
    icon: "document-text-outline",
    color: "#D3C8F2",
  },
  {
    id: "travel",
    title: "Travel",
    subtitle: "Communicate while travelling",
    icon: "airplane-outline",
    color: "#FFE0B2",
  },
  {
    id: "fun",
    title: "For Fun",
    subtitle: "Explore a new language",
    icon: "happy-outline",
    color: "#CDEED8",
  },
  {
    id: "other",
    title: "Other",
    subtitle: "Learn for my own reasons",
    icon: "sparkles-outline",
    color: "#F9E0A8",
  },
];

export default function LearningGoalsScreen() {
  const params = useLocalSearchParams<{
    language?: string | string[];
    level?: string | string[];
  }>();

  const selectedLanguage = Array.isArray(params.language)
    ? params.language[0]
    : params.language || "English";

  const selectedLevel = Array.isArray(params.level)
    ? params.level[0]
    : params.level || "Beginner";

  const [selected, setSelected] = useState<string[]>([
    "career",
    "travel",
  ]);

  const toggleGoal = (id: string) => {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((goal) => goal !== id)
        : [...previous, id]
    );
  };

  const handleContinue = () => {
    if (selected.length === 0) return;

    router.replace({
      pathname: "/Dashboard/Univ_Dashboard",
      params: {
        language: selectedLanguage,
        level: selectedLevel,
        goals: JSON.stringify(selected),
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#29384F" />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.step}>STEP 3 OF 3</Text>

          <Text style={styles.title}>
            What is your{"\n"}
            <Text style={styles.highlight}>learning goal?</Text>
          </Text>

          <Text style={styles.subtitle}>
            Choose what motivates you to learn {selectedLanguage}.
            You can select more than one.
          </Text>
        </View>

        <View style={styles.goalsContainer}>
          {goals.map((goal) => {
            const isSelected = selected.includes(goal.id);

            return (
              <TouchableOpacity
                key={goal.id}
                activeOpacity={0.8}
                style={[
                  styles.goalCard,
                  isSelected && styles.selectedCard,
                ]}
                onPress={() => toggleGoal(goal.id)}
              >
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: goal.color },
                  ]}
                >
                  <Ionicons
                    name={goal.icon as any}
                    size={25}
                    color="#29384F"
                  />
                </View>

                <View style={styles.goalText}>
                  <Text style={styles.goalTitle}>{goal.title}</Text>
                  <Text style={styles.goalSubtitle}>
                    {goal.subtitle}
                  </Text>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    isSelected && styles.checkedBox,
                  ]}
                >
                  {isSelected && (
                    <Ionicons
                      name="checkmark"
                      size={17}
                      color="#FFFFFF"
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[
            styles.continueButton,
            selected.length === 0 && styles.disabledButton,
          ]}
          activeOpacity={0.85}
          onPress={handleContinue}
          disabled={selected.length === 0}
        >
          <Text style={styles.continueText}>Continue</Text>
          <Ionicons
            name="arrow-forward"
            size={20}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Your learning journey starts here ✨
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ece0f8",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 30,
  },
  backButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },
  header: {
    marginBottom: 28,
  },
  step: {
    color: "#D85F9A",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 12,
  },
  title: {
    color: "#29384F",
    fontSize: 34,
    fontWeight: "800",
    lineHeight: 42,
  },
  highlight: {
    color: "#D85F9A",
  },
  subtitle: {
    color: "#687386",
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
  },
  goalsContainer: {
    gap: 13,
  },
  goalCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "transparent",
    borderRadius: 20,
    padding: 16,
    minHeight: 92,
  },
  selectedCard: {
    borderColor: "#D85F9A",
    backgroundColor: "#FFF9FC",
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  goalText: {
    flex: 1,
    marginLeft: 14,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#29384F",
  },
  goalSubtitle: {
    fontSize: 12,
    color: "#7C8798",
    marginTop: 5,
    lineHeight: 17,
  },
  checkbox: {
    width: 23,
    height: 23,
    borderWidth: 1.5,
    borderColor: "#C9C7D5",
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  checkedBox: {
    backgroundColor: "#D85F9A",
    borderColor: "#D85F9A",
  },
  continueButton: {
    backgroundColor: "#D85F9A",
    borderRadius: 18,
    minHeight: 58,
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  disabledButton: {
    opacity: 0.5,
  },
  continueText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  footerText: {
    textAlign: "center",
    color: "#8790A0",
    fontSize: 12,
    marginTop: 18,
  },
});

