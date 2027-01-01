
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";

import type { AlphabetLetter } from "../types/alphabettypes";

// =====================================================
// PROPS
// =====================================================

interface LetterCardProps {
  letter: AlphabetLetter;
  selected: boolean;
  onPress: () => void;
  width?: number | `${number}%`;
}

// =====================================================
// COLORS
// =====================================================

const C = {
  card: "#151E3D",
  selected: "#25204D",
  purple: "#9272FF",
  cyan: "#55DDF5",
  white: "#FFFFFF",
  muted: "#7885AA",
  border: "#293456",
};

// =====================================================
// LETTER CARD
// =====================================================

export default function LetterCard({
  letter,
  selected,
  onPress,
  width = "22%",
}: LetterCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${letter.name}, ${letter.pronunciation}`}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.card,
        { width },
        selected && styles.selectedCard,
        pressed && styles.pressedCard,
      ]}
    >
      <View style={styles.symbolContainer}>
        <Text
          style={[
            styles.symbol,
            selected && styles.selectedSymbol,
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {letter.symbol}
        </Text>
      </View>

      <Text
        style={[
          styles.name,
          selected && styles.selectedName,
        ]}
        numberOfLines={1}
      >
        {letter.name}
      </Text>

      {selected && <View style={styles.indicator} />}
    </Pressable>
  );
}

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({
  card: {
    minWidth: 55,
    aspectRatio: 1,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
    position: "relative",
    overflow: "hidden",
  },

  selectedCard: {
    backgroundColor: C.selected,
    borderColor: C.purple,
    borderWidth: 2,
  },

  pressedCard: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },

  symbolContainer: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  symbol: {
    color: C.white,
    fontSize: 27,
    fontWeight: "700",
    textAlign: "center",
  },

  selectedSymbol: {
    color: C.cyan,
  },

  name: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 3,
  },

  selectedName: {
    color: C.white,
  },

  indicator: {
    position: "absolute",
    bottom: 0,
    width: 20,
    height: 3,
    backgroundColor: C.cyan,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
});
