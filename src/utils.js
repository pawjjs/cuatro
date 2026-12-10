// klucze (po lewej) to nazwy kolorów z nazw plików
// po prawej nazwy do wyświetlania
export const colorLabels = {
    fioletowy: 'purple',
    mietowy: 'mint',
    brzoskwiniowy: 'peach',
    zolty: 'yellow',
    turkusowy: 'turquoise',
    specjalna: 'wild',
}

// tekst karty do przycisku Play card i historii ruchów
export function cardSymbol(card) {
    if (card.value === 'skip') return 'block'
    if (card.value === 'draw2') return '+2'
    if (card.value === 'wild4') return 'wild +4'
    return card.value // zwraca to samo: reverse, wild, 0-9
}

// odmiana: 1 card, 0/2+ cards
export function cardsText(n) {
    if (n === 1) {
    return '1 card'
    }
    return n + ' cards'
}
