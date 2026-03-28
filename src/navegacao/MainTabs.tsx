import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { TelaInicio } from '../telas/Inicio';
import { TelaTrocas } from '../telas/Trocas';
import { TelaPerfil } from '../telas/Perfil';
import { TelaSobre } from '../telas/Sobre';

import { MenuInferior } from '../componentes/MenuInferior';
import { RootTabParamList } from './tipos';

const Tab = createBottomTabNavigator<RootTabParamList>();

export function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Inicio"
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <MenuInferior {...props} />}
    >
      <Tab.Screen name="Inicio" component={TelaInicio} />
      <Tab.Screen name="Trocas" component={TelaTrocas} />
      <Tab.Screen name="Perfil" component={TelaPerfil} />
      <Tab.Screen name="Sobre" component={TelaSobre} />
    </Tab.Navigator>
  );
}
