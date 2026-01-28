import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { Persona } from "../../domain/entities/Persona";

interface PersonaCardProps {
    persona: Persona;
    onEdit: () => void;
    onDelete: () => void;
}

const PersonaCardSimpleComponent: React.FC<PersonaCardProps> = ({ persona, onEdit, onDelete }) => {
    return (
        <View style={styles.card}>
            <Text style={styles.name}>
                {persona.nombre} {persona.apellidos}
            </Text>
            <Text style={styles.detail}>{persona.telefono}</Text>

            <View style={styles.buttonContainer}>
                <Button title="Editar" onPress={onEdit} color="#4CAF50" />
                <View style={{ width: 10 }} />
                <Button title="Eliminar" onPress={onDelete} color="#f44336" />
            </View>
        </View>
    );
};

export const PersonaCardSimple = React.memo(PersonaCardSimpleComponent);

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        padding: 15,
        marginHorizontal: 15,
        marginVertical: 8,
        borderRadius: 8,
        elevation: 2,
    },
    name: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5,
    },
    detail: {
        fontSize: 14,
        color: "#666",
        marginBottom: 10,
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
    },
});
