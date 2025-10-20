import { useSSO } from "@clerk/clerk-expo";
import { Alert } from "react-native";

export const useSocialAuth = () => {
  const { startSSOFlow } = useSSO();

  const handleSocialAuth = async (strategy: "oauth_google" | "oauth_apple") => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy
      })

      if (createdSessionId && setActive) {
        await setActive({
          session: createdSessionId,
          navigate: ({ session }) => {
            console.log("Navigate Inside");
          }
        })
      }
    } catch (error) {
      console.error("Error in handleSocialLogin: ", error);
      const provider = strategy === "oauth_google" ? "Google" : "Apple"
      Alert.alert("Error", `Failed to sign in with ${provider}. Please try again.`)
    }
  }

  return { handleSocialAuth }
}