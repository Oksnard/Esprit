<template>
  <div class="min-h-screen bg-slate-50">
    <div class="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-4 py-12 lg:flex-row lg:items-center lg:justify-between">
      <section class="hidden max-w-xl flex-1 rounded-3xl bg-gradient-to-br from-brand-500 to-indigo-600 p-10 text-white shadow-2xl lg:flex lg:flex-col">
        <slot name="hero">
          <p class="text-sm uppercase tracking-widest text-white/80">Esprit Platform</p>
          <h2 class="mt-4 text-3xl font-semibold leading-tight">Управляйте обращениями клиентов уверенно.</h2>
          <p class="mt-3 text-white/80">
            Единый центр авторизации помогает защищать доступ и ускоряет работу команды поддержки.
          </p>
        </slot>
      </section>
      <section class="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <header class="mb-6 text-center">
          <p class="text-sm text-slate-500">{{ subtitle }}</p>
          <h1 class="text-2xl font-semibold text-slate-900">{{ title }}</h1>
        </header>
        <slot />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string;
  subtitle?: string;
}

withDefaults(defineProps<Props>(), {
  subtitle: 'Esprit Platform'
});
</script>
