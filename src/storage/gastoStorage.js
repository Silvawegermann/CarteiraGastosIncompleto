import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@carteira_gastos:itens';

export const gastoStorage = {
  async getItem() {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      console.error("Erro ao buscar gastos no AsyncStorage", e);
      return [];
    }
  },

  async setItem(gastos) {
    try {
      const jsonValue = JSON.stringify(gastos);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
      console.error("Erro ao salvar gastos no AsyncStorage", e);
    }
  }
};