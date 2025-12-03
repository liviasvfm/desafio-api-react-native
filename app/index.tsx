// app/index.tsx (Antigo HomeScreen)
import React, { useState, useEffect } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Button, DefaultTheme } from 'react-native-paper';
import { useRouter } from 'expo-router'; // 👈 Importante: Usamos useRouter para navegação

// 1. Defina o Tipo de Dados da sua API
interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

const HomeScreen: React.FC = () => {
  const router = useRouter(); // 👈 Inicializa o router
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // Função para Buscar os Dados da API
  const fetchPosts = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
      const data: Post[] = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []); 

  // Exibe o indicador de carregamento
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={DefaultTheme.colors.primary} />
      </View>
    );
  }

  // Função para lidar com a navegação usando Expo Router
  const handlePressDetail = (post: Post) => {
    // 👈 Navega para a rota DetailScreen, passando parâmetros na URL
    router.push({
      pathname: "DetailScreen",
      params: { 
        itemId: post.id, 
        itemTitle: post.title, 
        itemBody: post.body 
      }
    });
  };

  // Renderização de cada item da lista
  const renderItem = ({ item }: { item: Post }) => (
    <Card style={styles.card}>
      <Card.Content>
        <Title>{item.title}</Title>
        <Paragraph numberOfLines={2}>{item.body}</Paragraph>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => handlePressDetail(item)}>Ver Detalhes</Button>
      </Card.Actions>
    </Card>
  );

  return (
    <FlatList
      data={posts}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
    />
  );
};

// ... (Styles permanecem os mesmos)
const styles = StyleSheet.create({
  list: { padding: 8 },
  card: { marginVertical: 4 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;