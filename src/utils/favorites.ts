import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITES_KEY = "manzuma_favorites";

// Get all favorite track numbers
export async function getFavorites(): Promise<number[]> {
  try {
    const savedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);

    return savedFavorites ? JSON.parse(savedFavorites) : [];
  } catch (error) {
    console.error("Error loading favorites:", error);
    return [];
  }
}

// Add a track to favorites
export async function addFavorite(trackNumber: number): Promise<void> {
  try {
    const favorites = await getFavorites();

    if (!favorites.includes(trackNumber)) {
      favorites.push(trackNumber);

      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error("Error adding favorite:", error);
  }
}

// Remove a track from favorites
export async function removeFavorite(trackNumber: number): Promise<void> {
  try {
    const favorites = await getFavorites();

    const updatedFavorites = favorites.filter((track) => track !== trackNumber);

    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
  } catch (error) {
    console.error("Error removing favorite:", error);
  }
}
