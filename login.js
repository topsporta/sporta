import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)

        .then(async (userCredential) => {

            await userCredential.user.reload();

            if (!userCredential.user.emailVerified) {

                alert("ابتدا ایمیل خود را تأیید کنید.");

                return;

            }

            alert("ورود با موفقیت انجام شد.");

            window.location.href = "index.html";

        })

        .catch((error) => {

            alert(error.message);

        });

});