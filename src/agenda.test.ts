import { describe, it, expect } from 'vitest';
import {
    formatarData,
    nomearTipo,
    ordenarPorData,
    filtrarPendentes,
    passaNoFiltro,
    encontrarProxima,
    montarTextoDaProxima
} from './agenda.ts';
import type { Entrega } from './tipos.ts';

// Três entregas para usar em vários testes.
const MATEMATICA: Entrega = { id: 1, materia: 'Matemática', tipo: 'prova', data: '2026-11-18', feita: false };
const HISTORIA: Entrega = { id: 2, materia: 'História', tipo: 'trabalho', data: '2026-11-25', feita: false };
const PORTUGUES: Entrega = { id: 3, materia: 'Português', tipo: 'trabalho', data: '2026-11-10', feita: true };

describe('formatarData', () => {
    it('troca ano-mês-dia por dia/mês', () => {
        expect(formatarData('2026-11-18')).toBe('18/11');
    });

    it('mantém o zero à esquerda', () => {
        expect(formatarData('2026-03-05')).toBe('05/03');
    });
});

describe('nomearTipo', () => {
    it('dá o nome de cada tipo', () => {
        expect(nomearTipo('prova')).toBe('Prova');
        expect(nomearTipo('trabalho')).toBe('Trabalho');
        expect(nomearTipo('apresentacao')).toBe('Apresentação');
    });
});

describe('ordenarPorData', () => {
    it('põe a data mais próxima primeiro', () => {
        expect(ordenarPorData([HISTORIA, PORTUGUES, MATEMATICA])).toEqual([PORTUGUES, MATEMATICA, HISTORIA]);
    });

    it('não muda a lista que recebeu', () => {
        const lista = [HISTORIA, MATEMATICA];
        ordenarPorData(lista);
        expect(lista).toEqual([HISTORIA, MATEMATICA]);
    });
});

describe('filtrarPendentes', () => {
    it('deixa só as que não foram feitas', () => {
        expect(filtrarPendentes([MATEMATICA, HISTORIA, PORTUGUES])).toEqual([MATEMATICA, HISTORIA]);
    });

    it('devolve uma lista vazia se tudo foi feito', () => {
        expect(filtrarPendentes([PORTUGUES])).toEqual([]);
    });
});

describe('passaNoFiltro', () => {
    it('com "todos", tudo passa', () => {
        expect(passaNoFiltro(MATEMATICA, 'todos')).toBe(true);
        expect(passaNoFiltro(HISTORIA, 'todos')).toBe(true);
    });

    it('com um tipo, só passa quem é daquele tipo', () => {
        expect(passaNoFiltro(MATEMATICA, 'prova')).toBe(true);
        expect(passaNoFiltro(MATEMATICA, 'trabalho')).toBe(false);
    });
});

describe('encontrarProxima', () => {
    it('acha a pendente mais próxima (ignora a que já foi feita)', () => {
        // O Português é o mais cedo, mas já foi feito.
        expect(encontrarProxima([HISTORIA, PORTUGUES, MATEMATICA])).toEqual(MATEMATICA);
    });

    it('não acha nada quando não há pendente', () => {
        expect(encontrarProxima([PORTUGUES])).toBeUndefined();
    });
});

describe('montarTextoDaProxima', () => {
    it('junta a matéria e a data', () => {
        expect(montarTextoDaProxima([HISTORIA, MATEMATICA])).toBe('Matemática — 18/11');
    });

    it('avisa quando não há nada pendente', () => {
        expect(montarTextoDaProxima([PORTUGUES])).toBe('Nada pendente');
    });
});
