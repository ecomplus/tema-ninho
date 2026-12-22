<!--
  Ficha infantil: em que fase serve, até quando, e a lista de presentes.

  A linha do tempo mostra as fases vizinhas de propósito: quem compra para 3
  meses quer saber se ainda usa aos 6.
-->
<template>
  <div class="grid gap-4">
    <div v-if="fase" class="rounded-3xl bg-primary/10 p-5">
      <p class="text-sm font-bold text-base-900">Serve nesta fase</p>
      <ol class="mt-3 grid grid-cols-4 gap-1.5 text-center text-xs">
        <li v-for="{ chave, rotulo } in fases" :key="chave">
          <span
            class="mb-1.5 block h-2 rounded-full"
            :class="chave === fase ? 'bg-primary' : 'bg-white'"
          ></span>
          <a
            :href="urlFiltro('/s', { fase: chave })"
            class="no-underline hover:underline"
            :class="chave === fase ? 'font-bold text-base-900' : 'text-base-600'"
          >{{ rotulo }}</a>
        </li>
      </ol>
    </div>
    <dl v-if="linhas.length" class="grid grid-cols-2 gap-3 text-sm">
      <div v-for="{ rotulo, texto } in linhas" :key="rotulo">
        <dt class="text-base-600">{{ rotulo }}</dt>
        <dd class="font-bold text-base-900">{{ texto }}</dd>
      </div>
    </dl>
    <a
      href="/p/lista-de-presentes"
      class="flex items-center gap-3 rounded-3xl border-2 border-dashed
      border-secondary px-4 py-3 text-sm text-base-800 no-underline transition
      hover:bg-secondary/10"
    >
      <i class="shrink-0 text-2xl text-secondary-700 i-solar-gift-linear"></i>
      <span>
        <strong class="block text-base-900">Vai montar a lista do chá?</strong>
        Veja como incluir este item
      </span>
    </a>
  </div>
</template>

<script setup lang="ts">
import type { Products } from '@cloudcommerce/api/types';
import { textoSpec, urlFiltro } from '~/lib/specs';
import { fases } from '~/lib/fases';

export type Props = { product: Products }
const props = defineProps<Props>();
const specs = computed(() => props.product.specifications);
const fase = computed(() => textoSpec(specs.value, 'fase'));
const linhas = computed(() => [
  { rotulo: 'Material', texto: textoSpec(specs.value, 'material') },
  { rotulo: 'Medida', texto: textoSpec(specs.value, 'medida') },
].filter(({ texto }) => texto));
</script>
