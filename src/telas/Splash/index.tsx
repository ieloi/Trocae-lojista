import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import appConfig from '../../../app.json';
import { tema } from '../../tema/tema';
import { RootStackParamList } from '../../navegacao/tipos';

const logoImg = require('../../../assets/logo.png');

export function TelaSplash() {
  const [pulseAnim] = useState(new Animated.Value(1));
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Dispara a navegação limpa para a aba principal apos finalizar animação
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={estilos.container}>
      {/* Elementos Decorativos de Fundo */}
      <View style={estilos.blobInferior} />
      <View style={estilos.blobSuperior} />

      <View style={estilos.logoGroup}>
        <View style={estilos.logoWrapper}>
          <Animated.View style={[estilos.logoGlow, { transform: [{ scale: pulseAnim }, { scale: 1.5 }] }]} />
          <Image source={logoImg} style={estilos.logo} resizeMode="contain" />
        </View>

        <View style={estilos.textGroup}>
          <Text style={estilos.brandName}>TROCAÊ</Text>
          <Text style={estilos.subtitulo}>A sua plataforma favorita de trocas</Text>
        </View>
      </View>

      <Text style={estilos.versao}>v{appConfig.expo.version}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tema.cores.fundoCamadaAlta, // Fundo predominante web (surface_container_highest)
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  blobInferior: {
    position: 'absolute',
    bottom: -80,
    left: -80,
    width: 250,
    height: 250,
    backgroundColor: tema.cores.brilhoSecundario, // secondary-container/20
    borderRadius: 125,
    // BlurEffect nao e facilmente atingivel no RN puro webmente, a sombra difusa aproxima o efeito:
    shadowColor: tema.cores.secundariaContainer,
    shadowOpacity: 1,
    shadowRadius: 50,
    elevation: 0,
  },
  blobSuperior: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 350,
    height: 350,
    backgroundColor: tema.cores.brilhoPrimario, // primary-container/10
    borderRadius: 175,
    shadowColor: tema.cores.primariaContainer,
    shadowOpacity: 1,
    shadowRadius: 50,
    elevation: 0,
  },
  logoGroup: {
    alignItems: 'center',
    gap: tema.espacamento.secaoMaior,
    zIndex: 10,
  },
  logoWrapper: {
    width: 160,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  logoGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    backgroundColor: tema.cores.brilhoLogo, // primary opacity-5 blur-3xl scale-150
    borderRadius: 160,
  },
  logo: {
    width: '100%',
    height: '100%',
    zIndex: 20,
  },
  textGroup: {
    alignItems: 'center',
  },
  brandName: {
    fontSize: 56,
    fontWeight: '800',
    color: tema.cores.primariaContainer, // primary-container
    letterSpacing: -2,
    marginTop: tema.espacamento.secao, // compensando gap manual p mobile
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: '500',
    color: tema.cores.primariaContainer,
    letterSpacing: 0.5,
    marginTop: tema.espacamento.micro,
  },
  versao: {
    position: 'absolute',
    bottom: tema.espacamento.secao,
    fontSize: 14,
    color: tema.cores.primariaContainer,
    opacity: 0.6,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});
