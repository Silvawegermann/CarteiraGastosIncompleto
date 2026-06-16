import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { gastoStorage } from '../src/storage/gastoStorage';
import GastoItem from '../src/components/GastoItem';
import { formatarMoeda } from '../src/utils/formatador';

export default function TelaInicial() {
  const router = useRouter();
  const [gastos, setGastos] = useState([]);

  // Recarrega os dados toda vez que o usuário volta para esta tela
  useFocusEffect(
    useCallback(() => {
      carregarGastos();
    }, [])
  );

  const carregarGastos = async () => {
    const dados = await gastoStorage.getItem();
    setGastos(dados);
  };

  const handleExcluirGasto = async (id) => {
    const listaAtualizada = gastos.filter(gasto => gasto.id !== id);
    setGastos(listaAtualizada);
    await gastoStorage.setItem(listaAtualizada);
  };

  // Cálculo do Totalizador
  const totalRegistros = gastos.length;
  const totalGasto = gastos.reduce((soma, item) => soma + item.valor, 0);

  return (
    <View style={styles.container}>
      {/* Bloco Totalizador */}
      <View style={styles.resumoContainer}>
        <Text style={styles.resumoTexto}>Total de registros: {totalRegistros}</Text>
        <Text style={styles.resumoTitulo}>Total gasto:</Text>
        <Text style={styles.resumoValor}>{formatarMoeda(totalGasto)}</Text>
      </View>

      <Text style={styles.subtitulo}>Gastos recentes</Text>

      {/* Listagem obrigatória por FlatList */}
      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GastoItem item={item} onExcluir={handleExcluirGasto} />
        )}
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>Nenhum gasto cadastrado.</Text>
        }
      />

      {/* Botão de Navegação com Pressable */}
      <Pressable 
        style={styles.botaoAdicionar} 
        onPress={() => router.push('/cadastrar')}
      >
        <Text style={styles.textoBotaoAdicionar}>+ Novo Gasto</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6d97c0',
    padding: 16,
  },
  resumoContainer: {
    backgroundColor: '#efefef',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  resumoTexto: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  resumoTitulo: {
    fontSize: 16,
    color: '#0a0a0a',
  },
  resumoValor: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#166537',
    marginTop: 4,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#040404',
    marginBottom: 12,
  },
  listaContainer: {
    paddingBottom: 80,
  },
  listaVazia: {
    textAlign: 'center',
    color: '#e0dfdf',
    marginTop: 40,
    fontSize: 16,
  },
  botaoAdicionar: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#6d97c0',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 4,
  },
  textoBotaoAdicionar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});