import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { icons } from "@/constants/icons";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        // Add Google login logic here
        setTimeout(() => {
            setIsLoading(false);
            Alert.alert("Success", "Google login would be implemented here!");
        }, 1500);
    };

    const handleEmailLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }

        setIsLoading(true);
        // Add email login logic here
        setTimeout(() => {
            setIsLoading(false);
            Alert.alert("Success", "Email login successful!");
        }, 1500);
    };

    return (
        <SafeAreaView className="bg-primary flex-1 px-10">
            <View className="flex justify-center items-center flex-1 flex-col">
                {/* App Logo/Title */}
                <View className="items-center mb-8">
                    <Image source={icons.person} className="size-16 mb-4" tintColor="#fff" />
                    <Text className="text-white text-3xl font-bold mb-2">Welcome Back</Text>
                    <Text className="text-gray-400 text-base text-center">
                        Sign in to continue watching your favorite movies
                    </Text>
                </View>

                {/* Login Form */}
                <View className="w-full mb-6">
                    {/* Email Input */}
                    <View className="mb-4">
                        <Text className="text-gray-300 text-sm mb-2">Email</Text>
                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            className="bg-gray-800 text-white p-4 rounded-lg border border-gray-700"
                            placeholder="Enter your email"
                            placeholderTextColor="#9CA3AF"
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Password Input */}
                    <View className="mb-6">
                        <Text className="text-gray-300 text-sm mb-2">Password</Text>
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            className="bg-gray-800 text-white p-4 rounded-lg border border-gray-700"
                            placeholder="Enter your password"
                            placeholderTextColor="#9CA3AF"
                            secureTextEntry
                        />
                    </View>

                    {/* Email Login Button */}
                    <TouchableOpacity
                        className={`bg-blue-600 p-4 rounded-lg mb-4 ${isLoading ? 'opacity-50' : ''}`}
                        onPress={handleEmailLogin}
                        disabled={isLoading}
                    >
                        <Text className="text-white text-center font-semibold text-base">
                            {isLoading ? 'Signing in...' : 'Sign in with Email'}
                        </Text>
                    </TouchableOpacity>

                    {/* Divider */}
                    <View className="flex-row items-center mb-4">
                        <View className="flex-1 h-px bg-gray-600"></View>
                        <Text className="text-gray-400 px-4">or</Text>
                        <View className="flex-1 h-px bg-gray-600"></View>
                    </View>

                    {/* Google Login Button */}
                    <TouchableOpacity
                        className={`bg-white p-4 rounded-lg flex-row items-center justify-center mb-4 ${isLoading ? 'opacity-50' : ''}`}
                        onPress={handleGoogleLogin}
                        disabled={isLoading}
                    >
                        <View className="w-5 h-5 mr-3">
                            {/* Google Icon - you might want to use actual Google icon */}
                            <View className="w-5 h-5 bg-red-500 rounded-full"></View>
                        </View>
                        <Text className="text-gray-800 font-semibold text-base">
                            {isLoading ? 'Connecting...' : 'Continue with Google'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Footer Links */}
                <View className="items-center">
                    <TouchableOpacity className="mb-2">
                        <Text className="text-blue-400 text-base">Forgot Password?</Text>
                    </TouchableOpacity>

                    <View className="flex-row">
                        <Text className="text-gray-400">Don't have an account? </Text>
                        <TouchableOpacity>
                            <Text className="text-blue-400 font-semibold">Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default Login;