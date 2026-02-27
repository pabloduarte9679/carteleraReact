

import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const PELICULAS = [
  { id: '1', titulo: 'Spider-Man: Multiverso', anio: '2023', sinopsis: 'Exploración de múltiples realidades cuánticas...', img: 'https://m.media-amazon.com/images/M/MV5BMjZmZTZmMjgtMzNjYS00MDE5LTljODAtZTg4YTg5NWI3MjMxXkEyXkFqcGc@._V1_.jpg' },
  { id: '2', titulo: 'Oppenheimer', anio: '2023', sinopsis: 'Desarrollo del arma definitiva de fisión.', img: 'https://static0.srcdn.com/wordpress/wp-content/uploads/2023/05/oppenheimer-poster.jpg?q=50&fit=crop&w=265&h=392&dpr=1.5' },
  { id: '3', titulo: 'Super Mario Bros', anio: '2023', sinopsis: 'Misión de rescate en el Reino Champiñón.', img:'https://static0.srcdn.com/wordpress/wp-content/uploads/2025/02/01546856_poster_w780.jpg?q=50&fit=contain&w=480&dpr=1.5' },
];

export default function CarteleraScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={PELICULAS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('Detalle', { pelicula: item })}
          >
            <Text style={styles.movieTitle}>{item.titulo}</Text>
            <Text style={styles.link}>VER ESPECIFICACIONES ➡️</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#06060b' },
  card: { backgroundColor: '#1a1a2e', padding: 20, marginBottom: 10, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#ff00ff' },
  movieTitle: { fontSize: 18, fontWeight: 'bold', color: '#00ffff' },
  link: { color: '#39ff14', marginTop: 5, fontSize: 12 }
});
