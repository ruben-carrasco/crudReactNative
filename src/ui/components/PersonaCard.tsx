import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Persona } from "../../domain/entities/Persona";

interface PersonaCardProps {
    persona: Persona;
    onEdit: () => void;
    onDelete: () => void;
}

export const PersonaCard: React.FC<PersonaCardProps> = ({ persona, onEdit, onDelete }) => {
    const handleEdit = () => {
        onEdit();
    };

    const handleDelete = () => {
        onDelete();
    };

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                {persona.foto ? (
                    <Image source={{ uri: persona.foto }} style={styles.photo} />
                ) : (
                    <View style={styles.photoPlaceholder}>
                        <Ionicons name="person" size={30} color="#999" />
                    </View>
                )}
                <View style={styles.info}>
                    <Text style={styles.name}>
                        {persona.nombre} {persona.apellidos}
                    </Text>
                    <Text style={styles.detail}>
                        <Ionicons name="call" size={14} color="#666" /> {persona.telefono}
                    </Text>
                    <Text style={styles.detail}>
                        <Ionicons name="location" size={14} color="#666" /> {persona.direccion}
                    </Text>
                </View>
            </View>
            <View style={styles.actions}>
                <Pressable
                    style={({ pressed }) => [
                        styles.editButton,
                        pressed && { opacity: 0.7 }
                    ]}
                    onPress={handleEdit}
                >
                    <Ionicons name="pencil" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Editar</Text>
                </Pressable>
                <Pressable
                    style={({ pressed }) => [
                        styles.deleteButton,
                        pressed && { opacity: 0.7 }
                    ]}
                    onPress={handleDelete}
                >
                    <Ionicons name="trash" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Eliminar</Text>
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 15,
        marginHorizontal: 15,
        marginVertical: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: "row",
        marginBottom: 15,
    },
    photo: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 15,
    },
    photoPlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#f0f0f0",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15,
    },
    info: {
        flex: 1,
        justifyContent: "center",
    },
    name: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 5,
    },
    detail: {
        fontSize: 14,
        color: "#666",
        marginVertical: 2,
    },
    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    editButton: {
        flex: 1,
        flexDirection: "row",
        backgroundColor: "#4CAF50",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 5,
    },
    deleteButton: {
        flex: 1,
        flexDirection: "row",
        backgroundColor: "#f44336",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 5,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "600",
        marginLeft: 5,
    },
});
