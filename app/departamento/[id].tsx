import { router, useLocalSearchParams } from "expo-router";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from 'react-native-root-toast';
import { container } from "../../src/core/container";
import { TYPES } from "../../src/core/types";
import { Departamento } from "../../src/domain/entities/Departamento";
import { FormInput } from "../../src/ui/components/FormInput";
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
                { text: 'Confirmar', onPress: onConfirm }
            ]
        );
    }
};

export default observer(function EditarInsertarDepartamento() {
    const { id } = useLocalSearchParams();
    const departamentoId = id === "new" ? undefined : Number(id);
    const modoEdicion = departamentoId !== undefined;

    const viewModel = container.get<DepartamentoViewModel>(TYPES.DepartamentoViewModel);

    const [nombre, setNombre] = useState("");

    useEffect(() => {
        if (modoEdicion && departamentoId) {
            viewModel.cargarDepartamento(departamentoId).then(() => {
                const departamento = viewModel.departamentoSeleccionado;
                if (departamento) {
                    setNombre(departamento.nombre);
                }
            });
        }
    }, []);

    const handleGuardar = async () => {
        if (!nombre.trim()) {
            Toast.show('El nombre es obligatorio', { duration: Toast.durations.SHORT });
            return;
        }

        const titulo = modoEdicion ? 'Actualizar Departamento' : 'Crear Departamento';
        const mensaje = modoEdicion 
            ? '¿Está seguro de que desea actualizar este departamento?' 
            : '¿Está seguro de que desea crear este departamento?';

        showConfirm(titulo, mensaje, async () => {
            const departamento = new Departamento(departamentoId || 0, nombre);

            let resultado = false;
            if (modoEdicion && departamentoId) {
                resultado = await viewModel.actualizarDepartamento(departamentoId, departamento);
            } else {
                resultado = await viewModel.guardarDepartamento(departamento);
            }

            if (resultado) {
                Toast.show(modoEdicion ? 'Departamento actualizado' : 'Departamento creado', { duration: Toast.durations.SHORT });
                router.back();
            } else {
                Toast.show(viewModel.error || 'No se pudo guardar el departamento', { duration: Toast.durations.SHORT });
            }
        });
    };

    if (viewModel.loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#2196F3" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.form}>
                <Text style={styles.title}>{modoEdicion ? "Editar Departamento" : "Nuevo Departamento"}</Text>

                <FormInput
                    label="Nombre del Departamento"
                    value={nombre}
                    onChangeText={setNombre}
                    placeholder="Ingrese nombre del departamento"
                />

                <TouchableOpacity style={styles.saveButton} onPress={handleGuardar}>
                    <Text style={styles.saveButtonText}>{modoEdicion ? "Actualizar" : "Guardar"}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
                    <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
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
    form: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 20,
        textAlign: "center",
    },
    saveButton: {
        backgroundColor: "#2196F3",
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
    },
    saveButtonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    cancelButton: {
        backgroundColor: "#f44336",
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
        marginBottom: 20,
    },
    cancelButtonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
});
