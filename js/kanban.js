// Regras do kanban. As funções devolvem um quadro novo, sem alterar o recebido.
export const COLUMNS = { ideas: 'A fazer', doing: 'Em progresso', done: 'Concluído' };
const COLUMN_IDS = Object.keys(COLUMNS);

export const findColumn = (board, cardId) => COLUMN_IDS.find(id => board[id].some(c => c.id === cardId)) || null;

export const removeCard = (board, cardId) =>
    Object.fromEntries(COLUMN_IDS.map(id => [id, board[id].filter(c => c.id !== cardId)]));

// Editar mantém a posição; mudar de coluna ou criar põe o cartão no topo
export function placeCard(board, card, column) {
    if (findColumn(board, card.id) === column) return { ...board, [column]: board[column].map(c => (c.id === card.id ? card : c)) };
    const rest = removeCard(board, card.id);
    return { ...rest, [column]: [card, ...rest[column]] };
}

export function moveCard(board, cardId, column) {
    const card = COLUMN_IDS.flatMap(id => board[id]).find(c => c.id === cardId);
    return card && column in COLUMNS ? placeCard(board, card, column) : board;
}
