import React, { useEffect } from 'react';
import { Text, View, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// CONFIGURAÇÃO DE EXIBIÇÃO (Para ver a notificação mesmo com app aberto)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

// --- TELA DE NOTIFICAÇÕES (PASSO 3) ---
function TelaNotificacao() {
  
  useEffect(() => {
    // PASSO 4: Solicitar permissão ao carregar a tela
    solicitarPermissao();
  }, []);

  async function solicitarPermissao() {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') {
      const { status: finalStatus } = await Notifications.requestPermissionsAsync();
      if (finalStatus !== 'granted') {
        Alert.alert('Erro', 'Você precisa habilitar as notificações nas configurações!');
      }
    }
  }

  async function agendarNotificacao() {
    // PASSO 5: Agendar para daqui a 5 segundos
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Olá! 🔔",
        body: 'Esta é sua notificação local após 5 segundos.',
        data: { screen: 'Config' },
      },
      trigger: { seconds: 5 },
    });
    
    Alert.alert("Agendado!", "Saia do app e aguarde 5 segundos.");
  }

  return (
    <View style={styles.container}>
      <Ionicons name="notifications-outline" size={80} color="#6200ee" />
      <Text style={styles.title}>Push Local</Text>
      <TouchableOpacity style={styles.button} onPress={agendarNotificacao}>
        <Text style={styles.buttonText}>Receber Notificação (5s)</Text>
      </TouchableOpacity>
    </View>
  );
}

function TelaConfig() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configurações</Text>
    </View>
  );
}

// --- TAB NAVIGATOR (PASSO 2) ---
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName = route.name === 'Home' ? 'home' : 'settings';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#6200ee',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={TelaNotificacao} options={{ title: 'Início' }} />
        <Tab.Screen name="Config" component={TelaConfig} options={{ title: 'Ajustes' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 20 },
  button: { backgroundColor: '#6200ee', padding: 15, borderRadius: 10, elevation: 3 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});