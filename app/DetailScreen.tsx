// app/DetailScreen.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
// 👈 Importando componentes do React Native Paper
import { Card, Title, Paragraph } from 'react-native-paper';
import { useLocalSearchParams } from 'expo-router'; // 👈 Hook para ler os parâmetros da URL

const DetailScreen: React.FC = () => {
  // 1. Usa o hook para capturar os parâmetros
  const params = useLocalSearchParams();
  
  // 2. Garante que os parâmetros são tratados como strings ou números (TypeScript)
  const { itemId, itemTitle, itemBody } = params as {
    itemId: string; // Parâmetros vêm como strings da URL
    itemTitle: string;
    itemBody: string;
  };
  
  // Converte o ID para número apenas para exibição
  const displayId = parseInt(itemId || '0', 10);

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>{`ID do Item: ${displayId}`}</Title>
          <Paragraph style={styles.subtitle}>Título:</Paragraph>
          <Paragraph style={styles.text}>{itemTitle}</Paragraph>
          <Paragraph style={styles.subtitle}>Corpo:</Paragraph>
          <Paragraph style={styles.text}>{itemBody}</Paragraph>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5', 
  },
  card: {
    elevation: 4, 
  },
  title: {
    fontSize: 20,
    marginBottom: 16,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#333',
  },
  text: {
    fontSize: 14,
    marginBottom: 8,
  }
});

export default DetailScreen;