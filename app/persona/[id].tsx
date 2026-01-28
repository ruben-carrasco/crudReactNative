import { Picker } from "@react-native-picker/picker";
import { router, useLocalSearchParams } from "expo-router";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from 'react-native-root-toast';
import { container } from "../../src/core/container";
import { TYPES } from "../../src/core/types";
import { Persona } from "../../src/domain/entities/Persona";
import { FormInput } from "../../src/ui/components/FormInput";
import { DepartamentoViewModel } from "../../src/ui/viewmodels/DepartamentoViewModel";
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
                { text: 'Confirmar', onPress: onConfirm }
            ]
        );
    }
};

export default observer(function EditarInsertarPersona() {
    const { id } = useLocalSearchParams();
    const personaId = id === "new" ? undefined : Number(id);
    const modoEdicion = personaId !== undefined;

    // Inyectamos los ViewModels
    const personaViewModel = container.get<PersonaViewModel>(TYPES.PersonaViewModel);
    const departamentoViewModel = container.get<DepartamentoViewModel>(TYPES.DepartamentoViewModel);

    // 
    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [telefono, setTelefono] = useState("");
    const [direccion, setDireccion] = useState("");
    const [foto, setFoto] = useState("");
    const [fechaNacimiento, setFechaNacimiento] = useState("");
    const [idDepartamento, setIdDepartamento] = useState(0);

    useEffect(() => {
        departamentoViewModel.cargarDepartamentos();

        if (modoEdicion && personaId) {
            personaViewModel.cargarPersona(personaId).then(() => {
                const persona = personaViewModel.personaSeleccionada;
                if (persona) {
                    setNombre(persona.nombre);
                    setApellidos(persona.apellidos);
                    setTelefono(persona.telefono);
                    setDireccion(persona.direccion);
                    setFoto(persona.foto);
                    setFechaNacimiento(persona.fechaNacimiento.toISOString().split("T")[0]);
                    setIdDepartamento(persona.idDepartamento);
                }
            });
        }
    }, []);

    const handleGuardar = async () => {
        if (!nombre || !apellidos || !telefono || !direccion || !fechaNacimiento || idDepartamento === 0) {
            Toast.show('Todos los campos son obligatorios', { duration: Toast.durations.SHORT });
            return;
        }

        const titulo = modoEdicion ? 'Actualizar Persona' : 'Crear Persona';
        const mensaje = modoEdicion 
            ? '¿Está seguro de que desea actualizar esta persona?' 
            : '¿Está seguro de que desea crear esta persona?';

        showConfirm(titulo, mensaje, async () => {
            try {
                const persona = new Persona(
                    personaId || 0,
                    nombre,
                    apellidos,
                    new Date(fechaNacimiento),
                    telefono,
                    direccion,
                    foto,
                    idDepartamento
                );

                console.log(`Intentando ${modoEdicion ? 'actualizar' : 'guardar'} persona:`, persona);

                let resultado = false;
                if (modoEdicion && personaId) {
                    resultado = await personaViewModel.actualizarPersona(personaId, persona);
                } else {
                    resultado = await personaViewModel.guardarPersona(persona);
                }

                console.log(`Resultado operación: ${resultado}`);

                if (resultado) {
                    Toast.show(modoEdicion ? 'Persona actualizada correctamente' : 'Persona creada correctamente', { duration: Toast.durations.SHORT });
                    router.back();
                } else {
                    Toast.show(personaViewModel.error || 'No se pudo guardar la persona', { duration: Toast.durations.SHORT });
                }
            } catch (error) {
                console.error("Error en handleGuardar:", error);
                Toast.show(error instanceof Error ? error.message : 'Error desconocido', { duration: Toast.durations.SHORT });
            }
        });
    };

    if (personaViewModel.loading || departamentoViewModel.loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#2196F3" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.form}>
                <Text style={styles.title}>{modoEdicion ? "Editar Persona" : "Nueva Persona"}</Text>

                <FormInput label="Nombre" value={nombre} onChangeText={setNombre} placeholder="Ingrese nombre" />

                <FormInput label="Apellidos" value={apellidos} onChangeText={setApellidos} placeholder="Ingrese apellidos" />

                <FormInput
                    label="Teléfono"
                    value={telefono}
                    onChangeText={setTelefono}
                    placeholder="Ingrese teléfono"
                    keyboardType="phone-pad"
                />

                <FormInput
                    label="Dirección"
                    value={direccion}
                    onChangeText={setDireccion}
                    placeholder="Ingrese dirección"
                    multiline
                />

                <FormInput
                    label="Fecha de Nacimiento (YYYY-MM-DD)"
                    value={fechaNacimiento}
                    onChangeText={setFechaNacimiento}
                    placeholder="2000-01-01"
                />

                <FormInput label="Foto URL (opcional)" value={foto} onChangeText={setFoto} placeholder="https://..." />

                <View style={styles.pickerContainer}>
                    <Text style={styles.label}>Departamento</Text>
                    <View style={styles.pickerWrapper}>
                        <Picker
                            selectedValue={idDepartamento}
                            onValueChange={(itemValue) => setIdDepartamento(itemValue)}
                            style={styles.picker}
                        >
                            <Picker.Item label="Seleccione departamento" value={0} />
                            {departamentoViewModel.departamentos.map((dept) => (
                                <Picker.Item key={dept.id} label={dept.nombre} value={dept.id} />
                            ))}
                        </Picker>
                    </View>
                </View>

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
    pickerContainer: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
        marginBottom: 5,
    },
    pickerWrapper: {
        backgroundColor: "#f5f5f5",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#e0e0e0",
    },
    picker: {
        height: 50,
    },
    saveButton: {
        backgroundColor: "#4CAF50",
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
