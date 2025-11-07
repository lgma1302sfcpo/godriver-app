import { useRouter } from "expo-router"; // ✅ Import correto
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useAuthStore } from "../store/useAuthStore";

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login, loading } = useAuthStore();
    const router = useRouter(); // ✅ Usa o Router

    const handleLogin = async () => {
        const success = await login(email, password);
        if (success) {
            router.replace("/MapScreen"); // ✅ redireciona via Expo Router
        } else {
            Alert.alert("Erro", "E-mail ou senha inválidos");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>GoDriver</Text>
            <TextInput
                placeholder="E-mail"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Senha"
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? "Entrando..." : "Entrar"}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/RegisterScreen")}>
                <Text style={styles.link}>Criar conta</Text>
            </TouchableOpacity>
        </View>
    );
}

// estilos
const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
    title: { fontSize: 28, fontWeight: "bold", marginBottom: 40, color: "#007bff" },
    input: {
        width: "80%",
        height: 50,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: "#007bff",
        width: "80%",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: { color: "#fff", fontWeight: "bold" },
    link: { marginTop: 15, color: "#007bff" },
});
