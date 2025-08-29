import React from 'react';
import {Image, ImageBackground, Text, View} from "react-native";
import {Tabs} from "expo-router";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";

const TabIcon = ({focused, icons, title}: any) => {
    if(focused && icons){
        return (
            <ImageBackground
                source={images.highlight}
                className="flex flex-row w-full flex-2 min-w-[112px] min-h-14 mt-4 justify-center items-center rounded-full overflow-hidden">
                <Image source={icons} tintColor="#15131" className={"size-5"}/>
                <Text className="text-secondary text-base font-semibold ml-2">{title}</Text>
            </ImageBackground>
        )
    }
    return(
        <View className="size-full justify-center items-center rounded-full mt-4">
            <Image source={icons} tintColor="#A85DB" className={"size-5"}/>
        </View>
    )
};

const _Layout = () => {
    return (
        <View className="flex-1">
            {/* Background image for entire tab navigator */}
            <Image
                source={images.bg}
                className="absolute w-full h-full z-0"
                resizeMode="cover"
            />

            <Tabs
                screenOptions={{
                    tabBarShowLabel: false,
                    tabBarItemStyle: {
                        width: '100%',
                        height: '100%',
                        justifyContent: 'center',
                        alignItems: 'center',
                    },
                    tabBarStyle: {
                        backgroundColor: 'rgba(15, 13, 35, 0.8)', // Make it semi-transparent
                        borderRadius: 50,
                        marginHorizontal: 20,
                        marginBottom: 36,
                        height: 52,
                        overflow: 'hidden',
                        borderWidth: 1,
                        borderColor: '#0f0D23',
                        position: 'absolute', // Make sure it floats over background
                        bottom: 0,
                    }
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        title: '',
                        headerShown: false,
                        tabBarIcon: ({focused}) => (
                            <TabIcon
                                focused={focused}
                                icons={icons.home}
                                title="Home"
                            />
                        )
                    }}
                />
                <Tabs.Screen
                    name="search"
                    options={{
                        title: '',
                        headerShown: false,
                        tabBarIcon: ({focused}) => (
                            <TabIcon
                                focused={focused}
                                icons={icons.search}
                                title="Search"
                            />
                        )
                    }}
                />
                <Tabs.Screen
                    name="saved."
                    options={{
                        title: '',
                        headerShown: false,
                        tabBarIcon: ({focused}) => (
                            <TabIcon
                                focused={focused}
                                icons={icons.save}
                                title="Save"
                            />
                        )
                    }}
                />
                <Tabs.Screen
                    name="profile"
                    options={{
                        title: '',
                        headerShown: false,
                        tabBarIcon: ({focused}) => (
                            <TabIcon
                                focused={focused}
                                icons={icons.person}
                                title="Profile"
                            />
                        )
                    }}
                />
            </Tabs>
        </View>
    );
}

export default _Layout;