import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { tema } from '../tema/tema';

export function MenuInferior() {
  return (
    <View style={estilos.container}>
      {/* Botão Início */}
      <TouchableOpacity style={estilos.botaoInativo} activeOpacity={0.7}>
        <MaterialIcons name="home" size={tema.tamanho.iconeMedio} color={tema.cores.textoPrimario} style={estilos.iconeInativo} />
        <Text style={estilos.textoInativo}>Início</Text>
      </TouchableOpacity>

      {/* Botão Trocas */}
      <TouchableOpacity style={estilos.botaoInativo} activeOpacity={0.7}>
        <MaterialIcons name="swap-horiz" size={tema.tamanho.iconeMedio} color={tema.cores.textoPrimario} style={estilos.iconeInativo} />
        <Text style={estilos.textoInativo}>Trocas</Text>
      </TouchableOpacity>

      {/* Botão Perfil */}
      <TouchableOpacity style={estilos.botaoInativo} activeOpacity={0.7}>
        <MaterialIcons name="storefront" size={tema.tamanho.iconeMedio} color={tema.cores.textoPrimario} style={estilos.iconeInativo} />
        <Text style={estilos.textoInativo}>Perfil</Text>
      </TouchableOpacity>

      {/* Botão Sobre (Selecionado) */}
      <TouchableOpacity style={estilos.botaoAtivo} activeOpacity={0.9}>
        <MaterialIcons name="info" size={tema.tamanho.iconeMedio} color={tema.cores.textoBranco} />
        <Text style={estilos.textoAtivo}>Sobre</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: tema.cores.fundoNavegacao, // Simula backdrop blur
    paddingTop: 12,
    paddingBottom: 24, // Para lidar de forma segura com o safe area em iPhones
    borderTopLeftRadius: tema.borderRadius.lg,
    borderTopRightRadius: tema.borderRadius.lg,
    ...tema.sombras.flutuante,
    zIndex: 50,
  },
  botaoInativo: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  iconeInativo: {
    opacity: 0.6,
  },
  textoInativo: {
    fontSize: 12,
    fontWeight: '500',
    color: tema.cores.textoPrimario,
    opacity: 0.6,
    marginTop: 2,
  },
  botaoAtivo: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tema.cores.primaria, // primary
    borderRadius: tema.borderRadius.pill,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  textoAtivo: {
    fontSize: 12,
    fontWeight: '600',
    color: tema.cores.textoBranco,
    marginTop: 2,
  },
});
