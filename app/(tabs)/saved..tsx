import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, TextInput, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { icons } from "@/constants/icons";

interface Movie {
    id: string;
    title: string;
    poster_path: string;
    release_date: string;
    vote_average: number;
    runtime?: number;
}

const Save = () => {
    const [activeTab, setActiveTab] = useState<'watchlist' | 'favorites'>('watchlist');
    const [searchQuery, setSearchQuery] = useState("");

    // Mock data - replace with actual data from your app state/API
    const [watchlist, setWatchlist] = useState<Movie[]>([
        {
            id: "1",
            title: "The Dark Knight",
            poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
            release_date: "2008-07-18",
            vote_average: 9.0,
            runtime: 152
        },
        {
            id: "2",
            title: "Inception",
            poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
            release_date: "2010-07-16",
            vote_average: 8.8,
            runtime: 148
        }
    ]);

    const [favorites, setFavorites] = useState<Movie[]>([
        {
            id: "3",
            title: "Interstellar",
            poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
            release_date: "2014-11-07",
            vote_average: 8.6,
            runtime: 169
        }
    ]);

    const currentList = activeTab === 'watchlist' ? watchlist : favorites;
    const setCurrentList = activeTab === 'watchlist' ? setWatchlist : setFavorites;

    const filteredMovies = currentList.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const removeFromList = (movieId: string) => {
        Alert.alert(
            "Remove Movie",
            `Are you sure you want to remove this movie from your ${activeTab}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Remove",
                    style: "destructive",
                    onPress: () => {
                        setCurrentList(prev => prev.filter(movie => movie.id !== movieId));
                        Alert.alert("Removed", `Movie removed from ${activeTab}`);
                    }
                }
            ]
        );
    };

    const clearAll = () => {
        if (currentList.length === 0) return;

        Alert.alert(
            "Clear All",
            `Are you sure you want to clear your entire ${activeTab}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Clear All",
                    style: "destructive",
                    onPress: () => {
                        setCurrentList([]);
                        Alert.alert("Cleared", `${activeTab} cleared successfully`);
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView className="bg-primary flex-1">
            <View className="flex-1">
                {/* Header */}
                <View className="px-10 pt-6 pb-4">
                    <View className="flex-row items-center mb-6">
                        <Image source={icons.save} className="size-8 mr-3" tintColor="#fff" />
                        <Text className="text-white text-2xl font-bold">Saved Movies</Text>
                    </View>

                    {/* Tab Selector */}
                    <View className="flex-row bg-gray-800 rounded-lg p-1 mb-4">
                        <TouchableOpacity
                            className={`flex-1 py-3 rounded-lg ${activeTab === 'watchlist' ? 'bg-blue-600' : ''}`}
                            onPress={() => setActiveTab('watchlist')}
                        >
                            <Text className={`text-center font-semibold ${activeTab === 'watchlist' ? 'text-white' : 'text-gray-400'}`}>
                                Watchlist ({watchlist.length})
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            className={`flex-1 py-3 rounded-lg ${activeTab === 'favorites' ? 'bg-blue-600' : ''}`}
                            onPress={() => setActiveTab('favorites')}
                        >
                            <Text className={`text-center font-semibold ${activeTab === 'favorites' ? 'text-white' : 'text-gray-400'}`}>
                                Favorites ({favorites.length})
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Search Bar */}
                    <View className="flex-row items-center bg-gray-800 rounded-lg p-3 mb-4">
                        <TextInput
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            className="flex-1 text-white text-base"
                            placeholder={`Search ${activeTab}...`}
                            placeholderTextColor="#9CA3AF"
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery("")}>
                                <Text className="text-gray-400 ml-2">✕</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Clear All Button */}
                    {currentList.length > 0 && (
                        <TouchableOpacity
                            className="bg-red-600 rounded-lg p-3 mb-4"
                            onPress={clearAll}
                        >
                            <Text className="text-white text-center font-semibold">
                                Clear All {activeTab === 'watchlist' ? 'Watchlist' : 'Favorites'}
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Movies List */}
                <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
                    {filteredMovies.length === 0 ? (
                        <View className="flex-1 justify-center items-center px-10 py-20">
                            <Image source={icons.save} className="size-16 mb-4" tintColor="#6B7280" />
                            <Text className="text-gray-400 text-lg text-center mb-2">
                                {searchQuery ? 'No movies found' : `Your ${activeTab} is empty`}
                            </Text>
                            <Text className="text-gray-500 text-sm text-center">
                                {searchQuery
                                    ? 'Try searching with different keywords'
                                    : `Start adding movies to your ${activeTab} to see them here`
                                }
                            </Text>
                        </View>
                    ) : (
                        <View className="px-10">
                            {filteredMovies.map((movie) => (
                                <TouchableOpacity
                                    key={movie.id}
                                    className="bg-gray-800 rounded-lg p-4 mb-3 flex-row"
                                    onPress={() => Alert.alert("Movie Details", `Navigate to ${movie.title} details`)}
                                >
                                    <Image
                                        source={{ uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}` }}
                                        className="w-16 h-24 rounded-lg mr-4"
                                        resizeMode="cover"
                                    />
                                    <View className="flex-1">
                                        <Text className="text-white text-lg font-bold mb-1" numberOfLines={2}>
                                            {movie.title}
                                        </Text>
                                        <View className="flex-row items-center mb-2">
                                            <Text className="text-gray-300 text-sm mr-3">
                                                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                                            </Text>
                                            {movie.runtime && (
                                                <Text className="text-gray-300 text-sm">
                                                    {movie.runtime}min
                                                </Text>
                                            )}
                                        </View>
                                        <Text className="text-gray-300 text-sm mb-3">
                                            ⭐ {movie.vote_average?.toFixed(1)}/10
                                        </Text>
                                        <TouchableOpacity
                                            className="bg-red-600 rounded-lg py-2 px-4 self-start"
                                            onPress={() => removeFromList(movie.id)}
                                        >
                                            <Text className="text-white text-sm font-semibold">
                                                Remove from {activeTab === 'watchlist' ? 'Watchlist' : 'Favorites'}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default Save;