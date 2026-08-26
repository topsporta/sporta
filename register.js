import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    sendEmailVerification
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";


const registerBtn = document.getElementById("registerBtn");


registerBtn.addEventListener("click", () => {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;


    if (password !== confirmPassword) {
        alert("رمز عبور و تکرار آن یکسان نیست");
        return;
    }


    createUserWithEmailAndPassword(auth, email, password)

    .then((userCredential) => {

        const user = userCredential.user;


        sendEmailVerification(user)

        .then(() => {

            console.log("verification email sent");

            alert("حساب ساخته شد. لطفاً ایمیل خود را تأیید کنید.");

        })

        .catch((error) => {

            console.log(error);

            alert("خطا در ارسال ایمیل تأیید: " + error.message);

        });


    })

    .catch((error) => {

        console.log(error);

        alert("خطا در ثبت نام: " + error.message);

    });

});