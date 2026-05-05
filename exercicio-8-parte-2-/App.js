import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  Animated, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';

export default function TelaAnimacao() {
  // Criamos uma referência para o valor animado (começa em 0)
  const animacao = useRef(new Animated.Value(0)).current;

  const iniciarAnimacao = () => {
    // Resetamos o valor para 0 antes de começar
    animacao.setValue(0);

    Animated.timing(animacao, {
      toValue: 1,       // Vai até 1 (100% da animação)
      duration: 800,    // 800 milissegundos
      useNativeDriver: true, // Crucial para performance
    }).start();
  };

  const resetarAnimacao = () => {
    animacao.setValue(0);
  };

  // PASSO 2 e 3: Mapeamento dos valores
  const fadeMix = animacao.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1], // Opacidade: de invisível para visível
  });

  const translateYMix = animacao.interpolate({
    inputRange: [0, 1],
    outputRange: [50, 0], // Posição: começa 50px abaixo e sobe para 0
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Animações</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.circleContainer}>
          {/* PASSO 3: Aplicando transform e opacity na Animated.View */}
          <Animated.View 
            style={[
              styles.starContainer, 
              { 
                opacity: fadeMix,
                transform: [{ translateY: translateYMix }] 
              }
            ]}
          >
            <Text style={styles.star}>⭐</Text>
          </Animated.View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.btnGreen]} onPress={iniciarAnimacao}>
            <Text style={styles.buttonText}>Animar Entrada</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.btnRed]} onPress={resetarAnimacao}>
            <Text style={styles.buttonText}>Resetar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#12192c' },
  header: { height: 60, backgroundColor: '#1e5bb6', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  circleContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 8,
    borderColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    backgroundColor: '#1a243d',
    elevation: 15,
    shadowColor: '#3498db',
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  starContainer: { justifyContent: 'center', alignItems: 'center' },
  star: { fontSize: 80 },
  buttonRow: { flexDirection: 'row', gap: 10 },
  button: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, minWidth: 140, alignItems: 'center' },
  btnGreen: { backgroundColor: '#4caf50' },
  btnRed: { backgroundColor: '#f44336' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});