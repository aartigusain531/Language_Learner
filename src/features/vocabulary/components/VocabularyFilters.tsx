import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  AccessTier,
  CEFRLevel,
} from "../types/vocabulary.types";

interface VocabularyFiltersProps {
  selectedLevel: CEFRLevel | "ALL";
  selectedAccessTier: AccessTier | "ALL";
  search: string;
  onLevelChange: (level: CEFRLevel | "ALL") => void;
  onAccessTierChange: (tier: AccessTier | "ALL") => void;
  onSearchChange: (value: string) => void;
}

const levelGroups = [
  { title: "Beginner", levels: ["A1"] as CEFRLevel[] },
  { title: "Elementary", levels: ["A2"] as CEFRLevel[] },
  { title: "Intermediate", levels: ["B1", "B2"] as CEFRLevel[] },
  { title: "Advanced", levels: ["C1", "C2"] as CEFRLevel[] },
];

const VocabularyFilters: React.FC<VocabularyFiltersProps> = ({
  selectedLevel,
  selectedAccessTier,
  search,
  onLevelChange,
  onAccessTierChange,
  onSearchChange,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Find your words</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search word, pronunciation or meaning..."
        placeholderTextColor="#999999"
        value={search}
        onChangeText={onSearchChange}
      />

      <Text style={styles.label}>Choose your proficiency level</Text>

      <TouchableOpacity
        style={[
          styles.allOption,
          selectedLevel === "ALL" && styles.selectedOption,
        ]}
        onPress={() => onLevelChange("ALL")}
      >
        <Text
          style={[
            styles.optionText,
            selectedLevel === "ALL" && styles.selectedText,
          ]}
        >
          All Levels
        </Text>
      </TouchableOpacity>

      {levelGroups.map((group) => (
        <View key={group.title} style={styles.group}>
          <Text style={styles.groupTitle}>{group.title}</Text>

          <View style={styles.optionsContainer}>
            {group.levels.map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.option,
                  selectedLevel === level && styles.selectedOption,
                ]}
                onPress={() => onLevelChange(level)}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedLevel === level && styles.selectedText,
                  ]}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <Text style={styles.label}>Access</Text>

      <View style={styles.optionsContainer}>
        {(["ALL", "free", "premium"] as const).map((tier) => (
          <TouchableOpacity
            key={tier}
            style={[
              styles.option,
              selectedAccessTier === tier && styles.selectedOption,
            ]}
            onPress={() => onAccessTierChange(tier)}
          >
            <Text
              style={[
                styles.optionText,
                selectedAccessTier === tier && styles.selectedText,
              ]}
            >
              {tier === "ALL"
                ? "All"
                : tier === "free"
                ? "Free"
                : "Premium"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },
  heading: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2D3A50",
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EAE7E0",
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 13,
    color: "#2D3A50",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2D3A50",
    marginBottom: 12,
    marginTop: 8,
  },
  allOption: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAE7E0",
    marginBottom: 14,
  },
  group: {
    marginBottom: 10,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#77748A",
    marginBottom: 7,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAE7E0",
  },
  selectedOption: {
    backgroundColor: "#D85F9A",
    borderColor: "#D85F9A",
  },
  optionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2D3A50",
  },
  selectedText: {
    color: "#FFFFFF",
  },
});

export default VocabularyFilters;
