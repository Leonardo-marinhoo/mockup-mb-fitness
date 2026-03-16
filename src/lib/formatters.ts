export function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  })
}

export function formatShortDate(date: string) {
  return new Date(date).toLocaleDateString('pt-BR')
}
