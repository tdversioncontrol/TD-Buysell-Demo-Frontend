importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');
// // Initialize the Firebase app in the service worker by passing the generated config

const firebaseConfig = {
    apiKey: "AIzaSyAor_rZcSkPAlKKTRiO8Qv789vWxgQ09iY",
    authDomain: "buysell-tdcatalog.firebaseapp.com",
    projectId: "buysell-tdcatalog",
    storageBucket: "buysell-tdcatalog.firebasestorage.app",
    messagingSenderId: "972275237859",
    appId: "1:972275237859:web:891520f36cedc0ea3f16d6",
    measurementId: "G-WKVRPVLJJ4"
};

firebase?.initializeApp(firebaseConfig)

// Retrieve firebase messaging
const messaging = firebase.messaging();

self.addEventListener('install', function (event) {
    console.log('Hello world from the Service Worker :call_me_hand:');
});