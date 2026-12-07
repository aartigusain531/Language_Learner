
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import CategoryWords from './CategoryWords';
import WordDetails from '../../../../components/WordDetails';

import {
  vocabularyCategories,
  type VocabularyCategory,
  type VocabularyWord,
} from './vocabularyData';

export default function Vocabulary() {
  const [selectedCategory, setSelectedCategory] =
    useState<VocabularyCategory | null>(null);

  const [selectedWord, setSelectedWord] =
    useState<VocabularyWord | null>(null);

  // Word details screen
  if (selectedWord && selectedCategory) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          backgroundColor="#F8FBFF"
          barStyle="dark-content"
        />

        <WordDetails
          word={selectedWord}
          categoryTitle={selectedCategory.title}
          onBack={() => setSelectedWord(null)}
        />
      </SafeAreaView>
    );
  }

  // Category words screen
  if (selectedCategory) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          backgroundColor="#F8FBFF"
          barStyle="dark-content"
        />

        <CategoryWords
          category={selectedCategory}
          onBack={() => setSelectedCategory(null)}
          onSelectWord={setSelectedWord}
        />
      </SafeAreaView>
    );
  }

  // Main vocabulary screen
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F8FBFF"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Heading */}
        <View style={styles.heading}>
          <Text style={styles.smallHeading}>
            KOREAN LEARNING
          </Text>

          <Text style={styles.title}>
            Vocabulary
          </Text>

          <Text style={styles.description}>
            Learn new Korean words through fun and interesting
            topics. Choose a category and start exploring!
          </Text>
        </View>

        {/* Learning card */}
        <View style={styles.infoCard}>
          <View style={styles.infoEmojiContainer}>
            <Text style={styles.infoEmoji}>📚</Text>
          </View>

          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>
              Build your vocabulary
            </Text>

            <Text style={styles.infoDescription}>
              Small steps, new words, better Korean!
            </Text>
          </View>
        </View>

        {/* Category heading */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Explore Categories
            </Text>

            <Text style={styles.sectionDescription}>
              Choose what you want to learn today
            </Text>
          </View>

          <Text style={styles.categoryCount}>
            {vocabularyCategories.length} topics
          </Text>
        </View>

        {/* Horizontal category cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {vocabularyCategories.map((category, index) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                { backgroundColor: category.color },
              ]}
              activeOpacity={0.85}
              onPress={() => setSelectedCategory(category)}
            >
              <View style={styles.cardTop}>
                <View style={styles.emojiContainer}>
                  <Text style={styles.categoryEmoji}>
                    {category.emoji}
                  </Text>
                </View>

                <Text style={styles.cardNumber}>
                  {String(index + 1).padStart(2, '0')}
                </Text>
              </View>

              <View>
                <Text style={styles.categoryTitle}>
                  {category.title}
                </Text>

                <Text style={styles.categoryDescription}>
                  {category.description}
                </Text>
              </View>

              <View style={styles.cardBottom}>
                <Text style={styles.wordCount}>
                  {category.words.length} words
                </Text>

                <View style={styles.arrowContainer}>
                  <Text style={styles.arrow}>→</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.swipeHint}>
          ← Swipe to explore more categories →
        </Text>

        {/* Learning tip */}
        <View style={styles.tipCard}>
          <Text style={styles.tipEmoji}>✨</Text>

          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>
              Learning tip
            </Text>

            <Text style={styles.tipDescription}>
              Try learning 5 new Korean words every day.
              Listen to their pronunciation and practise
              saying them aloud.
            </Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FBFF',
  },

  content: {
    paddingTop: 20,
    paddingBottom: 40,
  },

  heading: {
    paddingHorizontal: 20,
    marginBottom: 23,
  },

  smallHeading: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8967D5',
    letterSpacing: 1.5,
  },

  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#253047',
    marginTop: 7,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#8993A5',
    marginTop: 8,
  },

  infoCard: {
    backgroundColor: '#EDE8FF',
    borderRadius: 20,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 30,
    gap: 14,
  },

  infoEmojiContainer: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoEmoji: {
    fontSize: 30,
  },

  infoText: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#493779',
  },

  infoDescription: {
    fontSize: 12,
    color: '#76669C',
    marginTop: 5,
    lineHeight: 18,
  },

  sectionHeader: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#253047',
  },

  sectionDescription: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 5,
  },

  categoryCount: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8967D5',
    backgroundColor: '#EDE8FF',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 12,
  },

  categoryScroll: {
      paddingHorizontal: 20,
      paddingBottom: 8,
  },

 categoryCard: {
  width: 170,
  height: 205,
  borderRadius: 23,
  padding: 16,
  justifyContent: 'space-between',
  marginRight: 14,
},

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  emojiContainer: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryEmoji: {
    fontSize: 32,
  },

  cardNumber: {
    fontSize: 12,
    fontWeight: '800',
    color: '#77758A',
  },

  categoryTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#253047',
  },

  categoryDescription: {
    fontSize: 11,
    lineHeight: 16,
    color: '#6F7788',
    marginTop: 6,
  },

  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  wordCount: {
    fontSize: 11,
    fontWeight: '800',
    color: '#6F7788',
  },

  arrowContainer: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrow: {
    fontSize: 18,
    fontWeight: '800',
    color: '#493779',
  },

  swipeHint: {
    fontSize: 11,
    color: '#A0A7B5',
    textAlign: 'center',
    marginTop: 9,
    marginBottom: 28,
  },

  tipCard: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderWidth: 1,
    borderColor: '#EEF0F7',
  },

  tipEmoji: {
    fontSize: 27,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#493779',
  },

  tipDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: '#8993A5',
    marginTop: 5,
  },
});
