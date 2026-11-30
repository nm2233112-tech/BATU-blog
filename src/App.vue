
<template>
  <div>
    <nav class="p-4 bg-gray-200">
      <router-link to="/login" class="mr-4">Login</router-link>
      <router-link to="/register" class="mr-4">Register</router-link>
      <router-link to="/home" class="mr-4">Home</router-link>
      <router-link to="/CreatePost">CreatePost</router-link>
    </nav>

    <!-- هنا بيظهر محتوى الصفحة حسب المسار -->
    <router-view />
  </div>
</template>

<style scoped></style>


