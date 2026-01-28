import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Welcome() {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Ionicons name="people-circle-outline" size={120} color="#2196F3" />
                <Text style={styles.title}>Bienvenido</Text>
                <Text style={styles.subtitle}>Sistema de Gestión de Personas y Departamentos</Text>
                <View style={styles.infoContainer}>
                    <Text style={styles.infoText}>
                        Utiliza el menú lateral para navegar entre las diferentes secciones de la aplicación.
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#333",
        marginTop: 20,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        marginBottom: 30,
    },
    infoContainer: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 10,
        boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
        elevation: 3,
        maxWidth: 400,
    },
    infoText: {
        fontSize: 14,
        color: "#666",
        textAlign: "center",
        lineHeight: 22,
    },
});
