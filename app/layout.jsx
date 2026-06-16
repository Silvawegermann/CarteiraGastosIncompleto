import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6d97c0',
        },
        headerTintColor: '#e7ebee',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Carteira de Gastos' }} />
      <Stack.Screen name="cadastrar" options={{ title: 'Novo Gasto' }} />
    </Stack>
  );
}