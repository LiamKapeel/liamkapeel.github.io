'use strict';

document.documentElement.classList.add('js');

document.getElementById('year').textContent = new Date().getFullYear();

// Nav border on scroll
var nav = document.getElementById('nav');
function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal sections as they enter the viewport
if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
    }, { rootMargin: '0px 0px -60px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
} else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
}

// Highlight the active nav link
var links = document.querySelectorAll('.nav-links a');
var sections = Array.prototype.map.call(links, function (a) { return document.querySelector(a.getAttribute('href')); });
if ('IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) navIo.observe(s); });
}
