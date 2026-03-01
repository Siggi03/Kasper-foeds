// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
// // TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDL6yOW51b4PqIQ0qFjLcmXZPlqsBeQMMM",
    authDomain: "kasper-foeds.firebaseapp.com",
    projectId: "kasper-foeds",
    storageBucket: "kasper-foeds.firebasestorage.app",
    messagingSenderId: "225339704303",
    appId: "1:225339704303:web:36142196fedce61a01ac1a",
    measurementId: "G-P0GJEX7L8D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

window.selectGift = async function (gift, clickedCard) {

    try {
        await addDoc(collection(db, "giftSelections"), {
            selectedGift: gift,
            timestamp: new Date()
        });

        localStorage.setItem("selectedGift", gift);

        if (!clickedCard) return;

        const rect = clickedCard.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Explosion hearts
        for (let i = 0; i < 30; i++) {

            const heart = document.createElement("div");
            heart.classList.add("explosion-heart");
            heart.innerText = "❤";

            heart.style.left = centerX + "px";
            heart.style.top = centerY + "px";

            const angle = Math.random() * 2 * Math.PI;
            const distance = 150 + Math.random() * 200;

            const x = Math.cos(angle) * distance + "px";
            const y = Math.sin(angle) * distance + "px";

            heart.style.setProperty("--x", x);
            heart.style.setProperty("--y", y);

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 1200);
        }

        // Explode card
        clickedCard.classList.add("exploding");

        setTimeout(() => {
            window.location.href = "success.html";
        }, 1600);

    } catch (error) {
        console.error("Error saving gift:", error);
    }
};

// ===== LOAD DATA =====

async function loadSelections() {
    const resultsDiv = document.getElementById("results");
    const totalCount = document.getElementById("totalCount");
    const sortOrder = document.getElementById("sortSelect").value;

    resultsDiv.innerHTML = "";

    const q = query(
        collection(db, "giftSelections"),
        orderBy("timestamp", sortOrder)
    );

    const querySnapshot = await getDocs(q);

    totalCount.innerText = "Total: " + querySnapshot.size;

    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const entry = document.createElement("div");
        entry.classList.add("entry");

        const text = document.createElement("div");
        text.innerHTML = `
            <strong>${data.selectedGift}</strong><br>
            <small>${new Date(data.timestamp.seconds * 1000).toLocaleString()}</small>
        `;

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Slet";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.onclick = async () => {
            await deleteDoc(doc(db, "giftSelections", docSnap.id));
            loadSelections();
        };

        entry.appendChild(text);
        entry.appendChild(deleteBtn);

        resultsDiv.appendChild(entry);
    });
}

/* ===== GENERATE FLOATING beara ===== */

const heartsContainer = document.querySelector(".hearts");

if (heartsContainer) {
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerText = "🍻";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = 15 + Math.random() * 20 + "px";
        heart.style.animationDuration = 8 + Math.random() * 8 + "s";
        heart.style.animationDelay = Math.random() * 5 + "s";

        heartsContainer.appendChild(heart);
    }
}


/* ============================= */
/* HANDLE BACK BUTTON (bfcache) */
/* ============================= */

window.addEventListener("pageshow", function (event) {

    // If page was loaded from cache
    if (event.persisted) {
        location.reload();
    }

});

const card = document.getElementById("runawayCard");


const runaway = document.getElementById("runawayCard");

if (runaway) {
    const inner = runaway.querySelector(".inner");

    document.addEventListener("mousemove", (e) => {
        const rect = runaway.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 200) {
            const moveX = -dx * 0.4;
            const moveY = -dy * 0.4;

            inner.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
            inner.style.transform = `translate(0px, 0px)`;
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const card = document.getElementById("runawayCard");
    if (!card) return;

    function teleportAway(mouseX, mouseY) {

        const rect = card.getBoundingClientRect();

        // 🔥 Gør den fixed FØRST når den skal flygte
        card.style.position = "fixed";
        card.style.margin = "0";
        card.style.zIndex = "10";

        let newX, newY;

        do {
            newX = Math.random() * (window.innerWidth - rect.width);
            newY = Math.random() * (window.innerHeight - rect.height);
        }
        while (
            Math.abs(newX - mouseX) < 300 &&
            Math.abs(newY - mouseY) < 300
        );

        card.style.left = newX + "px";
        card.style.top = newY + "px";
    }

    document.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;

        if (inside) {
            teleportAway(e.clientX, e.clientY);
        }
    });

});