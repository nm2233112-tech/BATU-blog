<script setup>
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/firebase/config'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMessage = ref('')

const register = async () => {
  if (!email.value) {
    errorMessage.value = 'Please enter a valid email'
    return
  }
  if (!password.value) {
    errorMessage.value = 'Please enter a valid password'
    return
  }
  if (password.value.length < 6) {
    errorMessage.value = 'Password should be at least 6 characters'
    return
  }

  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    router.push('/home')
  } catch (err) {
    errorMessage.value = err.message
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <form @submit.prevent="register" class="bg-white p-6 rounded shadow-md w-full max-w-sm">
      <h2 class="text-2xl mb-4 text-center">Register</h2>
      <div class="mb-4">
        <label class="block text-gray-700 mb-2">Email</label>
        <input
          type="email"
          v-model="email"
          class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div class="mb-4">
        <label class="block text-gray-700 mb-2">Password</label>
        <input
          type="password"
          v-model="password"
          class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div class="text-red-500 mb-4">
        {{ errorMessage }}
      </div>
      <button type="submit" class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
        Register
      </button>
    </form>
  </div>
</template>

<style scoped>
</style>
