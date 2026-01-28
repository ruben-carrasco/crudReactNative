import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import React from "react";
import "reflect-metadata";

export default function DrawerLayout() {
    return (
        <Drawer
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#2196F3",
                },
                headerTintColor: "#fff",
                headerTitleStyle: {
                    fontWeight: "bold",
                },
                drawerActiveTintColor: "#2196F3",
                drawerInactiveTintColor: "#666",
            }}
        >
            {/* Pantalla 'test' eliminada porque no existe y genera advertencia */}
            <Drawer.Screen
                name="index"
                options={{
                    title: "Inicio",
                    drawerIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="personas"
                options={{
                    title: "Personas",
                    drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="departamentos"
                options={{
                    title: "Departamentos",
                    drawerIcon: ({ color, size }) => <Ionicons name="briefcase" size={size} color={color} />,
                }}
            />
        </Drawer>
    );
}
