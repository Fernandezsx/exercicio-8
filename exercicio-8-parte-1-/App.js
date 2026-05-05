import React, { useState, memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// --- COMPONENTES FILHOS ---

// Componente que re-renderiza toda vez que o Pai muda (Sem otimização)
const FilhoLento = () => {
  console.log("🔴 [LOG] Filho Lento (Sem Memo) renderizou!");
  return (
    <View style={[styles.card, styles.cardLento]}>
      <Text style={styles.cardTitle}>Sem React.memo</Text>
      <Text>Eu renderizo toda vez que o contador muda.</Text>
    </View>
  );
};

// Componente otimizado (Só renderiza se as props mudarem)
const FilhoRapido = memo(() => {
  console.log("🟢 [LOG] Filho Rápido (Com Memo) renderizou!");
  return (
    <View style={[styles.card, styles.cardRapido]}>
      <Text style={styles.cardTitle}>Com React.memo</Text>
      <Text>Eu só renderizei uma vez (ou se minhas props mudarem).</Text>
    </View>
  );
});

// --- TELA PRINCIPAL (PASSO 2) ---

function TelaPerformance() {
  const [contador, setContador] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Renderizações</Text>
        <Text style={styles.counterText}>{contador} re-renders</Text>
      </View>

      <View style={styles.content}>
        <FilhoLento />
        <FilhoRapido />

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => setContador(prev => prev + 1)}
        >
          <Text style={styles.buttonText}>Incrementar Pai</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          ℹ️ Abra o console (terminal) para ver a diferença de performance.
        </Text>
      </View>
    </SafeAreaView>
  );
}

// --- CONFIGURAÇÃO DO NAVEGADOR (PASSO 1) ---

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="PerformanceApp" 
          component={TelaPerformance} 
          options={{ title: 'Performance App', headerStyle: { backgroundColor: '#1a237e' }, headerTintColor: '#fff' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- ESTILIZAÇÃO ---

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  header: { padding: 30, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#ddd' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1a237e' },
  counterText: { fontSize: 32, fontWeight: 'bold', color: '#c62828', marginTop: 10 },
  content: { padding: 20 },
  card: { padding: 20, borderRadius: 12, marginVertical: 10, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  cardLento: { backgroundColor: '#ffebee', borderLeftWidth: 5, borderLeftColor: '#ef5350' },
  cardRapido: { backgroundColor: '#e8f5e9', borderLeftWidth: 5, borderLeftColor: '#66bb6a' },
  cardTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  button: { backgroundColor: '#1a237e', padding: 15, borderRadius: 8, marginTop: 20, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  footerText: { marginTop: 25, textAlign: 'center', color: '#666', fontSize: 14 }
});