import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { VocabularyWord } from "../types/vocabulary.types";

interface VocabularyWordCardProps {
  word: VocabularyWord;
  onPress: (word: VocabularyWord) => void;
}

const VocabularyWordCard: React.FC<VocabularyWordCardProps> = ({
  word,
  onPress,
}) => {
  const targetWord = word.localization?.word || "Translation unavailable";
  const romanization =
    word.localization?.romanization ||
    word.localization?.pronunciation ||
    "";

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => onPress(word)}
    >
      <View style={styles.topRow}>
        <View style={styles.wordContainer}>
          {!!word.imageUri && (
            <Image
              source={{ uri: word.imageUri }}
              style={styles.wordImage}
              resizeMode="contain"
            />
          )}
          <Text style={styles.englishWord}>{word.englishWord}</Text>

          <Text style={styles.word}>{targetWord}</Text>

          {!!romanization && (
            <Text style={styles.pronunciation}>{romanization}</Text>
          )}
        </View>

        <View
          style={[
            styles.tierBadge,
            word.accessTier === "premium"
              ? styles.premiumBadge
              : styles.freeBadge,
          ]}
        >
          <Text
            style={[
              styles.tierText,
              word.accessTier === "premium"
                ? styles.premiumText
                : styles.freeText,
            ]}
          >
            {word.accessTier === "premium" ? "PREMIUM" : "FREE"}
          </Text>
        </View>
      </View>

      <Text style={styles.meaning}>
        {word.englishMeaning || "Meaning unavailable"}
      </Text>

      <View style={styles.bottomRow}>
        <Text style={styles.level}>
          {word.level || "Level not assigned"}
        </Text>

        <Text style={styles.viewDetails}>View details →</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EAE7E0",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  wordContainer: {
    flex: 1,
  },
  wordImage: {
    width: 76,
    height: 76,
    borderRadius: 12,
    marginBottom: 8,
  },
  englishWord: {
    fontSize: 17,
    fontWeight: "600",
    color: "#8B68C8",
    marginBottom: 4,
  },
  word: {
    fontSize: 23,
    fontWeight: "700",
    color: "#2D3A50",
  },
  pronunciation: {
    fontSize: 13,
    color: "#77748A",
    marginTop: 4,
  },
  tierBadge: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  freeBadge: {
    backgroundColor: "#E4F5EC",
  },
  premiumBadge: {
    backgroundColor: "#FFF0D6",
  },
  tierText: {
    fontSize: 10,
    fontWeight: "700",
  },
  freeText: {
    color: "#278451",
  },
  premiumText: {
    color: "#A66B13",
  },
  meaning: {
    fontSize: 15,
    color: "#4D586B",
    marginTop: 12,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F0EDF2",
  },
  level: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8B68C8",
  },
  viewDetails: {
    fontSize: 12,
    fontWeight: "600",
    color: "#D85F9A",
  },
});

export default VocabularyWordCard;
