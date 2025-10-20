import { ClerkProvider, useAuth } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { Stack } from "expo-router";
import React from 'react';
import { KeyboardProvider } from "react-native-keyboard-controller";


export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <KeyboardProvider>
        <Layout />
      </KeyboardProvider>
    </ClerkProvider>
  )
}

const Layout = () => {
  const { isSignedIn } = useAuth();

  return (
    <Stack
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Screen name="(tabs)" />
    </Stack>
  )
}