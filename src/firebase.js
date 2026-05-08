import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCjhgQaqWSGCMYFKZCxNNX4oWy_iRCXTQw",
  authDomain: "private-broadcast-bc416.firebaseapp.com",
  projectId: "private-broadcast-bc416",
  storageBucket: "private-broadcast-bc416.firebasestorage.app",
  messagingSenderId: "549729623192",
  appId: "1:549729623192:web:2edee1151b8ec7ae8444ed"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);