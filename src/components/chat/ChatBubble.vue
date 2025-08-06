<script setup lang="ts">
interface Props {
    itsMine: boolean;
    message: string;
    image?: string;
}

defineProps<Props>();

</script>


<template>
      <div v-if="itsMine" class="flex justify-end">
          <div class="bg-blue-200 text-black p-2 rounded-lg max-w-xs">
            {{message}}
          </div>
        </div>

        <div v-else class="flex">
          <div class="bg-gray-300 text-black p-2 rounded-lg max-w-xs">
            <span class="capitalize">{{message}}</span>
            <img class="w-52 h-52 object-cover rounded-md" v-if="image" :src="image" alt="YesNoImage">
          </div>
        </div>
</template>