<!--
    O formulário de nova entrega. Os campos moram aqui; quando a
    entrega está pronta, o formulário avisa o App com o evento
    adicionar, levando a entrega junto. O tipo é escolhido com o
    SeletorTipo, um componente com v-model.
-->
<script setup lang="ts">
import { ref } from 'vue';
import SeletorTipo from './SeletorTipo.vue';
import type { Entrega, TipoEntrega } from '../tipos.ts';

const emit = defineEmits<{
    adicionar: [entrega: Entrega];
}>();

const materia = ref('');
// O tipo já começa escolhido: o seletor não tem uma opção vazia.
const tipo = ref<TipoEntrega>('prova');
const data = ref('');

function enviarEntrega(evento: Event) {
    const entrega: Entrega = {
        id: Date.now(),
        materia: materia.value.trim(),
        tipo: tipo.value,
        data: data.value,
        feita: false
    };

    // O required já barra o campo vazio. Só espaços, não.
    if (entrega.materia === '') {
        return;
    }

    emit('adicionar', entrega);
    // O evento não sabe que veio de um formulário: o "as" avisa.
    limparFormulario(evento.target as HTMLFormElement);
}

function limparFormulario(formulario: HTMLFormElement) {
    materia.value = '';
    tipo.value = 'prova';
    data.value = '';
    formulario.reset();
}
</script>

<template>
    <form class="formulario" @submit.prevent="enviarEntrega">
        <fieldset>
            <legend>Nova entrega</legend>

            <p>
                <label for="materia">Matéria</label>
                <input type="text" id="materia" class="campo-materia" v-model="materia" placeholder="Ex.: Matemática" required>
            </p>

            <div class="mb-3.5">
                <span class="mb-1 block text-sm font-bold">Tipo</span>
                <SeletorTipo v-model="tipo" />
            </div>

            <p>
                <label for="data">Data</label>
                <input type="date" id="data" class="campo-data" v-model="data" required>
            </p>

            <button type="submit" class="botao-adicionar">Adicionar</button>
        </fieldset>
    </form>
</template>
