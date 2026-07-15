<template>
  <div>
    <h2 class="text-xl font-bold mb-4">Tambah Pengguna Baru</h2>

    <input v-model="name" placeholder="Nama" class="input" />
    <input v-model="job" placeholder="Pekerjaan" class="input mt-2" />
    <button @click="createUser" class="btn mt-4">Tambah</button>

    <div v-if="errorMsg" class="mt-4 text-red-600">{{ errorMsg }}</div>

    <div v-if="response" class="mt-4 text-green-600">
      Pengguna dibuat dengan ID: {{ response.id }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import api from '../api'

const name = ref('')
const job = ref('')
const response = ref(null)
const errorMsg = ref(null)

const createUser = async () => {
  errorMsg.value = null
  try {
    const res = await api.post('/users', {
      name: name.value,
      job: job.value
    })
    response.value = res.data
  } catch (err) {
    console.error('Gagal menambah user:', err)
    errorMsg.value = 'Gagal menambahkan pengguna.'
  }
}
</script>

<style scoped>
.input {
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 4px 8px;
  width: 100%;
}
.btn {
  background-color: #2563eb;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
}
</style>
