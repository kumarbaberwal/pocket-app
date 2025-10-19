import { COLORS } from "@/utils/colors"
import { Stack } from "expo-router"
import React from 'react'

export default function SavesLayout() {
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
          title: "Save",
          headerTitleAlign: "center",
          headerLargeTitle: true,
          headerLargeTitleShadowVisible: false,
        }}
      />
    </Stack>
  )
}