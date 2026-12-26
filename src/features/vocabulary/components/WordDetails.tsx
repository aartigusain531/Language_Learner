
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { VocabularyDetails } from "../services/vocabularyService";

interface WordDetailsProps {
  word: VocabularyDetails | null;
  languageCode: string;
  onClose: () => void;
}

const WordDetails: React.FC<WordDetailsProps> = ({
  word,
  languageCode,
  onClose,
}) => {
  if (!word) return null;

  const localization =
    word.localizations.find(
      (item) => item.languageCode === languageCode
    ) || null;

  const targetWord =
    localization?.word || "Translation unavailable";

  const pronunciation =
    localization?.romanization ||
    localization?.pronunciation ||
    "";

  const examples = word.examples.filter(
    (example) => example.languageCode === languageCode
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onClose}>
        <Ionicons name="arrow-back" size={20} color="#BD477F" />
        <Text style={styles.backText}>Back to words</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Vocabulary Image */}
        <View style={styles.imageContainer}>
          {word.imageUri ? (
            <Image
              source={{ uri: word.imageUri }}
              style={styles.wordImage}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons
                name="image-outline"
                size={48}
                color="#BD477F"
              />
              <Text style={styles.placeholderText}>
                Image coming soon
              </Text>
            </View>
          )}
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>ENGLISH WORD</Text>
          <Text style={styles.englishWord}>{word.englishWord}</Text>

          <View style={styles.divider} />

          <Text style={styles.eyebrow}>TARGET LANGUAGE</Text>
          <Text style={styles.targetWord}>{targetWord}</Text>

          {!!pronunciation && (
            <View style={styles.pronunciationBox}>
              <Ionicons
                name="volume-high-outline"
                size={21}
                color="#BD477F"
              />
              <View>
                <Text style={styles.pronunciationLabel}>
                  Pronunciation / Romanization
                </Text>
                <Text style={styles.pronunciation}>
                  {pronunciation}
                </Text>
              </View>
            </View>
          )}

          <View style={styles.badges}>
            <Text style={styles.levelBadge}>
              {word.level || "Level not assigned"}
            </Text>

            <Text
              style={[
                styles.tierBadge,
                word.accessTier === "premium"
                  ? styles.premiumBadge
                  : styles.freeBadge,
              ]}
            >
              {word.accessTier === "premium" ? "PREMIUM" : "FREE"}
            </Text>
          </View>
        </View>

        {!!word.englishMeaning && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Meaning in English</Text>
            <Text style={styles.meaning}>
              {word.englishMeaning}
            </Text>
          </View>
        )}

        {!!localization?.meaning && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Target Language Meaning
            </Text>
            <Text style={styles.meaning}>
              {localization.meaning}
            </Text>
          </View>
        )}

        {examples.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Example Sentences
            </Text>

            {examples.map((example, index) => (
              <View
                key={`${example.languageCode}-${index}`}
                style={styles.exampleCard}
              >
                <Text style={styles.exampleSentence}>
                  {example.sentence}
                </Text>

                {!!example.translation && (
                  <Text style={styles.exampleTranslation}>
                    {example.translation}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {!word.englishMeaning &&
          !localization?.meaning &&
          examples.length === 0 && (
            <View style={styles.section}>
              <Text style={styles.meaning}>
                More information is not available for this word yet.
              </Text>
            </View>
          )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECE0F8",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 9,
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 18,
  },
  backText: {
    color: "#BD477F",
    fontSize: 14,
    fontWeight: "700",
  },
  imageContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    height: 240,
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F0D9EC",
  },
  wordImage: {
    width: "100%",
    height: "100%",
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  placeholderText: {
    color: "#BD477F",
    fontSize: 13,
    fontWeight: "600",
  },
  hero: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0D9EC",
  },
  eyebrow: {
    color: "#BD477F",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  englishWord: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2D3A50",
    marginTop: 9,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0EDF2",
    width: "100%",
    marginVertical: 23,
  },
  targetWord: {
    fontSize: 42,
    fontWeight: "800",
    color: "#2D3A50",
    marginTop: 12,
    textAlign: "center",
  },
  pronunciationBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FCE5F1",
    padding: 15,
    borderRadius: 14,
    marginTop: 20,
    width: "100%",
  },
  pronunciationLabel: {
    fontSize: 11,
    color: "#77748A",
  },
  pronunciation: {
    fontSize: 17,
    fontWeight: "700",
    color: "#BD477F",
    marginTop: 4,
  },
  badges: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  levelBadge: {
    backgroundColor: "#EEE8FA",
    color: "#8B68C8",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: "hidden",
    fontSize: 12,
    fontWeight: "700",
  },
  tierBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: "hidden",
    fontSize: 12,
    fontWeight: "700",
  },
  freeBadge: {
    backgroundColor: "#E4F5EC",
    color: "#278451",
  },
  premiumBadge: {
    backgroundColor: "#FFF0D6",
    color: "#A66B13",
  },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 22,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#F0D9EC",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2D3A50",
    marginBottom: 12,
  },
  meaning: {
    fontSize: 15,
    color: "#4D586B",
    lineHeight: 24,
  },
  exampleCard: {
    backgroundColor: "#F8F7FB",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  exampleSentence: {
    fontSize: 15,
    color: "#2D3A50",
    fontWeight: "600",
  },
  exampleTranslation: {
    fontSize: 13,
    color: "#77748A",
    marginTop: 7,
  },
});

export default WordDetails;
