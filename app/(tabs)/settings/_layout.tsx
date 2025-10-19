import { COLORS } from "@/utils/colors"
import { Stack } from "expo-router"
import React from 'react'

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: COLORS.white,
        }
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          // headerShown: false,
          title: "Settings",
          headerTitleAlign: "center",
          headerLargeTitle: true,
          headerLargeTitleShadowVisible: false,
        }}
      />
    </Stack>
  )
}