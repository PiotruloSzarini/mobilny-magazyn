import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBHqH6RbSPrP0U2dSF2ZtdnGhe5ZJDD2bY",
    authDomain: "mobilna-baza.firebaseapp.com",
    projectId: "mobilna-baza",
    storageBucket: "mobilna-baza.firebasestorage.app",
    messagingSenderId: "383678973720",
    appId: "1:383678973720:web:8dbe614b4c0a92ffb6406d",
    measurementId: "G-CPB4HC9ZK8"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const productListContainer = document.getElementById('product-list');

async function getProducts() {
    try {
        const querySnapshot = await getDocs(collection(db, "produkty"));
        productListContainer.innerHTML = "";

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            renderProduct(data);
        });
    } catch (error) {
        console.error("Błąd pobierania:", error);
        productListContainer.innerHTML = "Błąd podczas ładowania danych.";
    }
}

function renderProduct(item) {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
        <span class="quantity-badge">${item.ilosc} szt.</span>
        <h3>${item.nazwa}</h3>
        <p class="product-info">Rodzaj: <strong>${item.rodzaj}</strong></p>
    `;

    productListContainer.appendChild(card);
}

getProducts();