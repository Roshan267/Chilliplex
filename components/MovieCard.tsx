import React, {Component} from 'react';
import{Link} from "expo-router"

import {Text, View, TouchableOpacity, Image} from 'react-native';

const MovieCard=({id,poster_path,vote_average,release_date,title}:Movie)=> {
    console.log(poster_path);
    return (
        <Link href={`/movies/${id}` } asChild>
            <TouchableOpacity className="w-[30%]">
                <Image
                    source={{uri:poster_path
                            ?`https://image.tmdb.org/t/p/w500/${poster_path}`
                            : 'https://placehold.co/600x400/1a1a1a/ffffff.png'
                    }}
                    className="w-full h-52 rounded-lg"
                    resizeMode={"cover"}
                />
                <Text className='text-sm font-bold text-white mt-2'>{title}</Text>
                <View className="flex-row items-center justify-between">
                    <Text className='text-xs font-medium text-light-300 mt-1'>{release_date?.split('-')[0]}
                    </Text>


                </View>
            </TouchableOpacity>
        </Link>
    );

}

export default MovieCard;