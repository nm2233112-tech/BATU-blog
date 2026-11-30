<script setup>
import { auth, firestore } from '@/firebase/config';
import { addDoc, collection } from 'firebase/firestore';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()
const title = ref('');
const content = ref('');
const createpost=async () =>{
    await addDoc (collection(firestore, "posts"), {
        title: title.value,
        content: content.value,
        creatauth:auth.currentUser.uid,
        email:auth.currentUser.email,
        createAt: new Date()
    })
    router.push('/home')
}

</script>
<template>
    <div class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
        <h2 class="text-2xl font-bold mb-6 text-gray-800">Create New Post</h2>
        
        <form @submit.prevent="createpost" class="space-y-4">
            <div class="mb-4">
                <label for="title" class="block text-gray-700 text-sm font-bold mb-2">Title</label>
                <input type="text" id="title" 
                v-model="title"
                class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-blue-500 transition duration-300" placeholder="Enter post title">
            </div>
            <div class="mb-6">
                <label for="content" class="block text-gray-700 text-sm font-bold mb-2">Content</label>
                <textarea id="content" rows="6" 
                v-model="content"
                class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-blue-500 transition duration-300" placeholder="Write your post content here...">
                    </textarea>
            </div>
            <div class="flex items-center justify-end">
                <button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300 cursor-pointer">
                    Publish Post
                </button>
            </div>
        </form>
    </div>
</template>
<style scoped>
</style>