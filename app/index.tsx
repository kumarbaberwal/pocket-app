import pocketlogo from "@/assets/images/pocket-logo.png";
import { useSocialAuth } from "@/hooks/useSocialAuth";
import { COLORS } from "@/utils/colors";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Link } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React from 'react';
import { Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


export default function Index() {

  const { handleSocialAuth } = useSocialAuth();

  const openLink = () => {
    WebBrowser.openBrowserAsync("https://galaxies.dev")
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <Image
            source={pocketlogo}
            style={styles.logoIcon}
          />
        </View>
        <Text style={styles.title}>
          Log In
        </Text>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSocialAuth("oauth_google")}
        >
          <AntDesign name="google" size={20} color={"#000"} />
          <Text style={styles.buttonText}>
            Continue with Google
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSocialAuth("oauth_apple")}
        >
          <AntDesign name="apple" size={20} color={"#000"} />
          <Text style={styles.buttonText}>
            Continue with Apple
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.orText}>
          OR
        </Text>
        <View style={styles.line} />
      </View>

      <View style={styles.emailSection}>
        <TextInput
          style={styles.emailInput}
          placeholder="Email"
          placeholderTextColor={"#999"}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
        />

        <TouchableOpacity
          style={styles.nextButton}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>

        <Link href={"/home"} replace asChild>
          <TouchableOpacity
            style={{
              marginTop: 16,
            }}
          >
            <Text style={{
              color: COLORS.secondary,
              fontWeight: "bold",
              fontSize: 16,
              alignSelf: "center",
            }}>
              Skip for now
            </Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.footer}>
        <Text style={styles.termsText}>
          By proceeding, you agree to:{'\n'}
          Pocket&apos;s{" "}
          <Text style={styles.link} onPress={openLink}>
            Terms of Service
          </Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 80,
    backgroundColor: COLORS.white,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 30,
  },
  logoIcon: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.textDark,
  },
  buttonSection: {
    gap: 12,
  },
  button: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderColor: COLORS.border,
  },
  buttonText: {
    fontSize: 16,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 30,
    gap: 8,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  orText: {
    color: COLORS.textLight,
    fontSize: 14,
  },
  emailSection: {
    marginBottom: 30,
  },
  emailInput: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
  },
  nextButton: {
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center"
  },
  nextButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold"
  },
  footer: {
    marginTop: 20,
  },
  termsText: {
    fontSize: 12,
    color: COLORS.textGray,
    textAlign: "center",
    lineHeight: 18,
  },
  link: {
    color: COLORS.primary,
    textDecorationLine: "underline",
  }
})