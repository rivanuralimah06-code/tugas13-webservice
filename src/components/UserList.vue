<template>
  <div>
    <h2 class="text-xl font-bold mb-4">Daftar Pengguna</h2>

    <!-- Ditampilkan selama data masih diambil dari API -->
    <div v-if="loading">Memuat data...</div>

    <!-- Ditampilkan jika request gagal -->
    <div v-else-if="error" class="text-red-600">{{ error }}</div>

    <!-- Ditampilkan setelah data berhasil diambil -->
    <ul v-else class="space-y-2">
      <li
        v-for="user in users"
        :key="user.id"
        class="flex items-center gap-4 p-2 border rounded"
      >
        <!-- router-link membawa kita ke UserDetail.vue dengan membawa param id -->
        <router-link
          :to="{ name: 'UserDetail', params: { id: user.id } }"
          class="flex items-center gap-4"
        >
          <img :src="user.avatar" class="w-12 h-12 rounded-full" />
          <div>
            <p class="font-semibold">{{ user.first_name }} {{ user.last_name }}</p>
            <p class="text-sm text-gray-500">{{ user.email }}</p>
          </div>
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'

// Menyimpan daftar user hasil fetch dari API
const users = ref([])
// Menandakan apakah data masih dalam proses pengambilan
const loading = ref(true)
// Menyimpan pesan error jika request gagal
const error = ref(null)

onMounted(async () => {
  try {
    const res = await api.get('/users')
    users.value = res.data.data
  } catch (err) {
    console.error('Gagal mengambil data:', err)
    error.value = 'Gagal memuat data pengguna.'
  } finally {
    loading.value = false
  }
})
</script>
