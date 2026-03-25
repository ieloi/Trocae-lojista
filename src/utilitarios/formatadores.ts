export const formatarMoeda = (valor: number): string => {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

export const formatarData = (data: Date): string => {
  return data.toLocaleDateString('pt-BR');
};
