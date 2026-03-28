import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { tema } from '../tema/tema';

interface SecaoCardProps {
  children: ReactNode;
  estiloPersonalizado?: ViewStyle;
}

export function SecaoCard({ children, estiloPersonalizado }: SecaoCardProps) {
  return <View style={[estilos.card, estiloPersonalizado]}>{children}</View>;
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: tema.cores.fundoCard,
    borderRadius: tema.borderRadius.lg,
    padding: tema.espacamento.secao, // M3 breathing padding
    marginBottom: tema.espacamento.largo,
    ...tema.sombras.ambient,
  },
});
