<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

type MenuItem = {
  name: string;
  link: string;
  label: string;
};

const menus: MenuItem[] = [
  { name: 'destinations', link: '/destinations', label: 'Destinations' },
  { name: 'foods', link: '/foods', label: 'Foods' },
  { name: 'well-being', link: '/well-being', label: 'Well Being' },
  { name: 'sport', link: '/sport', label: 'Sport' },
  { name: 'family', link: '/family', label: 'Family' },
  { name: 'lifestyle', link: '/lifestyle', label: 'Lifestyle' },
];

const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <nav
    class="fixed w-full flex items-center justify-between gap-4 py-4 px-10"
    :class="isScrolled ? 'bg-black/30' : 'bg-transparent'"
  >
    <div class="">
      <h1 class="text-xl text-white font-semibold">Inspiration by Trazler</h1>
    </div>
    <ul class="flex items-center gap-7">
      <li v-for="menu in menus" :key="menu.name" class="uppercase text-white">
        <NuxtLink :to="menu.link">{{ menu.label }}</NuxtLink>
      </li>
    </ul>
    <div class="">
      <button class="bg-black text-white px-4 py-2 font-bold text-base">Get Your 120$ Christmas Gift</button>
    </div>
  </nav>
</template>
