import React from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import GastoForm from '../src/components/GastoForm';
import { gastoStorage } from '../src/storage/gastoStorage';
import { gastoService } from '../src/services/gastoService';

export default function TelaCadastro() {
  const router = useRouter();

  const handleSalvarNovoGasto = async (novoGasto) => {
    try {
      // 1. Obter itens atuais do AsyncStorage
      const listaExistente = await gastoStorage.getItem();

      // Monta o objeto completo incluindo um ID único
      const gastoCompleto = {
        ...novoGasto,
        id: Math.random().toString(36).substring(2, 9),
      };

      // 2. Atualizar a base de dados local
      const novaLista = [...listaExistente, gastoCompleto];
      await gastoStorage.setItem(novaLista);

      // 3. Sincronizar de forma assíncrona com o servidor externo via API
      await gastoService.enviarGasto(gastoCompleto);

      Alert.alert('Sucesso', 'Gasto cadastrado e sincronizado com sucesso!');
      
      // 4. Voltar para a Home
      router.back();
    } catch (error) {
      // Caso a API falhe, os dados ainda foram salvos localmente
      Alert.alert(
        'Aviso', 
        'Gasto salvo localmente, mas ocorreu um problema na sincronização externa.'
      );
      router.back();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <GastoForm onSalvar={handleSalvarNovoGasto} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#6d97c0',
    padding: 20,
  },
});