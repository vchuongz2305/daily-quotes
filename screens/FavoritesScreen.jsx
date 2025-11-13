import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getFavorites, removeFromFavorites } from '../utils/storage';
import QuoteCard from '../components/QuoteCard';

const { width } = Dimensions.get('window');

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Tự động reload khi quay lại màn hình này
  useFocusEffect(
    React.useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    setLoading(true);
    const favs = await getFavorites();
    setFavorites(favs);
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  const handleRemoveFavorite = async (quote) => {
    await removeFromFavorites(quote.id);
    await loadFavorites();
  };

  if (loading) {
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
        <View style={styles.content}>
          <Text style={styles.title}>❤️ Yêu thích</Text>

        {favorites.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Chưa có danh ngôn yêu thích nào</Text>
            <Text style={styles.emptyHint}>
              Hãy đánh dấu ❤️ các danh ngôn bạn thích ở màn hình chính
            </Text>
          </View>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <QuoteCard
                quote={item}
                isFavorite={true}
                onToggleFavorite={handleRemoveFavorite}
                isAnimating={false}
              />
            )}
            contentContainerStyle={styles.list}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
            }
            showsVerticalScrollIndicator={false}
          />
        )}
        </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: width > 400 ? 32 : 26,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
    paddingHorizontal: 20,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  list: {
    paddingBottom: 20,
  },
  emptyState: {
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: 24,
    padding: width > 400 ? 32 : 24,
    marginHorizontal: Math.max(16, width * 0.04),
    marginTop: 40,
    alignItems: 'center',
    maxWidth: 500,
    alignSelf: 'center',
    width: width > 500 ? 500 : width - 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  emptyText: {
    fontSize: width > 400 ? 18 : 16,
    color: '#2d3748',
    marginBottom: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyHint: {
    fontSize: width > 400 ? 14 : 13,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },
});

