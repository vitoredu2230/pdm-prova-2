import { View, Text, TextInput, Alert } from "react-native";
import React, { useState } from "react";

import useAuth from "../../firebase/hooks/useAuth";
import StyledButton from "../../components/StyledButton";
import globalStyles from "../../styles/globalStyles";
import { Link, useRouter } from "expo-router";
import Loading from "@/components/Loading";

export default function Create() {
  const { registerUser, loading } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (loading) return <Loading />;

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Let's create your account!</Text>
      <Text>Email:</Text>
      <TextInput
        style={globalStyles.input}
        value={email}
        onChangeText={setEmail}
      />
      <Text>Password:</Text>
      <TextInput
        style={globalStyles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <StyledButton
        title="Register"
        onPress={async () => {
          try {
            await registerUser(email, password);
            router.push("/");
          } catch (error: any) {
            Alert.alert("Register error: ", error.toString());
          }
        }}
        style={{ marginTop: 20 }}
      />
      <Text>
        You already have an account?{" "}
        <Link style={globalStyles.linkText} href={"/"}>
          Login here
        </Link>
      </Text>
    </View>
  );
}
