/* ===========================================================
   useLocalStorage: um ref que se salva sozinho no localStorage.

   É um composable: uma função que usa os recursos do Vue (aqui,
   ref e watch) e devolve algo reativo. Quem chama recebe um ref
   comum; a diferença é que ele já começa com o valor salvo, e
   toda mudança nele é salva.

   useLocalStorage<Tipo>('chave', valorInicial) → um Ref<Tipo>
   =========================================================== */
import { ref, watch } from 'vue';
import type { Ref } from 'vue';

// O valor salvo na chave, ou uma CÓPIA do valor inicial se ainda não houver.
// A cópia importa: sem ela, a lista de exemplo é a mesma de todo mundo, e
// mudar uma store (ou um teste) muda o valor inicial das próximas.
function lerDoLocalStorage<T>(chave: string, valorInicial: T): T {
    const salvo = localStorage.getItem(chave);
    if (salvo === null) {
        return JSON.parse(JSON.stringify(valorInicial)) as T;
    }
    return JSON.parse(salvo) as T;
}

export function useLocalStorage<T>(chave: string, valorInicial: T): Ref<T> {
    // O "as Ref<T>": o ref desembrulha tipos aninhados, e o TypeScript
    // não consegue provar que o resultado ainda é um Ref<T>.
    const valor = ref(lerDoLocalStorage(chave, valorInicial)) as Ref<T>;

    // Toda mudança é salva (o deep: true vale também para listas e objetos).
    watch(valor, (novoValor) => {
        localStorage.setItem(chave, JSON.stringify(novoValor));
    }, { deep: true });

    return valor;
}
