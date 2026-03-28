import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { ContainerTela } from '../../componentes/ContainerTela';
import { tema } from '../../tema/tema';

export function TelaInicio() {
  return (
    <ContainerTela estiloPersonalizado={estilos.centralizar}>
      <Text style={estilos.titulo}>Início</Text>
    </ContainerTela>
  );
}

const estilos = StyleSheet.create({
  centralizar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: tema.cores.primariaContainer,
  },
});
