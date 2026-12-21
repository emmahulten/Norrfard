"use strict";

// --- 1. DOM-referenser ---
const menuBtn = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const menuIcon = document.querySelector("#menu-icon");
const menuText = document.querySelector("#menu-text");

// --- 2. Variabler ---

// --- 3. Eventlyssnare ---

menuBtn.addEventListener("click", () => {
    if (menu.classList.toggle("open")){
        menuIcon.src = "icons/x.svg";
        menuText.textContent = "Stäng";
        menuBtn.setAttribute("aria-expanded", "true");
    } else {
        menuIcon.src = "icons/menu.svg";
        menuText.textContent = "Meny";
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

// --- 4. Funktioner ---


