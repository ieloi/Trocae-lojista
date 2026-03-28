import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { tema } from '../tema/tema';

export function MenuInferior({ state, descriptors, navigation }: BottomTabBarProps) {
  // Mapa de ícones correspondentes às rotas
  const getIcon = (routeName: string): keyof typeof MaterialIcons.glyphMap => {
    switch (routeName) {
      case 'Inicio': return 'home';
      case 'Trocas': return 'swap-horiz';
      case 'Perfil': return 'storefront';
      case 'Sobre': return 'info';
      default: return 'help-outline';
    }
  };

  return (
    <View style={estilos.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const iconeName = getIcon(route.name);

        return (
          <TouchableOpacity
            key={route.key}
            style={isFocused ? estilos.botaoAtivo : estilos.botaoInativo}
            activeOpacity={isFocused ? 0.9 : 0.7}
            onPress={onPress}
          >
            <MaterialIcons 
              name={iconeName} 
              size={tema.tamanho.iconeMedio} 
              color={isFocused ? tema.cores.textoBranco : tema.cores.textoPrimario} 
              style={!isFocused ? estilos.iconeInativo : undefined} 
            />
            <Text style={isFocused ? estilos.textoAtivo : estilos.textoInativo}>{label}</Text>
          </TouchableOpacity>
        );
      })}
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
    paddingBottom: 16, // Espaço seguro reduzido
    borderTopLeftRadius: tema.borderRadius.lg,
    borderTopRightRadius: tema.borderRadius.lg,
    ...tema.sombras.flutuante,
    zIndex: 50,
  },
  botaoInativo: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  iconeInativo: {
    opacity: 0.8,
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
