import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { TelaSobre } from './src/telas/Sobre';
import { TelaSplash } from './src/telas/Splash';
import { tema } from './src/tema/tema';

export default function App() {
  const [splashExibida, setSplashExibida] = useState(true);
  const colorScheme = useColorScheme();

  useEffect(() => {
    // 2.5s simulando o carregamento dos escopos vitais do app
    const timer = setTimeout(() => {
      setSplashExibida(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={estilos.container}>
      {splashExibida ? <TelaSplash /> : <TelaSobre />}
      <StatusBar 
        style={colorScheme === 'dark' ? 'light' : 'dark'} 
        backgroundColor={colorScheme === 'dark' ? tema.cores.textoPrimario : tema.cores.fundoCamadaAlta} 
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tema.cores.fundo, // creme default avoid blink
  },
});
