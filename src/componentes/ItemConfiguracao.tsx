import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface ItemConfiguracaoProps {
  icone: keyof typeof MaterialIcons.glyphMap;
  titulo: string;
  onPress?: () => void;
  corIcone?: string;
  corTexto?: string;
}

export function ItemConfiguracao({ icone, titulo, onPress, corIcone = '#204e2b', corTexto = '#201b0c' }: ItemConfiguracaoProps) {
  return (
    <TouchableOpacity 
      style={estilos.container} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={estilos.ladoEsquerdo}>
        <View style={[estilos.fundoIcone, { backgroundColor: `${corIcone}15` }]}>
          <MaterialIcons name={icone} size={24} color={corIcone} />
        </View>
        <Text style={[estilos.titulo, { color: corTexto }]}>{titulo}</Text>
      </View>
      <MaterialIcons name="chevron-right" size={24} color="#C4C4C6" />
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  ladoEsquerdo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16, // do HTML flex gap-4
    flex: 1, // Permite que o laço esquerdo flexibilize
    paddingRight: 16, // Espaço entre texto e chevron
  },
  fundoIcone: {
    width: 40,
    height: 40,
    borderRadius: 20, // arredondado igual circulo
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fdf3da', // surface_container_low
  },
  titulo: {
    fontSize: 16, // ajustado para font-medium que e em geral 16px no react native
    fontWeight: '500',
    flexShrink: 1, // Faz a quebra de linha
  },
});
