import React, { useState } from 'react';
// CORREÇÃO: Adicionado 'Platform' na lista de imports abaixo
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Platform } from 'react-native';

export default function TelaDebug() {
  const [objetoInexistente, setObjetoInexistente] = useState(null);

  // PASSO 2: Função que força o erro
  const dispararErro = () => {
    // Isso vai quebrar de propósito para você ver a Red Box (Tela Vermelha)
    // O erro será: "TypeError: Cannot read property 'nome' of null"
    console.log(objetoInexistente.nome); 
  };

  // PASSO 5: Função que funciona
  const dispararLogSeguro = () => {
    const usuario = { id: 1, nome: "João", email: "joao@email.com" };
    
    console.log("--- LOG SEGURO ---");
    // Usando JSON.stringify para ver o conteúdo real do objeto no terminal
    console.log(JSON.stringify(usuario, null, 2));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Debug Tools</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.terminalSimulado}>
          <Text style={[styles.logText, { color: '#4caf50' }]}>[INFO] App iniciado</Text>
          <Text style={[styles.logText, { color: '#ffeb3b' }]}>[WARN] Componente sem key prop</Text>
          <Text style={[styles.logText, { color: '#f44336' }]}>[ERROR] Clique no botão vermelho</Text>
        </View>

        <TouchableOpacity 
          style={[styles.button, styles.btnRed]} 
          onPress={dispararErro}
        >
          <Text style={styles.buttonText}>Forçar Erro (Break App)</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.btnGreen]} 
          onPress={dispararLogSeguro}
        >
          <Text style={styles.buttonText}>Log Seguro (Check Console)</Text>
        </TouchableOpacity>

        <Text style={styles.instruction}>
          Após o erro, veja a linha indicada na tela vermelha.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  header: { height: 60, backgroundColor: '#003366', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  content: { flex: 1, padding: 20, justifyContent: 'center' },
  terminalSimulado: { backgroundColor: '#1a1a1a', padding: 20, borderRadius: 15, marginBottom: 30, minHeight: 150 },
  // O uso do Platform.OS aqui agora funciona porque ele foi importado no topo
  logText: { 
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', 
    fontSize: 14, 
    marginBottom: 5 
  },
  button: { padding: 18, borderRadius: 10, marginVertical: 10, alignItems: 'center', elevation: 3 },
  btnRed: { backgroundColor: '#d32f2f' },
  btnGreen: { backgroundColor: '#2e7d32' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  instruction: { marginTop: 20, textAlign: 'center', color: '#666', fontStyle: 'italic' }
});