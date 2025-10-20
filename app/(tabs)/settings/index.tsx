import { useAuth, useUser } from "@clerk/clerk-expo";
import React from 'react';
import { Button, ScrollView, Text } from 'react-native';

export default function Settings() {
  const { signOut } = useAuth();
  const { user } = useUser();


  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
      }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text>Your account: {user?.emailAddresses[0].emailAddress}</Text>
      <Button title="SignOut" onPress={() => signOut()} />
    </ScrollView>
  )
}