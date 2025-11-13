import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favorite_quotes';

// Lấy danh sách yêu thích
export const getFavorites = async () => {
  try {
    const value = await AsyncStorage.getItem(FAVORITES_KEY);
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

// Lưu danh sách yêu thích
export const saveFavorites = async (favorites) => {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
};

// Thêm quote vào yêu thích
export const addToFavorites = async (quote) => {
  try {
    const favorites = await getFavorites();
    // Kiểm tra xem quote đã tồn tại chưa
    const exists = favorites.some(fav => fav.id === quote.id);
    if (!exists) {
      favorites.push(quote);
      await saveFavorites(favorites);
    }
    return favorites;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return [];
  }
};

// Xóa quote khỏi yêu thích
export const removeFromFavorites = async (quoteId) => {
  try {
    const favorites = await getFavorites();
    const filtered = favorites.filter(fav => fav.id !== quoteId);
    await saveFavorites(filtered);
    return filtered;
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return [];
  }
};

// Kiểm tra quote có trong yêu thích không
export const isFavorite = async (quoteId) => {
  try {
    const favorites = await getFavorites();
    return favorites.some(fav => fav.id === quoteId);
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
};

