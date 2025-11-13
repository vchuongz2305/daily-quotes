import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Dimensions,
  ScrollView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRandomQuote } from '../data/quotes';
import { addToFavorites, removeFromFavorites, isFavorite } from '../utils/storage';
import QuoteCard from '../components/QuoteCard';

const { width, height } = Dimensions.get('window');

export default function MainScreen() {
  const [currentQuote, setCurrentQuote] = useState(null);
  const [favoriteStatus, setFavoriteStatus] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    loadNewQuote();
  }, []);

  useEffect(() => {
    if (currentQuote) {
      checkFavoriteStatus();
    }
  }, [currentQuote]);

  const checkFavoriteStatus = async () => {
    if (currentQuote) {
      const fav = await isFavorite(currentQuote.id);
      setFavoriteStatus(fav);
    }
  };

  const loadNewQuote = async () => {
    setIsAnimating(true);
    setTimeout(() => {
      const newQuote = getRandomQuote();
      setCurrentQuote(newQuote);
      setIsAnimating(false);
    }, 300);
  };

  const handleToggleFavorite = async (quote) => {
    if (favoriteStatus) {
      await removeFromFavorites(quote.id);
      setFavoriteStatus(false);
    } else {
      await addToFavorites(quote);
      setFavoriteStatus(true);
    }
  };

  if (!currentQuote) {
    return (
      <LinearGradient
        colors={['#f093fb', '#f5576c', '#4facfe', '#00f2fe']}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#f093fb', '#f5576c', '#4facfe', '#00f2fe']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <Text style={styles.title}>💭 Danh ngôn hàng ngày</Text>
          
          <QuoteCard
            quote={currentQuote}
            isFavorite={favoriteStatus}
            onToggleFavorite={handleToggleFavorite}
            isAnimating={isAnimating}
          />

          <TouchableOpacity
            style={styles.newQuoteBtn}
            onPress={loadNewQuote}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#ff6b6b', '#ee5a6f', '#c44569']}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.btnText}>✨ Quote mới</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: Platform.OS === 'web' ? 40 : 20,
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: width > 400 ? 32 : 26,
    color: '#fff',
    textAlign: 'center',
    marginBottom: width > 400 ? 30 : 20,
    marginTop: 10,
    paddingHorizontal: 20,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  newQuoteBtn: {
    marginTop: width > 400 ? 30 : 20,
    marginHorizontal: Math.max(20, width * 0.05),
    borderRadius: 50,
    overflow: 'hidden',
    shadowColor: '#ff6b6b',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  btnGradient: {
    paddingVertical: width > 400 ? 16 : 14,
    paddingHorizontal: width > 400 ? 32 : 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: width > 400 ? 18 : 16,
    fontWeight: '600',
  },
});

