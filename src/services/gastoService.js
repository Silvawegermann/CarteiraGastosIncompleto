const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export const gastoService = {
  async enviarGasto(gasto) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          descricao: gasto.descricao,
          valor: Number(gasto.valor),
          categoria: gasto.categoria
        }),
      });

      if (!response.ok) {
        throw new Error('Erro na resposta do servidor');
      }

      const data = await response.json();
      console.log('Sucesso na API (JSONPlaceholder):', data);
      return data;
    } catch (error) {
      console.error('Erro ao enviar para a API:', error);
      throw error;
    }
  }
};