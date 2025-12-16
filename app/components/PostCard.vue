<script setup lang="ts">
import { Share2 } from 'lucide-vue-next';

const props = defineProps({
  thumbnail: String,
  title: String,
  author: String,
  views: Number,
  content: String,
  publishedAt: String,
});
</script>

<template>
  <div class="">
    <!-- <div class="bg-gray-300 h-72"></div> -->
    <img :src="thumbnail" alt="image" class="h-72" />
    <div class="mt-9">
      <h1 class="text-black text-2xl font-semibold">{{ title }}</h1>
      <div class="mt-5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="size-10 bg-gray-500 rounded-full"></div>
            <p class="text-black font-semibold">{{ author }}</p>
          </div>
          <div class="flex items-center gap-3">
            <p>{{ formatPublishDate(publishedAt as string) }}</p>
            <p class="flex items-center gap-1"><Share2 class="size-5 text-black" /> {{ views }}</p>
          </div>
        </div>
        <p class="my-6 line-clamp-3 text-[#6C757D]">{{ content }}</p>
        <NuxtLink to="#">
          <p class="text-black underline underline-offset-8 font-bold">View Post</p>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
