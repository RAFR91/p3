import { logoSvg } from "./svg/logo.svg.js";
import { menuSvg } from "./svg/menu.svg.js";
import { expandSvg } from "./svg/expand.svg.js";
import { closeSvg } from "./svg/close.svg.js";
import { previousSvg } from "./svg/previous.svg.js";
import { nextSvg } from "./svg/next.svg.js";
import { arrowSvg } from "./svg/arrow.svg.js";
import { openNewSvg } from "./svg/open-new.svg.js";
import { mailSvg } from "./svg/mail.svg.js";
import { copySvg } from "./svg/copy.svg.js";
import { htmlSvg } from "./svg/html.svg.js";
import { cssSvg } from "./svg/css.svg.js";
import { jsSvg } from "./svg/js.svg.js";
import { infoSvg } from "./svg/info.svg.js";

document.getElementById("logo-container").innerHTML = logoSvg;
document.getElementById("menu-icon-container").innerHTML = menuSvg;
document.querySelectorAll(".expand-icon-container").forEach((icon) => icon.innerHTML = expandSvg);
document.querySelectorAll(".modal-close-icon-container").forEach((icon) => icon.innerHTML = closeSvg);
document.querySelectorAll(".modal-previous-icon-container").forEach((icon) => icon.innerHTML = previousSvg);
document.querySelectorAll(".modal-next-icon-container").forEach((icon) => icon.innerHTML = nextSvg);
document.querySelectorAll(".open-new-icon-container").forEach((icon) => icon.innerHTML = openNewSvg);
document.querySelectorAll(".arrow-icon-container").forEach((icon) => icon.innerHTML = arrowSvg);
document.getElementById("contact-icon-container").innerHTML = mailSvg;
document.getElementById("copy-icon-container").innerHTML = copySvg;
document.getElementById("html-icon-container").innerHTML = htmlSvg;
document.getElementById("css-icon-container").innerHTML = cssSvg;
document.getElementById("js-icon-container").innerHTML = jsSvg;
document.querySelectorAll(".info-icon-container").forEach((icon) => icon.innerHTML = infoSvg);

const projectUrls = {
    "landing-modal": "https://projekter.franchdesigns.dk/landing/",
    "mkwr-modal": "https://mkwr.pages.dev",
    "tic-modal": "https://projekter.franchdesigns.dk/tic/",
    "drum-modal": "https://projekter.franchdesigns.dk/drum/",
    "sudoku-modal": "https://projekter.franchdesigns.dk/sudoku/",
    "calc-modal": "https://projekter.franchdesigns.dk/calc/",
};

const header = document.querySelector("header");
const sections = document.querySelectorAll("section");
const projectBtns = document.querySelectorAll(".project-btn");
const projectModalContainer = document.getElementById("project-modal-container");
const certificateBtns = document.querySelectorAll(".certificate-btn");
const certificateModalContainer = document.getElementById("certificate-modal-container");
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyEmailSuccess = document.getElementById("copy-email-success");
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");
const menuIconContainer = document.getElementById("menu-icon-container");
const projectModals = [...document.querySelectorAll(".project-modal")];
const infoBtns = document.querySelectorAll(".info-btn");
const navLinks = document.querySelectorAll("#main-nav a");
let copyTimeout;

function hideScrollBar() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    header.style.paddingRight = `${scrollbarWidth}px`;
    sections.forEach(section => section.style.paddingRight = `${scrollbarWidth}px`);
}

function showScrollBar() {
    document.body.style.overflow = "";
    header.style.paddingRight = "";
    sections.forEach(section => section.style.paddingRight = "");
}

function createModal({ container, items, show = () => {}, hide = () => {} }) {
    const buttons = (action) => container.querySelectorAll(`[data-action="${action}"]`);
    const counters = container.querySelectorAll("[data-counter]");
    let index = -1;

    function render() {
        buttons("prev").forEach((b) => b.classList.toggle("hidden", index === 0));
        buttons("next").forEach((b) => b.classList.toggle("hidden", index === items.length - 1));
        counters.forEach((c) => (c.textContent = `${index + 1} / ${items.length}`));
    }

    function go(i) {
        if (i < 0 || i >= items.length) return;

        if (index >= 0) {
            hide(items[index]);
            items[index].classList.remove("active");
        }

        index = i;
        items[index].classList.add("active");
        show(items[index]);
        render();
    }

    function open(id) {
        hideScrollBar();
        container.classList.add("active");
        go(items.findIndex((item) => item.id === id));
    }

    function close() {
        hide(items[index]);
        items[index].classList.remove("active");
        container.classList.remove("active");
        index = -1;
        showScrollBar();
    }

    buttons("prev").forEach((b) => b.addEventListener("click", () => go(index - 1)));
    buttons("next").forEach((b) => b.addEventListener("click", () => go(index + 1)));
    buttons("close").forEach((b) => b.addEventListener("click", close));
    container.addEventListener("click", (e) => {
        if (e.target === container) close();
    });

    return { open };
}

const projectModal = createModal({
    container: projectModalContainer,
    items: projectModals,
    show: (m) => { m.querySelector("iframe").src = projectUrls[m.id]; },
    hide: (m) => {
        m.querySelector("iframe").src = "about:blank";
        m.classList.remove("info-open");
    },
});

const certificateModal = createModal({
    container: certificateModalContainer,
    items: [...document.querySelectorAll(".certificate-modal")],
});

projectBtns.forEach((btn) =>
    btn.addEventListener("click", () => projectModal.open(btn.dataset.modal)));
certificateBtns.forEach((btn) =>
    btn.addEventListener("click", () => certificateModal.open(btn.dataset.modal)));

infoBtns.forEach((btn) =>
    btn.addEventListener("click", () => btn.closest(".project-modal").classList.toggle("info-open")));

copyEmailBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText("rvfr84322@edu.ucl.dk");

        copyEmailSuccess.classList.add("active");

        clearTimeout(copyTimeout);
        copyTimeout = setTimeout(() => {
            copyEmailSuccess.classList.remove("active");
        }, 2000);
    } catch(error) {
        console.error("Could not copy email:", error);
    }
});

function setMenu(open) {
    nav.classList.toggle("open", open);
    menuIconContainer.innerHTML = open ? closeSvg : menuSvg;
    document.body.style.overflow = open ? "hidden" : "";
}

menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));

navLinks.forEach((link) => link.addEventListener("click", (e) => {
    e.preventDefault();
    setMenu(false);
    requestAnimationFrame(() => {
        document.querySelector(link.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
    });
}));