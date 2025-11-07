import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";

export default function Layout() {
    return (
        <>
            <StatusBar style="auto" />
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: "slide_from_right",
                }}
            >
                {/* Tela inicial (index.tsx) */}
                <Stack.Screen name="index" />

                {/* Outras telas */}
                <Stack.Screen name="LoginScreen" />
                <Stack.Screen name="RegisterScreen" />
                <Stack.Screen name="MapScreen" />
                <Stack.Screen name="PassengerMap" />
                <Stack.Screen name="DriverMap" />
            </Stack>
        </>
    );
}
