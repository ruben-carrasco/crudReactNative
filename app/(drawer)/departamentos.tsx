import { router } from "expo-router";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Button, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from 'react-native-root-toast';
import { container } from "../../src/core/container";
import { TYPES } from "../../src/core/types";
import { Departamento } from "../../src/domain/entities/Departamento";
import { SearchBar } from "../../src/ui/components/SearchBar";
import { DepartamentoViewModel } from "../../src/ui/viewmodels/DepartamentoViewModel";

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

export default observer(function DepartamentosNew() {
    const [busqueda, setBusqueda] = useState("");
    const viewModel = container.get<DepartamentoViewModel>(TYPES.DepartamentoViewModel);

    useEffect(() => {
        viewModel.cargarDepartamentos();
        return () => {
            viewModel.limpiarSeleccion();
        };
    }, []);

    const handleEdit = (id: number) => {
        showConfirm(
            'Editar Departamento',
            '¿Desea editar este departamento?',
            () => router.push(`/departamento/${id}`)
        );
    };

    const handleDelete = async (id: number) => {
        showConfirm(
            'Eliminar Departamento',
            '¿Está seguro de que desea eliminar este departamento?',
            async () => {
                try {
                    const result = await viewModel.eliminarDepartamento(id);
                    if (result) {
                        Toast.show('Eliminado', { duration: Toast.durations.SHORT });
                        router.replace('/departamentos');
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
            'Añadir Departamento',
            '¿Desea añadir un nuevo departamento?',
            () => router.push("/departamento/new")
        );
    };

    const departamentosFiltrados = viewModel.filtrarDepartamentos(busqueda);

    if (viewModel.loading && viewModel.departamentos.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#2196F3" />
                <Text>Cargando departamentos...</Text>
            </View>
        );
    }

    const renderItem = ({ item }: { item: Departamento }) => (
        <View style={styles.card}>
            <Text style={styles.name}>{item.nombre}</Text>

            <View style={styles.buttonRow}>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Editar"
                        onPress={() => handleEdit(item.id)}
                        color="#4CAF50"
                    />
                </View>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Eliminar"
                        onPress={() => handleDelete(item.id)}
                        color="#f44336"
                    />
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <SearchBar
                value={busqueda}
                onChangeText={setBusqueda}
                placeholder="Buscar..."
            />

            <FlatList
                data={departamentosFiltrados}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No hay departamentos</Text>
                    </View>
                }
            />

            <TouchableOpacity style={styles.fab} onPress={handleAdd} accessibilityLabel="Añadir departamento">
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
        marginBottom: 10,
    },
    buttonRow: {
        flexDirection: "row",
        marginTop: 10,
        gap: 10,
    },
    buttonWrapper: {
        flex: 1,
    },
    addButtonContainer: {
        margin: 15,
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
