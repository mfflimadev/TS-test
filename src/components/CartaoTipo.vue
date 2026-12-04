<!--
    O cartão de um tipo: o título, as pendentes, a barra das feitas,
    a lista e, com o botão, as feitas (o abre e fecha vem do
    composable useAbreFecha). As classes do Tailwind moram aqui; quem usa escreve só
    <CartaoTipo :resumo="resumo" />.
-->
<script setup lang="ts">
import { computed } from 'vue';
import { formatarData } from '../agenda.ts';
import { useEntregasStore } from '../stores/entregas.ts';
import { useAbreFecha } from '../composables/useAbreFecha.ts';
import type { ResumoDoTipo, TipoEntrega } from '../tipos.ts';

const props = defineProps<{
    resumo: ResumoDoTipo;
}>();

const entregasStore = useEntregasStore();

// Cada cartão chama o useAbreFecha: cada um tem o seu "aberto".
const { aberto, alternar } = useAbreFecha(false);

const feitas = computed(() =>
    entregasStore.filtrarEntregasDoTipo(props.resumo.tipo).filter((entrega) => entrega.feita));

function montarTextoDoBotao(estaAberto: boolean, quantidade: number): string {
    if (estaAberto) {
        return 'Esconder feitas';
    }
    return `Ver feitas (${quantidade})`;
}

// calcularPorcentagemFeita({ feitas: 1, total: 2 }) → 50
function calcularPorcentagemFeita(resumo: ResumoDoTipo): number {
    if (resumo.total === 0) {
        return 0;
    }
    return resumo.feitas / resumo.total * 100;
}

// O nome da classe vai inteiro: o Tailwind só cria as classes
// que encontra escritas nos arquivos.
function escolherCorDoTipo(tipo: TipoEntrega): string {
    if (tipo === 'prova') {
        return 'bg-red-600';
    }
    if (tipo === 'trabalho') {
        return 'bg-blue-600';
    }
    return 'bg-purple-600';
}
</script>

<template>
    <section class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
        <div class="flex items-center justify-between">
            <h3 class="m-0 text-lg font-bold">{{ resumo.titulo }}</h3>
            <span class="rounded-full px-3 py-1 text-sm font-bold text-white" :class="escolherCorDoTipo(resumo.tipo)">Pendentes: {{ resumo.pendentes.length }}</span>
        </div>
        <p class="mt-2 mb-0 text-sm text-gray-500">{{ resumo.feitas }} de {{ resumo.total }} feitas</p>

        <!-- O trilho cinza e, dentro dele, a barra na cor do tipo -->
        <div class="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
            <div class="h-full rounded-full" :class="escolherCorDoTipo(resumo.tipo)" :style="{ width: calcularPorcentagemFeita(resumo) + '%' }"></div>
        </div>
        <ul class="mt-4 mb-0 list-none space-y-2 p-0">
            <li v-for="entrega in resumo.pendentes" :key="entrega.id" class="flex justify-between rounded-lg bg-gray-50 px-3 py-2">
                <span class="font-bold">{{ entrega.materia }}</span>
                <span class="text-gray-500">{{ formatarData(entrega.data) }}</span>
            </li>
        </ul>
        <p v-if="resumo.pendentes.length === 0" class="mt-4 mb-0 text-gray-500 italic">Nada pendente.</p>

        <!-- As feitas, que abrem e fecham -->
        <button type="button" class="mt-4 cursor-pointer border-0 bg-transparent p-0 text-sm font-bold text-blue-700 hover:underline" @click="alternar">
            {{ montarTextoDoBotao(aberto, feitas.length) }}
        </button>
        <ul v-if="aberto" class="mt-2 mb-0 list-none space-y-2 p-0">
            <li v-for="entrega in feitas" :key="entrega.id" class="flex justify-between rounded-lg px-3 py-2 text-gray-500 line-through">
                <span>{{ entrega.materia }}</span>
                <span>{{ formatarData(entrega.data) }}</span>
            </li>
            <li v-if="feitas.length === 0" class="px-3 py-2 text-sm text-gray-500">Nenhuma feita ainda.</li>
        </ul>
    </section>
</template>
