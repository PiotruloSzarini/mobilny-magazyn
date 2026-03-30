
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAX5VNGenZhEBSPFwTtCVd9u_YPyg8_CQQ",
    authDomain: "magazyn-mobilny.firebaseapp.com",
    projectId: "magazyn-mobilny",
    storageBucket: "magazyn-mobilny.firebasestorage.app",
    messagingSenderId: "413929898776",
    appId: "1:413929898776:web:73e4fa4bc7933cc92f546d",
    measurementId: "G-GVS74Y1EX4"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app); 
const productContainer = document.getElementById('product-list');

async function getProducts() {
    try {
        
        const querySnapshot = await getDocs(collection(db, "produkty"));
        productContainer.innerHTML = ''; 

        querySnapshot.forEach((doc) => {
            const data = doc.data(); 
            
            const card = document.createElement('div');
            card.className = 'product-card';

            
            card.innerHTML = `
                <h3>${data.nazwa}</h3>
                <div class="product-info">
                    <p>Rodzaj: <strong>${data.rodzaj}</strong></p>
                    <p>Ilość: <span class="quantity-badge">${data.ilosc}</span></p>
                </div>
            `;

            productContainer.appendChild(card);
        });

        
        if (querySnapshot.empty) {
            productContainer.innerHTML = '<p>Baza jest pusta. Dodaj dokumenty w konsoli Firebase.</p>';
        }
    } catch (error) {
        console.error("Błąd pobierania:", error);
        productContainer.innerHTML = `<p>Błąd ładowania danych: ${error.message}</p>`;
    }
}

getProducts();