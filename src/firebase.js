import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: "AIzaSyAEvmwGmtsDKuPY9WzSvWC3cdU0hDUpLa0",
  authDomain: "agenda-cc0a2.firebaseapp.com",
  projectId: "agenda-cc0a2",
  storageBucket: "agenda-cc0a2.firebasestorage.app",
  messagingSenderId: "133520778535",
  appId: "1:133520778535:web:d9789ee81f3e6602057502",
  databaseURL: "https://agenda-cc0a2-default-rtdb.firebaseio.com",
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
