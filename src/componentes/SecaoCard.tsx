import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface SecaoCardProps {
  children: ReactNode;
  estiloPersonalizado?: ViewStyle;
}

export function SecaoCard({ children, estiloPersonalizado }: SecaoCardProps) {
  return <View style={[estilos.container, estiloPersonalizado]}>{children}</View>;
}

const estilos = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff', // surface_container_lowest
    borderRadius: 32, // lg (2rem)
    padding: 32,
    marginBottom: 40,
    // Sombra orgânica (ambient shadow)
    shadowColor: '#201b0c', // on_background
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 2, // Para Android
  },
});
