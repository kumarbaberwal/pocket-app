import { COLORS } from "@/utils/colors"
import React from 'react'
import { KeyboardAvoidingView, StyleSheet, Text } from 'react-native'

export default function index() {
  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <Text>index</Text>
    </KeyboardAvoidingView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  }
})