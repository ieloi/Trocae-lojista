import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { RootNavigator } from './src/navegacao';
import { tema } from './src/tema/tema';

export default function App() {
  const colorScheme = useColorScheme();

  return (
    <>
      <StatusBar
        style={colorScheme === 'dark' ? 'light' : 'dark'}
        backgroundColor={colorScheme === 'dark' ? tema.cores.textoPrimario : tema.cores.fundoCamadaAlta}
      />
      <RootNavigator />
    </>
  );
}
