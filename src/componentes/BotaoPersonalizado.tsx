import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';

interface PropriedadesBotao extends TouchableOpacityProps {
  titulo: string;
}

export function BotaoPersonalizado({ titulo, ...resto }: PropriedadesBotao) {
  return (
    <TouchableOpacity style={estilos.botao} {...resto}>
      <Text style={estilos.textoBotao}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
