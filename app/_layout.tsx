// app/_layout.tsx
import { Stack } from 'expo-router';
import { Provider as PaperProvider } from 'react-native-paper';

export default function RootLayout() {
  return (
    <PaperProvider>
      <Stack>
        {/* 'index' aponta para o seu app/index.tsx (a lista da API) */}
        <Stack.Screen 
          name="index" 
          options={{ title: 'Lista de Itens da API' }} 
        />
        {/* 'DetailScreen' aponta para o seu app/DetailScreen.tsx */}
        <Stack.Screen 
          name="DetailScreen" 
          options={{ title: 'Detalhes do Item' }} 
        />
      </Stack>
    </PaperProvider>
  );
}