<script setup>
import { firestore } from '@/firebase/config'
import { ref, onMounted } from 'vue'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'

const posts = ref([])

onMounted(async () => {
  const q = query(collection(firestore, 'posts'), orderBy('createAt', 'desc'))
  const snap = await getDocs(q)
  posts.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-200 to-pink-200 flex items-center justify-center p-6">
    <div class="bg-white shadow-2xl rounded-xl p-10 w-full max-w-2xl text-center">
      <h1 class="text-4xl font-bold text-purple-700 mb-4">✨ Welcome to Your Blog ✨</h1>
      <p class="text-gray-600 text-lg mb-6">
        Share your thoughts, inspire others, and make your voice heard. Your journey starts here!
      </p>
      <button
        @click="$router.push('/createpost')"
        class="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition duration-300"
      >
        Create Your First Post
      </button>

      <div class="mt-8 text-right space-y-4">
        <div v-for="post in posts" :key="post.id" class="bg-gray-50 rounded-lg p-4 shadow">
          <h2 class="text-xl font-bold text-purple-700">{{ post.title }}</h2>
          <p class="text-gray-700 mt-2">{{ post.content }}</p>
          <p class="text-gray-400 text-sm mt-2">{{ post.email }}</p>
        </div>
      </div>
    </div>
  </div>
</template>