import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useAuthStore } from "../store/useAuthStore";

export default function RegisterScreen({ navigation }: any) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("driver"); // pode ser driver ou passenger
    const { register, loading } = useAuthStore();

    const handleRegister = async () => {
        const success = await register(name, email, password, role);
        if (success) {
            Alert.alert("Sucesso", "Conta criada com sucesso!");
            navigation.replace("Login");
        } else {
            Alert.alert("Erro", "Não foi possível criar a conta.");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Crie sua conta</Text>
            <TextInput placeholder="Nome" style={styles.input} value={name} onChangeText={setName} />
            <TextInput placeholder="E-mail" style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" />
            <TextInput placeholder="Senha" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
            <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? "Criando..." : "Cadastrar"}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.link}>Já tenho uma conta</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
    title: { fontSize: 26, fontWeight: "bold", marginBottom: 30 },
    input: {
        width: "80%",
        height: 50,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    button: { backgroundColor: "#007bff", width: "80%", padding: 15, borderRadius: 8, alignItems: "center" },
    buttonText: { color: "#fff", fontWeight: "bold" },
    link: { marginTop: 15, color: "#007bff" },
});
