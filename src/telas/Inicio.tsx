import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function TelaInicio() {
  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Bem-vindo ao Trocae Lojista!</Text>
      <Text style={estilos.subtitulo}>Sua aplicação base está configurada em Português.</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
