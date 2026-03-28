import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { CompositeNavigationProp } from '@react-navigation/native';

// Telas do Menu Inferior
export type RootTabParamList = {
  Inicio: undefined;
  Trocas: undefined;
  Perfil: undefined;
  Sobre: undefined;
};

// Telas do App Inteiro (Stack)
export type RootStackParamList = {
  Splash: undefined;
  MainTabs: undefined;
};

export type AppNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;
