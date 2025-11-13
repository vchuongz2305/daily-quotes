import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function QuoteCard({ quote, isFavorite, onToggleFavorite, isAnimating }) {
  const fadeAnim = React.useRef(new Animated.Value(isAnimating ? 0 : 1)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: isAnimating ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isAnimating, fadeAnim]);

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      <TouchableOpacity
        style={styles.favoriteBtn}
        onPress={() => onToggleFavorite(quote)}
        activeOpacity={0.7}
      >
        <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.quoteText}>"{quote.text}"</Text>
        <Text style={styles.quoteAuthor}>— {quote.author}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: 24,
    padding: width > 400 ? 24 : 20,
    marginHorizontal: Math.max(16, width * 0.04),
    marginVertical: 12,
    minHeight: width > 400 ? 300 : 250,
    maxWidth: 600,
    alignSelf: 'center',
    width: width > 600 ? 600 : width - 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: width > 400 ? 50 : 44,
    height: width > 400 ? 50 : 44,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  favoriteIcon: {
    fontSize: width > 400 ? 32 : 28,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 20,
    paddingRight: width > 400 ? 0 : 10,
  },
  quoteText: {
    fontSize: width > 400 ? 20 : 18,
    lineHeight: width > 400 ? 32 : 28,
    color: '#2d3748',
    marginBottom: 24,
    textAlign: 'center',
    fontWeight: '500',
    paddingHorizontal: 4,
  },
  quoteAuthor: {
    fontSize: width > 400 ? 16 : 14,
    color: '#667eea',
    textAlign: 'right',
    fontStyle: 'italic',
    fontWeight: '600',
    marginTop: 8,
  },
});

