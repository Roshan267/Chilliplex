import React, { useState } from 'react';
import { ScrollView, Text, View, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack, router } from "expo-router";
import useFetch from "@/Services/useFetch";
import { fetchMovieDetails } from "@/Services/api";
import { icons } from "@/constants/icons";

const MovieDetails = () => {
    const { id } = useLocalSearchParams();
    const { data: movie, loading, error } = useFetch(() => fetchMovieDetails(id as string));

    // State for save buttons - replace with your actual saved state management
    const [isInWatchlist, setIsInWatchlist] = useState(false);
    const [isInFavorites, setIsInFavorites] = useState(false);

    const handleAddToWatchlist = () => {
        // Add logic to save to your app's state/storage
        setIsInWatchlist(!isInWatchlist);
        console.log('Movie added to watchlist:', movie);
        // You can also add to AsyncStorage, Redux, Context, etc.
    };

    const handleAddToFavorites = () => {
        // Add logic to save to your app's state/storage
        setIsInFavorites(!isInFavorites);
        console.log('Movie added to favorites:', movie);
        // You can also add to AsyncStorage, Redux, Context, etc.
    };

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />
            <View className='bg-primary flex-1'>
                {loading && (
                    <View className='flex-1 justify-center items-center'>
                        <ActivityIndicator size="large" color="#ffffff" />
                        <Text className='text-white mt-2'>Loading movie details...</Text>
                    </View>
                )}

                {error && (
                    <View className='flex-1 justify-center items-center'>
                        <Text className='text-white text-center'>Error loading movie details</Text>
                    </View>
                )}

                {!movie && !loading && !error && (
                    <View className='flex-1 justify-center items-center'>
                        <Text className='text-white text-center'>Movie not found</Text>
                    </View>
                )}

                {movie && !loading && (
                    <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
                        <View>
                            <Image
                                source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
                                className='w-full h-[550px]'
                                resizeMode="cover"
                            />
                        </View>
                        <View className='p-4'>
                            <Text className='text-white text-2xl font-bold mb-1'>{movie.title}</Text>
                            <View className='flex-row items-center mb-2'>
                                <Text className='text-gray-300 text-base mr-3'>
                                    {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                                </Text>
                                {movie.runtime && (
                                    <Text className='text-gray-300 text-base'>
                                        {movie.runtime}min
                                    </Text>
                                )}
                            </View>
                            <Text className='text-gray-300 text-base mb-4'>
                                ⭐ {movie.vote_average?.toFixed(1)}/10
                            </Text>
                            <Text className='text-gray-300 text-base mb-4'>{movie.overview}</Text>

                            {movie.genres && movie.genres.length > 0 && (
                                <View className='mb-4'>
                                    <Text className='text-white font-semibold mb-2'>Genres</Text>
                                    <View className='flex-row flex-wrap'>
                                        {movie.genres.map((genre, index) => (
                                            <View key={genre.id} className='bg-gray-700 px-3 py-1 rounded-full mr-2 mb-2'>
                                                <Text className='text-gray-300 text-sm'>{genre.name}</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            )}

                            {(movie.budget > 0 || movie.revenue > 0) && (
                                <View className='flex-row items-center justify-between mb-4'>
                                    {movie.budget > 0 && (
                                        <View className='flex-1'>
                                            <Text className='text-white font-semibold'>Budget</Text>
                                            <Text className='text-gray-300'>
                                                ${movie.budget >= 1000000000
                                                ? `${(movie.budget / 1000000000).toFixed(1)}B`
                                                : `${(movie.budget / 1000000).toFixed(0)}M`
                                            }
                                            </Text>
                                        </View>
                                    )}
                                    {movie.revenue > 0 && (
                                        <View className='flex-1'>
                                            <Text className='text-white font-semibold'>Revenue</Text>
                                            <Text className='text-gray-300'>
                                                ${movie.revenue >= 1000000000
                                                ? `${(movie.revenue / 1000000000).toFixed(1)}B`
                                                : `${(movie.revenue / 1000000).toFixed(0)}M`
                                            }
                                            </Text>
                                        </View>
                                    )}
                                </View>
                            )}

                            {movie.credits && movie.credits.cast && movie.credits.cast.length > 0 && (
                                <View className='mt-4'>
                                    <Text className='text-white font-semibold text-lg mb-2'>Cast</Text>
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                        {movie.credits.cast.slice(0, 10).map((actor, index) => (
                                            <View key={actor.id} className='mr-3 w-24'>
                                                {actor.profile_path ? (
                                                    <Image
                                                        source={{ uri: `https://image.tmdb.org/t/p/w185${actor.profile_path}` }}
                                                        className='w-20 h-20 rounded-full mb-1'
                                                        resizeMode="cover"
                                                    />
                                                ) : (
                                                    <View className='w-20 h-20 rounded-full bg-gray-600 mb-1 justify-center items-center'>
                                                        <Text className='text-gray-400 text-xs'>No Photo</Text>
                                                    </View>
                                                )}
                                                <Text className='text-white text-xs font-semibold text-center' numberOfLines={1}>
                                                    {actor.name}
                                                </Text>
                                                <Text className='text-gray-400 text-xs text-center' numberOfLines={1}>
                                                    {actor.character}
                                                </Text>
                                            </View>
                                        ))}
                                    </ScrollView>
                                </View>
                            )}
                        </View>
                    </ScrollView>
                )}

                {/* Save Buttons */}
                {movie && !loading && (
                    <View className='absolute bottom-16 left-0 right-0 px-4 flex-row gap-3'>
                        <TouchableOpacity
                            className={`flex-1 py-3.5 rounded-lg flex-row items-center justify-center ${
                                isInWatchlist ? 'bg-green-600' : 'bg-gray-700'
                            }`}
                            onPress={handleAddToWatchlist}
                        >
                            <Image
                                source={icons.save}
                                className='size-5 mr-2'
                                tintColor='#fff'
                            />
                            <Text className='text-white font-semibold'>
                                {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            className={`flex-1 py-3.5 rounded-lg flex-row items-center justify-center ${
                                isInFavorites ? 'bg-red-600' : 'bg-gray-700'
                            }`}
                            onPress={handleAddToFavorites}
                        >
                            <Text className='text-white font-semibold mr-2'>♥</Text>
                            <Text className='text-white font-semibold'>
                                {isInFavorites ? 'Favorited' : 'Add to Favorites'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Go Back Button */}
                <TouchableOpacity
                    className='absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50'
                    onPress={router.back}
                >
                    <Image source={icons.arrow} className='size-5 mr-1 mt-0.5 rotate-180' tintColor='#ffff'/>
                    <Text className='text-white font-semibold text-base'>Go back</Text>
                </TouchableOpacity>
            </View>
        </>
    );
};

export default MovieDetails;