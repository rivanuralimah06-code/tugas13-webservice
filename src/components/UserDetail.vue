<template>
  <div>
    <router-link to="/">&larr; Kembali ke daftar</router-link>

    <div v-if="loading">Memuat data...</div>
    <div v-else-if="error" class="text-red-600">{{ error }}</div>

    <div v-else-if="user">
      <img :src="user.avatar" class="w-24 h-24 rounded-full mb-4" />
      <h2 class="text-xl font-bold">
        {{ user.first_name }} {{ user.last_name }}
      </h2>
      <p class="text-gray-600">{{ user.email }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'

// useRoute() memberi akses ke informasi URL saat ini, termasuk params
const route = useRoute()

const user = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    // route.params.id diambil dari URL, misalnya /user/2 -> id = "2"
    const userId = route.params.id
    const res = await api.get(`/users/${userId}`)
    user.value = res.data.data
  } catch (err) {
    console.error('Gagal mengambil detail user:', err)
    error.value = 'Gagal memuat detail pengguna.'
  } finally {
    loading.value = false
  }
})
</script>
