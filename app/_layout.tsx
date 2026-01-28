
import { Stack } from "expo-router";
import { configure } from "mobx";
import "reflect-metadata";

// Configurar MobX
configure({
  enforceActions: "never",
  computedRequiresReaction: false,
  reactionRequiresObservable: false,
  observableRequiresReaction: false,
});



export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen
        name="persona/[id]"
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: "#2196F3" },
          headerTintColor: "#fff",
          headerTitle: "Gestionar Persona"
        }}
      />
      <Stack.Screen
        name="departamento/[id]"
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: "#2196F3" },
          headerTintColor: "#fff",
          headerTitle: "Gestionar Departamento"
        }}
      />
    </Stack>
  );
}
