import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { AccessTier } from "../types/vocabulary.types";

interface VocabularyFiltersProps {
  selectedAccessTier: AccessTier | "ALL";
  search: string;
  onAccessTierChange: (tier: AccessTier | "ALL") => void;
  onSearchChange: (value: string) => void;
}

const VocabularyFilters: React.FC<VocabularyFiltersProps> = ({
  selectedAccessTier,
  search,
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
