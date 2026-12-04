<!--
    O seletor de tipo: três botões no lugar de um <select>.

    O defineModel liga o seletor ao v-model de quem o usa:
    <SeletorTipo v-model="tipo" />. Clicar num botão muda o tipo lá
    no formulário, como num <select> com v-model.
-->
<script setup lang="ts">
import type { TipoEntrega } from '../tipos.ts';

const tipo = defineModel<TipoEntrega>();

const TIPOS: { valor: TipoEntrega; nome: string }[] = [
    { valor: 'prova', nome: 'Prova' },
    { valor: 'trabalho', nome: 'Trabalho' },
    { valor: 'apresentacao', nome: 'Apresentação' }
];

function escolherTipo(valor: TipoEntrega) {
    tipo.value = valor;
}

// O botão escolhido fica escuro; os outros, brancos.
function escolherCorDoBotao(estaEscolhido: boolean): string {
    if (estaEscolhido) {
        return 'border-slate-800 bg-slate-800 text-white';
    }
    return 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100';
}
</script>

<template>
    <div class="seletor flex gap-2">
        <button
            v-for="item in TIPOS"
            :key="item.valor"
            type="button"
            class="flex-1 cursor-pointer rounded-lg border px-3 py-2 text-sm font-bold"
            :class="escolherCorDoBotao(item.valor === tipo)"
            @click="escolherTipo(item.valor)"
        >
            {{ item.nome }}
        </button>
    </div>
</template>

<style>
/* Os botões com a mesma letra do resto da página */
.seletor button {
    font-family: inherit;
}
</style>
