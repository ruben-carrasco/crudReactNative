import { router } from "expo-router";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from 'react-native-root-toast';
import { container } from "../../src/core/container";
import { TYPES } from "../../src/core/types";
import { Persona } from "../../src/domain/entities/Persona";
import { PersonaCard } from "../../src/ui/components/PersonaCard";
import { SearchBar } from "../../src/ui/components/SearchBar";
import { PersonaViewModel } from "../../src/ui/viewmodels/PersonaViewModel";

// Función helper para mostrar confirmación multiplataforma
const showConfirm = (title: string, message: string, onConfirm: () => void) => {
    if (Platform.OS === 'web') {
        if (window.confirm(`${title}\n${message}`)) {
            onConfirm();
        }
    } else {
        Alert.alert(
            title,
            message,
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Confirmar', onPress: onConfirm, style: 'destructive' }
            ]
        );
    }
};

export default observer(function PersonasNew() {
    const [busqueda, setBusqueda] = useState("");
    const viewModel = container.get<PersonaViewModel>(TYPES.PersonaViewModel);

    useEffect(() => {
        viewModel.cargarPersonas();
        return () => {
            viewModel.limpiarSeleccion();
        };
    }, []);

    const handleEdit = (id: number) => {
        showConfirm(
            'Editar Persona',
            '¿Desea editar esta persona?',
            () => router.push(`/persona/${id}`)
        );
    };

    const handleDelete = async (id: number) => {
        showConfirm(
            'Eliminar Persona',
            '¿Está seguro de que desea eliminar esta persona?',
            async () => {
                try {
                    const result = await viewModel.eliminarPersona(id);
                    if (result) {
                        Toast.show('Eliminado', { duration: Toast.durations.SHORT });
                        router.replace('/personas');
                    } else {
                        Toast.show(viewModel.error || 'No se pudo eliminar', { duration: Toast.durations.SHORT });
                    }
                } catch (error) {
                    Toast.show(String(error), { duration: Toast.durations.SHORT });
                }
            }
        );
    };

    const handleAdd = () => {
        showConfirm(
            'Añadir Persona',
            '¿Desea añadir una nueva persona?',
            () => router.push("/persona/new")
        );
    };

    const personasFiltradas = viewModel.filtrarPersonas(busqueda);

    if (viewModel.loading && viewModel.personas.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#2196F3" />
                <Text>Cargando personas...</Text>
            </View>
        );
    }

    const renderItem = ({ item }: { item: Persona }) => {
        return (
            <PersonaCard
                persona={item}
                onEdit={() => handleEdit(item.id)}
                onDelete={() => handleDelete(item.id)}
            />
        );
    };

    return (
        <View style={styles.container}>
            <SearchBar
                value={busqueda}
                onChangeText={setBusqueda}
                placeholder="Buscar..."
            />

            <FlatList
                data={personasFiltradas}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No hay personas</Text>
                    </View>
                }
            />

            <TouchableOpacity style={styles.fab} onPress={handleAdd} accessibilityLabel="Añadir persona">
                <Text style={styles.fabIcon}>＋</Text>
            </TouchableOpacity>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    centerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    emptyContainer: {
        padding: 50,
        alignItems: "center",
    },
    emptyText: {
        fontSize: 16,
        color: "#999",
    },
    fab: {
        position: "absolute",
        right: 20,
        bottom: 30,
        backgroundColor: "#2196F3",
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
    },
    fabIcon: {
        color: "#fff",
        fontSize: 32,
        fontWeight: "bold",
    },
});
