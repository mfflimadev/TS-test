import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useEntregasStore } from './entregas.ts';

describe('useEntregasStore', () => {
    // Cada teste começa do zero: sem nada salvo e com uma store nova.
    beforeEach(() => {
        localStorage.clear();
        setActivePinia(createPinia());
    });

    it('começa com 4 entregas, 3 pendentes, e a próxima é a Matemática', () => {
        const store = useEntregasStore();
        expect(store.entregas).toHaveLength(4);
        expect(store.pendentes).toHaveLength(3);
        expect(store.proxima?.materia).toBe('Matemática');
    });

    it('ao adicionar a Física para 12/11, a próxima passa a ser ela', () => {
        const store = useEntregasStore();
        store.adicionarEntrega({ id: 5, materia: 'Física', tipo: 'prova', data: '2026-11-12', feita: false });
        expect(store.entregas).toHaveLength(5);
        expect(store.proxima?.materia).toBe('Física');
    });

    it('ao marcar a primeira como feita, sobram 2 pendentes e a próxima é o Inglês', () => {
        const store = useEntregasStore();
        store.alternarFeita(store.entregas[0]!);
        expect(store.pendentes).toHaveLength(2);
        expect(store.proxima?.materia).toBe('Inglês');
    });

    it('ao apagar a primeira, sobram 3, começando pela História', () => {
        const store = useEntregasStore();
        store.apagarEntrega(store.entregas[0]!);
        expect(store.entregas).toHaveLength(3);
        expect(store.entregas[0]?.materia).toBe('História');
    });

    it('filtra os trabalhos: são 2', () => {
        const store = useEntregasStore();
        expect(store.filtrarEntregasDoTipo('trabalho')).toHaveLength(2);
    });
});
