import { View, Text, TextInput, Alert } from "react-native";
import React, { useState } from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";

import useCollection from "@/firebase/hooks/useCollection";
import globalStyles from "@/styles/globalStyles";
import Book from "@/types/Book";
import StyledButton from "@/components/StyledButton";
import { useRouter } from "expo-router";

export default function BookCreate() {
  const { data, create, remove, refreshData, loading } =
    useCollection<Book>("books");
  const router = useRouter();

  const [titleValue, setTitleValue] = useState("");
  const [authorValue, setAuthorValue] = useState("");
  const [pagesValue, setPagesValue] = useState("");

  return (
    <KeyboardProvider>
      <View style={globalStyles.container}>
        <Text style={globalStyles.title}>Book Creation Form</Text>
        <Text style={globalStyles.subtitle}>
          Please fill the form with the book that you wanna add:
        </Text>
        <Text>Book's title:</Text>
        <TextInput
          style={globalStyles.input}
          value={titleValue}
          onChangeText={setTitleValue}
        />
        <Text>Book's author:</Text>
        <TextInput
          style={globalStyles.input}
          value={authorValue}
          onChangeText={setAuthorValue}
        />
        <Text>Book's pages:</Text>
        <TextInput
          style={globalStyles.input}
          value={pagesValue}
          onChangeText={setPagesValue}
        />

        <StyledButton
          title="Register Book"
          onPress={async () => {
            try {
              await create({
                title: titleValue,
                author: authorValue,
                pages: parseInt(pagesValue),
              });

              await refreshData();
              router.push("/home");
            } catch (error: any) {
              Alert.alert("Creation Error: ", error);
            }
          }}
        />
      </View>
    </KeyboardProvider>
  );
}
