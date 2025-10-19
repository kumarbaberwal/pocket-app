import { ScrollView, Text } from "react-native";

export default function Index() {
  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
      }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </ScrollView>
  );
}
