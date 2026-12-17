<script setup lang="ts">
import { useHead } from '@unhead/vue';

useHead({ title: 'About - Web Tools' });
</script>

<template>
  <c-markdown :markdown="$t('about.content')" mx-auto mt-50px max-w-600px />
</template>
