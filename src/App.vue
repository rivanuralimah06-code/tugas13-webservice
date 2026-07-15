<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/">Daftar User</router-link>
      <router-link to="/create">Tambah User</router-link>
    </nav>

    <!-- router-view menampilkan komponen sesuai route aktif -->
    <router-view />
  </div>
</template>

<script setup>
// Tidak perlu logic tambahan di sini, App.vue hanya jadi "kerangka" halaman
</script>

<style scoped>
.navbar {
  display: flex;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #ddd;
  margin-bottom: 16px;
}
.navbar a {
  text-decoration: none;
  font-weight: 600;
  color: #2563eb;
}
</style>
