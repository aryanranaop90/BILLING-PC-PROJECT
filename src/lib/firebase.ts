import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBwrRLKt8pYSYiuULgTCGgCTIXLD77nPXs",
  authDomain: "accounting-877eb.firebaseapp.com",
  databaseURL: "https://accounting-877eb-default-rtdb.firebaseio.com",
  projectId: "accounting-877eb",
  storageBucket: "accounting-877eb.firebasestorage.app",
  messagingSenderId: "550489994542",
  appId: "1:550489994542:web:6ba47fba0b9416876576bf"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const rtdb = getDatabase(app);
export default app;
