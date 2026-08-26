import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyDjJepN4Skeuka25eTGJyJd5RTt72BZIXM",
  authDomain: "sporta-86971a.firebaseapp.com",
  projectId: "sporta-86971a",
  storageBucket: "sporta-86971a.firebasestorage.app",
  messagingSenderId: "707088495536",
  appId: "1:707088495536:web:9190f4c4c4a0e782969c75"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth };