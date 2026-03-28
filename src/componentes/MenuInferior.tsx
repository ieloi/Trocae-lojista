import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export function MenuInferior() {
  return (
    <View style={estilos.container}>
      {/* Botão Início */}
      <TouchableOpacity style={estilos.botaoInativo} activeOpacity={0.7}>
        <MaterialIcons name="home" size={24} color="#201b0c" style={estilos.iconeInativo} />
        <Text style={estilos.textoInativo}>Início</Text>
      </TouchableOpacity>

      {/* Botão Trocas */}
      <TouchableOpacity style={estilos.botaoInativo} activeOpacity={0.7}>
        <MaterialIcons name="swap-horiz" size={24} color="#201b0c" style={estilos.iconeInativo} />
        <Text style={estilos.textoInativo}>Trocas</Text>
      </TouchableOpacity>

      {/* Botão Perfil */}
      <TouchableOpacity style={estilos.botaoInativo} activeOpacity={0.7}>
        <MaterialIcons name="storefront" size={24} color="#201b0c" style={estilos.iconeInativo} />
        <Text style={estilos.textoInativo}>Perfil</Text>
      </TouchableOpacity>

      {/* Botão Sobre (Selecionado) */}
      <TouchableOpacity style={estilos.botaoAtivo} activeOpacity={0.9}>
        <MaterialIcons name="info" size={24} color="#ffffff" />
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
    backgroundColor: 'rgba(255, 255, 255, 0.95)', // Simula backdrop blur
    paddingTop: 12,
    paddingBottom: 24, // Para lidar de forma segura com o safe area em iPhones
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    // Sombra estilo floating inversa
    shadowColor: '#201b0c',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.04,
    shadowRadius: 30,
    elevation: 10,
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
    color: '#201b0c',
    opacity: 0.6,
    marginTop: 2,
  },
  botaoAtivo: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#204e2b', // primary
    borderRadius: 9999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  textoAtivo: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 2,
  },
});
