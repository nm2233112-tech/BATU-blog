<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMessage = ref('')

const login = async () => {
  errorMessage.value = ''
  if (!email.value || !password.value) {
    errorMessage.value = 'Please enter your email and password.'
    return
  }
  try {
    await signInWithEmailAndPassword(getAuth(), email.value, password.value)
    router.push('/Home')
  } catch (error) {
    if (
      error.code === 'auth/invalid-credential' ||
      error.code === 'auth/user-not-found' ||
      error.code === 'auth/wrong-password'
    ) {
      errorMessage.value = 'Account not found or wrong password.'
    } else if (error.code === 'auth/invalid-email') {
      errorMessage.value = 'Invalid email format.'
    } else {
      errorMessage.value = 'Something went wrong, try again.'
    }
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-200">
    <form @submit.prevent="login" class="bg-white shadow-2xl rounded-xl p-8 w-full max-w-md">
      <h2 class="text-3xl font-bold text-center text-purple-700 mb-6">Sign In</h2>
      <p class="text-gray-500 text-center mb-6">Welcome back! Please enter your details to continue.</p>

      <div class="mb-4">
        <label class="block text-gray-700 mb-2">Email</label>
        <input
          v-model="email"
          type="email"
          placeholder="Enter your email"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 mb-2">Password</label>
        <input
          v-model="password"
          type="password"
          placeholder="Enter your password"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <div v-if="errorMessage" class="text-red-500 mb-4 text-center font-medium">
        {{ errorMessage }}
      </div>

      <button
        type="submit"
        class="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition duration-300"
      >
        Login
      </button>

      <div class="mt-6 text-center text-sm text-gray-600">
        <p>
          Don't have an account?
          <router-link to="/register" class="text-purple-600 hover:underline">Register here</router-link>
        </p>
      </div>
    </form>
  </div>
</template>