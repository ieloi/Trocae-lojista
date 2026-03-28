import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SecaoCard } from '../../componentes/SecaoCard';
import { ItemConfiguracao } from '../../componentes/ItemConfiguracao';
import { MenuInferior } from '../../componentes/MenuInferior';
import appConfig from '../../../app.json';
import { tema } from '../../tema/tema';

const brandLogo = require('../../../assets/logo.png');

export function TelaSobre() {
  return (
    <SafeAreaView style={estilos.safeArea}>
      
      {/* Top Navigation Shell */}
      <View style={estilos.headerBar}>
        <Text style={estilos.headerTitulo}>Sobre</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Hero Branding Section */}
        <View style={estilos.heroSection}>
          <View style={estilos.logoContainerWrapper}>
            <View style={estilos.logoGlow} />
            <Image 
              source={brandLogo} 
              style={estilos.logoImage} 
            />
          </View>
          <Text style={estilos.heroTitulo}>TROCAÊ</Text>
          <Text style={estilos.heroSubtitulo}>A sua plataforma favorita de trocas</Text>
        </View>

        {/* System Information & Menu Card */}
        <SecaoCard estiloPersonalizado={estilos.systemCard}>
          {/* Header do Card com Borda */}
          <View style={estilos.cardHeader}>
            <Text style={estilos.cardHeaderTitulo}>Informações do Sistema</Text>
          </View>

          <View style={estilos.cardBodyList}>
            {/* Info Item Versao */}
            <View style={estilos.infoItemContainer}>
              <View style={estilos.iconeInfoWrapper}>
                <MaterialIcons name="info" size={24} color="#204e2b" />
              </View>
              <View>
                <Text style={estilos.infoLabel}>VERSÃO DO SISTEMA</Text>
                <Text style={estilos.infoValue}>v{appConfig.expo.version}</Text>
              </View>
            </View>

            {/* Itens do Menu */}
            <ItemConfiguracao 
              icone="description" 
              titulo="Termos de Uso" 
              onPress={() => console.log('Navegar: Termos')} 
            />
            <ItemConfiguracao 
              icone="shield" 
              titulo="Política de Privacidade" 
              onPress={() => console.log('Navegar: Politica')} 
            />
            <ItemConfiguracao 
              icone="chat" 
              titulo="Enviar feedback" 
              onPress={() => console.log('Navegar: Feedback')} 
            />
          </View>
        </SecaoCard>

        {/* Action Buttons Section */}
        <View style={estilos.actionSection}>
          <TouchableOpacity style={estilos.btnPrimaryLogout} activeOpacity={0.8}>
            <MaterialIcons name="logout" size={24} color="#ffffff" />
            <Text style={estilos.txtBtnPrimary}>Sair</Text>
          </TouchableOpacity>

          <View style={estilos.dangerArea}>
            <TouchableOpacity style={estilos.btnDanger} activeOpacity={0.7}>
               <MaterialIcons name="person-off" size={24} color="#bc4749" />
               <Text style={estilos.txtBtnDanger}>Desativar Conta</Text>
            </TouchableOpacity>
            <Text style={estilos.footerDisclaimer}>
              Ao desativar sua conta, seus anúncios ficarão ocultos e novas propostas de troca não poderão ser iniciadas.
            </Text>
          </View>
        </View>

      </ScrollView>

      {/* Menu Inferior Fixo */}
      <MenuInferior />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: tema.cores.fundo,
  },
  headerBar: {
    height: 64,
    backgroundColor: tema.cores.fundoCamadaAlta, // Tom de navigation extraido do HTML
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#201b0c',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    zIndex: 10,
  },
  headerTitulo: {
    fontSize: 20,
    fontWeight: '700',
    color: tema.cores.primariaContainer,
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 40, // Espaço pós-header
    paddingBottom: 100, // Espaço para nav bar inferior se houver
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoContainerWrapper: {
    width: 128,
    height: 128,
    marginBottom: 24,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlow: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(32, 78, 43, 0.1)',
    borderRadius: 64,
    transform: [{ scale: 1.2 }],
    // BlurEffect nativo é limitado, usamos aumento de scale com baixa opacidade para simular o halo orgânico
  },
  logoImage: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: tema.cores.fundoCard,
  },
  heroTitulo: {
    fontSize: 36,
    fontWeight: '800',
    color: tema.cores.primariaContainer, // primary-container
    letterSpacing: -1,
  },
  heroSubtitulo: {
    fontSize: 14,
    color: '#414941', // on-surface-variant
    opacity: 0.7,
    marginTop: 8,
  },
  systemCard: {
    marginBottom: 40,
  },
  cardHeader: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1e8cf', // surface-container-high
    paddingBottom: 16,
    marginBottom: 24,
  },
  cardHeaderTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#201b0c',
  },
  cardBodyList: {
    gap: 24, // Equivalente a space-y-6 do layout web
  },
  infoItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconeInfoWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fdf3da',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(65, 73, 65, 0.6)',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#201b0c',
    marginTop: 2,
  },
  actionSection: {
    paddingHorizontal: 8,
    gap: 32,
  },
  btnPrimaryLogout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#386641',
    borderRadius: 9999, // full pill
    paddingVertical: 20,
    gap: 12,
    shadowColor: '#201b0c',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 3,
  },
  txtBtnPrimary: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  dangerArea: {
    alignItems: 'center',
  },
  btnDanger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  txtBtnDanger: {
    color: tema.cores.erro,
    fontSize: 16,
    fontWeight: '700',
  },
  footerDisclaimer: {
    textAlign: 'center',
    fontSize: 12,
    color: 'rgba(32, 27, 12, 0.4)',
    marginTop: 16,
    paddingHorizontal: 32,
    lineHeight: 18,
  },
});
