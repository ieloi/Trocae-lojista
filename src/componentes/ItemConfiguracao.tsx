import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { tema } from '../tema/tema';

interface ItemConfiguracaoProps {
  icone: keyof typeof MaterialIcons.glyphMap;
  titulo: string;
  corIcone?: string;
  corTexto?: string;
  onPress?: () => void;
}

export function ItemConfiguracao({ icone, titulo, corIcone = tema.cores.primaria, corTexto = tema.cores.textoPrimario, onPress }: ItemConfiguracaoProps) {
  return (
    <TouchableOpacity 
      style={estilos.container} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={estilos.ladoEsquerdo}>
        <View style={estilos.fundoIcone}>
          <MaterialIcons name={icone as any} size={tema.tamanho.iconeMedio} color={corIcone} />
        </View>
        <Text style={[estilos.titulo, { color: corTexto }]}>{titulo}</Text>
      </View>
      <MaterialIcons name="chevron-right" size={tema.tamanho.iconeMedio} color={tema.cores.textoSecundario} />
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
    gap: tema.espacamento.padrao, // do HTML flex gap-4
    flex: 1, // Permite que o laço esquerdo flexibilize
    paddingRight: tema.espacamento.padrao, // Espaço entre texto e chevron
  },
  fundoIcone: {
    width: tema.tamanho.iconeGrande,
    height: tema.tamanho.iconeGrande,
    borderRadius: tema.tamanho.iconeGrande / 2, // arredondado igual circulo
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tema.cores.fundoCamadaBaixa, // surface_container_low
  },
  titulo: {
    fontSize: 16, // ajustado para font-medium que e em geral 16px no react native
    fontWeight: '500',
    flexShrink: 1, // Faz a quebra de linha
  },
});
