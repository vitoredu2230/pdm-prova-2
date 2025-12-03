import { faker } from "@faker-js/faker";
import { Stack, useGlobalSearchParams } from "expo-router";
import { Alert, Text, TextInput, View } from "react-native";

import HeaderRight from "../../../components/HeaderRight";
import Loading from "../../../components/Loading";
import StyledButton from "../../../components/StyledButton";
import useDocument from "../../../firebase/hooks/useDocument";
import globalStyles from "../../../styles/globalStyles";
import Book from "../../../types/Book";
import { useState } from "react";

export default function BookDetails() {
  const { id } = useGlobalSearchParams();

  // for convenience, you can extract data and rename it to "book" by typing data:your_alias_for_data
  const {
    data: book,
    loading,
    upsert,
  } = useDocument<Book>("books", id as string, true);

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");

  // important: always check for loading state since firestore is async!
  // Also, you can check for existence of book object so your type Book | undefined becomes a Book for sure
  if (loading || !book) return <Loading />;

  const handleEditPress = () => {
    setTitle(book.title);
    setAuthor(book.author);
    setPages(book.pages?.toString() ?? "");
    setEditing(true);
  };

  const handleSave = async () => {
    try {
      await upsert({
        ...book,
        title,
        author,
        pages: parseInt(pages) || 0,
      });
      Alert.alert("Updated successfuly!");
      setEditing(false);
    } catch (error: any) {
      Alert.alert("Save error: ", error);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Stack.Screen
        options={{
          title: "Book",
          headerRight: () => <HeaderRight />,
        }}
      />

      <Text style={globalStyles.title}>Book Details</Text>

      <Text>id: {id}</Text>
      <Text>Title: {book.title}</Text>
      <Text>Author: {book.author}</Text>
      <Text>Pages: {book.pages}</Text>

      <StyledButton title="Update Book" onPress={handleEditPress} />

      <StyledButton
        title="Random Update"
        onPress={async () => {
          try {
            await upsert({
              ...book, // repeating the existing book object
              title: faker.lorem.words(4), // updating title
            });
          } catch (error: any) {
            Alert.alert("Update Book error", error.toString());
          }
        }}
      />
      {editing && (
        <View style={{ marginTop: 20 }}>
          <Text style={globalStyles.title}>Update Book</Text>

          <Text>Title</Text>
          <TextInput
            style={globalStyles.input}
            value={title}
            onChangeText={setTitle}
          />
          <Text>Author</Text>
          <TextInput
            style={globalStyles.input}
            value={author}
            onChangeText={setAuthor}
          />
          <Text>Title</Text>
          <TextInput
            style={globalStyles.input}
            value={pages}
            onChangeText={setPages}
          />

          <StyledButton title="Save" onPress={handleSave} />
        </View>
      )}
    </View>
  );
}
