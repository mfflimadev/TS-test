/* ===========================================================
   As funções que só devolvem, vindas do script.js da agenda.
   Agora em TypeScript: cada parâmetro com o seu tipo, e o tipo
   do que a função devolve depois do ).
   =========================================================== */
import type { Entrega } from './tipos.ts';

// formatarData('2026-10-28') → '28/10'
export function formatarData(data: string): string {
    const partes = data.split('-');
    return partes[2] + '/' + partes[1];
}

// nomearTipo('apresentacao') → 'Apresentação'
export function nomearTipo(tipo: string): string {
    if (tipo === 'prova') {
        return 'Prova';
    }
    if (tipo === 'trabalho') {
        return 'Trabalho';
    }
    return 'Apresentação';
}

// Uma lista nova, da data mais próxima para a mais distante.
export function ordenarPorData(entregas: Entrega[]): Entrega[] {
    return entregas.toSorted((a, b) => a.data.localeCompare(b.data));
}

// Só as entregas que ainda não foram feitas.
export function filtrarPendentes(entregas: Entrega[]): Entrega[] {
    return entregas.filter(entrega => entrega.feita === false);
}

// A entrega aparece com este filtro?
// passaNoFiltro({ tipo: 'prova' }, 'todos') → true
// passaNoFiltro({ tipo: 'prova' }, 'trabalho') → false
export function passaNoFiltro(entrega: Entrega, tipo: string): boolean {
    return tipo === 'todos' || entrega.tipo === tipo;
}

// A pendente com a data mais próxima, ou undefined se não houver.
// Sem nada pendente, não há próxima: por isso o | undefined.
export function encontrarProxima(entregas: Entrega[]): Entrega | undefined {
    return ordenarPorData(filtrarPendentes(entregas))[0];
}

// montarTextoDaProxima(entregas) → 'Matemática — 28/10'
export function montarTextoDaProxima(entregas: Entrega[]): string {
    const proxima = encontrarProxima(entregas);
    if (proxima === undefined) {
        return 'Nada pendente';
    }
    return proxima.materia + ' — ' + formatarData(proxima.data);
}
