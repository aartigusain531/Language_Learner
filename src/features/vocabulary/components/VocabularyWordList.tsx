
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { VocabularyWord } from "../types/vocabulary.types";
import VocabularyWordCard from "./VocabularyWordCard";

interface VocabularyWordListProps {
  words: VocabularyWord[];
  onWordPress: (word: VocabularyWord) => void;
}

const VocabularyWordList: React.FC<VocabularyWordListProps> = ({
  words,
  onWordPress,
}) => {
  if (words.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📖</Text>
        <Text style={styles.emptyTitle}>No words found</Text>
        <Text style={styles.emptyMessage}>
          Try changing your search or filters.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={words}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <VocabularyWordCard
          word={item}
          onPress={onWordPress}
        />
      )}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
      contentContainerStyle={styles.listContent}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EAE7E0",
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2D3A50",
  },
  emptyMessage: {
    fontSize: 13,
    color: "#77748A",
    marginTop: 6,
    textAlign: "center",
  },
});

export default VocabularyWordList;
