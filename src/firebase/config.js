import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBFrIceOFuCYVLaxPTspCy52xlCmhVBtb8',
  authDomain: 'blog-b1e86.firebaseapp.com',
  projectId: 'blog-b1e86',
  storageBucket: 'blog-b1e86.firebasestorage.app',
  messagingSenderId: '392300015275',
  appId: '1:392300015275:web:1a159f3af5a6d5956ad1ee',
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const firestore = getFirestore(app);
export { auth,firestore };
