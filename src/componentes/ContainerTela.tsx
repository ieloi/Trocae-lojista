import React, { ReactNode } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tema } from '../tema/tema';

interface ContainerTelaProps {
  children: ReactNode;
  estiloPersonalizado?: ViewStyle;
  corDeFundo?: string;
  removerMargemInferior?: boolean; // Útil para abas
}

export function ContainerTela({ 
  children, 
  estiloPersonalizado, 
  corDeFundo = tema.cores.fundo,
  removerMargemInferior = true // Deixamos o SafeArea pular a margem bottom para o nosso BottomMenu renderizar fluidamente 
}: ContainerTelaProps) {
  
  const edgesContext = removerMargemInferior 
    ? (['top', 'left', 'right'] as const) 
    : undefined; // se undefined, ele protege os 4 lados nativo

  return (
    <SafeAreaView 
      edges={edgesContext}
      style={[
        estilos.container, 
        { backgroundColor: corDeFundo }, 
        estiloPersonalizado
      ]}
    >
      {children}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
  },
});
