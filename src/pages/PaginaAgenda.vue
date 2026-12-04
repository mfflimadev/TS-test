<!--
    A página da agenda: tudo o que o App.vue mostrava, menos o
    cabeçalho, o rodapé e o formulário (que foi para a página
    Nova entrega). A próxima entrega do resumo leva para a página dela.
    Apagar pede confirmação, no ModalConfirmacao.
-->
<script setup>
import { ref, computed } from 'vue';
import { storeToRefs } from 'pinia';
import {
    ordenarPorData,
    montarTextoDaProxima,
    passaNoFiltro,
    formatarData,
    nomearTipo
} from '../agenda.ts';
import ResumoAgenda from '../components/ResumoAgenda.vue';
import ItemEntrega from '../components/ItemEntrega.vue';
import ModalConfirmacao from '../components/ModalConfirmacao.vue';
import { useEntregasStore } from '../stores/entregas.ts';
import { useLocalStorage } from '../composables/useLocalStorage.ts';

const entregasStore = useEntregasStore();

// O estado com storeToRefs, para continuar reativo.
const { entregas } = storeToRefs(entregasStore);

// As ações são funções: saem direto da store.
const { alternarFeita, apagarEntrega } = entregasStore;

// O filtro é lembrado ao recarregar a página.
const tipoEscolhido = useLocalStorage('filtro-agenda', 'todos');

// As pendentes e a próxima vêm prontas da store (getters).
const pendentes = computed(() => entregasStore.pendentes.length);
const proxima = computed(() => montarTextoDaProxima(entregas.value));
const destinoDaProxima = computed(() => montarDestinoDaEntrega(entregasStore.proxima));
const mostradas = computed(() => ordenarPorData(entregas.value.filter((entrega) => passaNoFiltro(entrega, tipoEscolhido.value))));

// O modal: se está aberto, e qual entrega vai ser apagada.
const modalAberto = ref(false);
const entregaEscolhida = ref(null);

// O Apagar de um item não apaga mais: guarda a entrega e abre o modal.
function pedirParaApagar(entrega) {
    entregaEscolhida.value = entrega;
    modalAberto.value = true;
}

function apagarEscolhida() {
    apagarEntrega(entregaEscolhida.value);
    modalAberto.value = false;
}

// Sem nada pendente, não tem para onde ir: a próxima fica sem link.
function montarDestinoDaEntrega(entrega) {
    if (entrega === undefined) {
        return '';
    }
    return `/entrega/${entrega.id}`;
}
</script>

<template>
    <main class="painel">

        <ResumoAgenda :pendentes="pendentes" :proxima="proxima" :destino="destinoDaProxima" />

        <section class="cartao entregas">
            <h2>Próximas entregas</h2>

            <p class="filtro">
                <label for="filtro">Mostrar</label>
                <select id="filtro" class="campo-filtro" v-model="tipoEscolhido">
                    <option value="todos">Tudo</option>
                    <option value="prova">Só provas</option>
                    <option value="trabalho">Só trabalhos</option>
                    <option value="apresentacao">Só apresentações</option>
                </select>
            </p>

            <ul class="lista">
                <ItemEntrega
                    v-for="entrega in mostradas"
                    :key="entrega.id"
                    :entrega="entrega"
                    @alternar="alternarFeita"
                    @apagar="pedirParaApagar"
                />
            </ul>
        </section>

        <ModalConfirmacao v-model="modalAberto" titulo="Apagar esta entrega?">
            <p class="m-0"><strong>{{ entregaEscolhida.materia }}</strong> ({{ nomearTipo(entregaEscolhida.tipo) }}, {{ formatarData(entregaEscolhida.data) }}) vai sumir da agenda.</p>

            <template #botoes>
                <button type="button" class="w-auto cursor-pointer rounded-lg border-0 bg-red-700 px-4 py-2 text-base font-bold text-white hover:bg-red-800" @click="apagarEscolhida">Apagar</button>
            </template>
        </ModalConfirmacao>

    </main>
</template>
