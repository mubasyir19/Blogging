<script setup lang="ts">
import { useBlogs } from '~/composables/useBlogs';

const { getBlogs } = useBlogs();
const { data, pending, error } = await getBlogs();

const PAGE_SIZE = 12;
const visibleCount = ref(PAGE_SIZE);

const visibleBlogs = computed(() => {
  return data.value?.slice(0, visibleCount.value) ?? [];
});

const loadMore = () => {
  visibleCount.value += PAGE_SIZE;
};
</script>

<template>
  <div class="">
    <section class="h-screen bg-[url('/images/hero.png')] bg-center bg-cover">
      <div class="bg-black/30 w-full h-full flex items-center justify-center">
        <div class="text-center">
          <h1 class="uppercase text-white text-5xl font-semibold">Inspiration Travel By Real People</h1>
          <p class="mt-2 text-white text-3xl">Book Smart, Travel Simple</p>
          <NuxtLink to="#">
            <button class="mt-7 bg-white py-3.5 px-6 text-black text-center font-bold">Start planing your trip</button>
          </NuxtLink>
        </div>
      </div>
    </section>
    <section class="py-24 px-6">
      <div class="container mx-auto">
        <p v-if="pending" class="text-center text-black">Loading ...</p>
        <p v-if="error" class="text-center text-black">Gagal mengambil data</p>

        <div v-if="data?.length" class="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-12">
          <PostCard
            v-for="blog in visibleBlogs"
            :key="blog.id"
            :title="blog.title"
            :thumbnail="blog.thumbnail"
            :views="blog.meta.views"
            :published-at="blog.publishedAt"
            :content="blog.content"
            :author="blog.author"
          />
        </div>
        <div class="mt-16 flex justify-center">
          <button
            v-if="visibleCount < (data?.length ?? 0)"
            @click="loadMore"
            class="rounded border-2 border-[#121416]/30 px-4 py-2 text-[#121416]/30 font-medium"
          >
            Load More
          </button>
        </div>
      </div>
    </section>
    <section class="pb-16">
      <div class="container mx-auto">
        <div class="bg-[url('/images/cta.png')] bg-cover bg-center py-24 px-6 flex items-center justify-center">
          <div class="w-full lg:w-3/5 mx-auto">
            <p class="bg-white/30 text-center w-fit mx-auto backdrop-blur-sm text-white px-4 py-1 rounded-lg">Travel</p>
            <h2 class="text-white font-semibold text-4xl text-center mt-2.5">
              Richird Norton photorealistic rendering as real photos
            </h2>
            <p class="mt-5 text-center text-white text-base">
              Progressively incentivize cooperative systems through technically sound functionalities. The credibly
              productivate seamless data.
            </p>
            <div class="mt-5 w-fit mx-auto">
              <button class="bg-white px-6 py-2 text-black rounded-sm">Start planning your trip</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
