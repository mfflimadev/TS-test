/* ===========================================================
   Os tipos da agenda: o formato de cada coisa.
   =========================================================== */

// O tipo de uma entrega só pode ser um destes três textos.
export type TipoEntrega = 'prova' | 'trabalho' | 'apresentacao';

// Uma entrega: { id: 1, materia: 'Matemática', tipo: 'prova', data: '2026-11-18', feita: false }
export interface Entrega {
    id: number;
    materia: string;
    tipo: TipoEntrega;
    data: string;
    feita: boolean;
}

// O resumo de um tipo, como aparece num cartão da Por tipo.
export interface ResumoDoTipo {
    tipo: TipoEntrega;
    titulo: string;
    total: number;
    feitas: number;
    pendentes: Entrega[];
}
