import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Departamento } from "../../domain/entities/Departamento";

interface DepartamentoCardProps {
    departamento: Departamento;
    onEdit: () => void;
    onDelete: () => void;
}

export const DepartamentoCard: React.FC<DepartamentoCardProps> = ({ departamento, onEdit, onDelete }) => {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <Ionicons name="briefcase" size={30} color="#2196F3" />
                </View>
                <View style={styles.info}>
                    <Text style={styles.name}>{departamento.nombre}</Text>
                    <Text style={styles.id}>ID: {departamento.id}</Text>
                </View>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.editButton} onPress={onEdit}>
                    <Ionicons name="pencil" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                    <Ionicons name="trash" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Eliminar</Text>
                </TouchableOpacity>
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
        alignItems: "center",
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#E3F2FD",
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
    id: {
        fontSize: 14,
        color: "#666",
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
