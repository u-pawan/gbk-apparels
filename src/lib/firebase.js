import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyDD2l6OsI_FopERPqU46f9GQKm5uGsR1oE",
  authDomain: "gbk-apparels.firebaseapp.com",
  projectId: "gbk-apparels",
  storageBucket: "gbk-apparels.firebasestorage.app",
  messagingSenderId: "294130038597",
  appId: "1:294130038597:web:20c0a631c4d7b037ef302c"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export const googleProvider = new GoogleAuthProvider()
