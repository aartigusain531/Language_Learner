
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import * as Speech from 'expo-speech';

import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioRecorder,
} from 'expo-audio';

import type { VocabularyWord } from '../app/Dashboard/Korean/vocabulary/vocabularyData';

type Props = {
  word: VocabularyWord;
  categoryTitle: string;
  onBack: () => void;
};

export default function WordDetails({
  word,
  categoryTitle,
  onBack,
}: Props) {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const [recordingUri, setRecordingUri] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [message, setMessage] = useState('');

  const player = useAudioPlayer(recordingUri);

  // Support online images and local require() images
  const imageSource =
    typeof word.imageUrl === 'string'
      ? { uri: word.imageUrl }
      : word.imageUrl;

  // Play Korean pronunciation
  const playPronunciation = () => {
    Speech.stop();

    Speech.speak(word.korean, {
      language: 'ko-KR',
      rate: 0.85,
      pitch: 1.0,
    });
  };

  // Start recording
  const startRecording = async () => {
    try {
      const permission =
        await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Microphone permission',
          'Please allow microphone access to practise speaking.'
        );
        return;
      }

      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });

      await recorder.prepareToRecordAsync();
      recorder.record();

      setIsRecording(true);
      setRecordingUri(null);
      setMessage('Recording... Say the Korean word!');
    } catch (error) {
      console.error('Recording error:', error);
      Alert.alert('Error', 'Could not start recording.');
    }
  };

  // Stop recording
  const stopRecording = async () => {
    try {
      await recorder.stop();

      const uri = recorder.uri;

      setIsRecording(false);

      if (uri) {
        setRecordingUri(uri);
        setMessage('Your recording is ready. Listen and compare!');
      } else {
        setMessage('Recording finished, but no audio file was found.');
      }

      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: false,
      });
    } catch (error) {
      console.error('Stop recording error:', error);
      setIsRecording(false);
      Alert.alert('Error', 'Could not save your recording.');
    }
  };

  // Play your recording
  const playMyRecording = async () => {
    if (!recordingUri) {
      Alert.alert('No recording', 'Record your voice first.');
      return;
    }

    try {
      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: false,
      });

      player.seekTo(0);
      player.play();
    } catch (error) {
      console.error('Playback error:', error);
      Alert.alert('Error', 'Could not play your recording.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.headerTitle}>{categoryTitle}</Text>
          <Text style={styles.subtitle}>Learn this word</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Word Image */}
        <View style={styles.imageContainer}>
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="cover"
          />

          <TouchableOpacity
            style={styles.imageSoundButton}
            onPress={playPronunciation}
            activeOpacity={0.8}
          >
            <Text style={styles.soundIcon}>🔊</Text>
          </TouchableOpacity>
        </View>

        {/* Word Information */}
        <View style={styles.wordSection}>
          <Text style={styles.englishLabel}>ENGLISH</Text>
          <Text style={styles.englishWord}>{word.english}</Text>

          <View style={styles.divider} />

          <Text style={styles.koreanLabel}>KOREAN</Text>
          <Text style={styles.koreanWord}>{word.korean}</Text>

          <Text style={styles.romanization}>
            {word.romanization}
          </Text>

          <TouchableOpacity
            style={styles.listenButton}
            onPress={playPronunciation}
            activeOpacity={0.8}
          >
            <Text style={styles.listenButtonText}>
              🔊 Listen to pronunciation
            </Text>
          </TouchableOpacity>
        </View>

        {/* Speaking Practice */}
        <View style={styles.practiceCard}>
          <Text style={styles.practiceTitle}>
            🎤 Try it yourself
          </Text>

          <Text style={styles.practiceDescription}>
            Listen first, then record yourself saying the Korean word.
          </Text>

          <TouchableOpacity
            style={[
              styles.recordButton,
              isRecording && styles.stopButton,
            ]}
            onPress={isRecording ? stopRecording : startRecording}
            activeOpacity={0.8}
          >
            <Text style={styles.recordIcon}>
              {isRecording ? '■' : '🎙️'}
            </Text>

            <Text style={styles.recordButtonText}>
              {isRecording ? 'Stop recording' : 'Record my voice'}
            </Text>
          </TouchableOpacity>

          {!!message && (
            <Text style={styles.message}>{message}</Text>
          )}

          {recordingUri && !isRecording && (
            <TouchableOpacity
              style={styles.playRecordingButton}
              onPress={playMyRecording}
              activeOpacity={0.8}
            >
              <Text style={styles.playRecordingText}>
                ▶ Listen to my recording
              </Text>
            </TouchableOpacity>
          )}

          <Text style={styles.note}>
            Compare your recording with the Korean audio.
            Automatic pronunciation scoring is not connected yet.
          </Text>
        </View>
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
    paddingBottom: 16,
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
    fontSize: 20,
    fontWeight: '800',
    color: '#253047',
  },

  subtitle: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 3,
  },

  content: {
    paddingBottom: 35,
  },

  imageContainer: {
    width: '100%',
    height: 245,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  imageSoundButton: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },

  soundIcon: {
    fontSize: 23,
  },

  wordSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    marginTop: 18,
    alignItems: 'center',
  },

  englishLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9AA3B5',
    letterSpacing: 1.5,
  },

  englishWord: {
    fontSize: 27,
    fontWeight: '800',
    color: '#253047',
    marginTop: 6,
  },

  divider: {
    height: 1,
    width: '100%',
    backgroundColor: '#EEF0F5',
    marginVertical: 18,
  },

  koreanLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9AA3B5',
    letterSpacing: 1.5,
  },

  koreanWord: {
    fontSize: 34,
    fontWeight: '800',
    color: '#8967D5',
    marginTop: 7,
  },

  romanization: {
    fontSize: 15,
    color: '#8993A5',
    marginTop: 5,
  },

  listenButton: {
    backgroundColor: '#F0EAFE',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 14,
    marginTop: 18,
  },

  listenButtonText: {
    color: '#7955C7',
    fontWeight: '700',
    fontSize: 14,
  },

  practiceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    marginTop: 18,
  },

  practiceTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#253047',
  },

  practiceDescription: {
    fontSize: 13,
    color: '#8993A5',
    lineHeight: 20,
    marginTop: 8,
  },

  recordButton: {
    backgroundColor: '#8967D5',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 18,
  },

  stopButton: {
    backgroundColor: '#D95370',
  },

  recordIcon: {
    color: '#FFFFFF',
    fontSize: 19,
  },

  recordButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  message: {
    textAlign: 'center',
    color: '#7955C7',
    fontSize: 13,
    marginTop: 13,
  },

  playRecordingButton: {
    borderWidth: 1,
    borderColor: '#8967D5',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginTop: 14,
  },

  playRecordingText: {
    color: '#7955C7',
    fontWeight: '700',
  },

  note: {
    fontSize: 11,
    color: '#9AA3B5',
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 15,
  },
});
