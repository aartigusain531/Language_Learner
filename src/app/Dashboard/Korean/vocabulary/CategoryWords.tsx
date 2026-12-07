
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import type {
  VocabularyCategory,
  VocabularyWord,
} from './vocabularyData';

type Props = {
  category: VocabularyCategory;
  onBack: () => void;
  onSelectWord: (word: VocabularyWord) => void;
};

export default function CategoryWords({
  category,
  onBack,
  onSelectWord,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.headerTitle}>{category.title}</Text>
          <Text style={styles.subtitle}>
            Korean vocabulary
          </Text>
        </View>
      </View>

      <View style={styles.intro}>
        <Text style={styles.emoji}>{category.emoji}</Text>
        <Text style={styles.introTitle}>{category.title}</Text>
        <Text style={styles.introDescription}>
          {category.description}
        </Text>
        <Text style={styles.wordCount}>
          {category.words.length} words to learn
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {category.words.map((word, index) => (
          <TouchableOpacity
            key={word.id}
            style={styles.wordCard}
            activeOpacity={0.8}
            onPress={() => onSelectWord(word)}
          >
            <Image
              source={{ uri: word.imageUrl }}
              style={styles.wordImage}
            />

            <View style={styles.wordInfo}>
              <Text style={styles.english}>{word.english}</Text>
              <Text style={styles.korean}>{word.korean}</Text>
              <Text style={styles.romanization}>
                {word.romanization}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FBFF',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 20,
    gap: 14,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  backText: {
    fontSize: 34,
    color: '#333333',
    lineHeight: 38,
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#253047',
  },

  subtitle: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 3,
  },

  intro: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },

  emoji: {
    fontSize: 38,
  },

  introTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#253047',
    marginTop: 8,
  },

  introDescription: {
    color: '#8993A5',
    marginTop: 5,
  },

  wordCount: {
    color: '#8967D5',
    fontWeight: '700',
    marginTop: 10,
  },

  list: {
    paddingBottom: 30,
    gap: 13,
  },

  wordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    gap: 13,
  },

  wordImage: {
    width: 76,
    height: 76,
    borderRadius: 14,
    backgroundColor: '#F0F0F0',
  },

  wordInfo: {
    flex: 1,
  },

  english: {
    fontSize: 16,
    fontWeight: '800',
    color: '#253047',
  },

  korean: {
    fontSize: 17,
    color: '#8967D5',
    fontWeight: '700',
    marginTop: 4,
  },

  romanization: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 3,
  },

  arrow: {
    fontSize: 28,
    color: '#A4AABD',
    paddingHorizontal: 5,
  },
});
