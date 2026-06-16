import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { formatarMoeda } from '../utils/formatador';

export default function GastoItem({ item, onExcluir }) {
  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.descricao}>{item.descricao}</Text>
        <Text style={styles.categoria}>{item.categoria}</Text>
      </View>
      <View style={styles.rightContainer}>
        <Text style={styles.valor}>{formatarMoeda(item.valor)}</Text>
        <Pressable 
          style={styles.botaoExcluir} 
          onPress={() => onExcluir(item.id)}
        >
          <Text style={styles.textoExcluir}>🗑️</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#efefef',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
  },
  infoContainer: {
    flex: 1,
  },
  descricao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  categoria: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9a1a0c',
    marginRight: 15,
  },
  botaoExcluir: {
    padding: 8,
  },
  textoExcluir: {
    fontSize: 18,
  }
});