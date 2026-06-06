import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Recetas de Cocina' }} />
      <Stack.Screen name="encebollado" options={{ title: 'Encebollado' }} />
      <Stack.Screen name="lasana" options={{ title: 'Lasaña' }} />
      <Stack.Screen name="arroz" options={{ title: 'Arroz con Pollo' }} />
    </Stack>
  );
}