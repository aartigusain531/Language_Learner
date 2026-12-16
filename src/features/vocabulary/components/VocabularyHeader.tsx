
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface VocabularyHeaderProps {
  languageName: string;
  totalWords: number;
}

const VocabularyHeader: React.FC<VocabularyHeaderProps> = ({
  languageName,
  totalWords,
}) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Vocabulary</Text>
        <Text style={styles.subtitle}>
          Build your {languageName} vocabulary, one word at a time.
        </Text>
      </View>

      <View style={styles.countContainer}>
        <Text style={styles.count}>{totalWords}</Text>
        <Text style={styles.countLabel}>Words</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2D3A50",
  },
  subtitle: {
    fontSize: 13,
    color: "#77748A",
    marginTop: 5,
    maxWidth: 240,
  },
  countContainer: {
    backgroundColor: "#F6CE83",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  count: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D3A50",
  },
  countLabel: {
    fontSize: 11,
    color: "#2D3A50",
    marginTop: 2,
  },
});

export default VocabularyHeader;

