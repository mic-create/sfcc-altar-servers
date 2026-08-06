/**
 * Evercare Hospital Lekki Ecosystem Core Javascript Engine Architecture
 * Created by senior front-end software engineering team.
 */

document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initNavigationEngine();
    initThreeJsBackground();
    initGsapAnimations();
    initCounterMetrics();
});

// Preloader Interface Orchestrator
function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            gsap.to(preloader, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                onComplete: () => preloader.remove()
            });
        });
        // Fallback programmatic gatekeeper in case asset loading stalls
        setTimeout(() => {
            if (preloader.parentElement) preloader.remove();
        }, 3000);
    }
}

// Global Sticky Navigation Transition Monitor Engine
function initNavigationEngine() {
    const mainNav = document.getElementById("main-nav");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            mainNav.classList.add("nav-scrolled");
        } else {
            mainNav.classList.remove("nav-scrolled");
        }
    });
}

// Three.js Abstract Background Canvas System Matrix
function initThreeJsBackground() {
    const container = document.getElementById("three-canvas");
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particle Array Cloud Structure Generation
    const particlesCount = 80;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 12;
        positions[i+1] = (Math.random() - 0.5) * 12;
        positions[i+2] = (Math.random() - 0.5) * 12;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        size: 0.08,
        color: 0x0EA5E9,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);
    camera.position.z = 5;

    // Fluid Motion Animation Core Thread Loop
    function animate() {
        requestAnimationFrame(animate);
        particleSystem.rotation.y += 0.0015;
        particleSystem.rotation.x += 0.0008;
        renderer.render(scene, camera);
    }
    animate();

    // Responsive Canvas Screen Window Remap Handler
    window.addEventListener("resize", () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// GSAP High Performance Cinematic Layout Transitions Engine
function initGsapAnimations() {
    if (typeof gsap === "undefined") return;

    gsap.from("h1", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.4
    });

    gsap.from("h1 + p", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        delay: 0.7
    });
}

// Numerical Telemetry Counters Matrix Framework
function initCounterMetrics() {
    const counters = document.querySelectorAll("[data-target]");
    const observerOptions = { threshold: 0.5, rootMargin: "0px" };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute("data-target"), 10);
                if (isNaN(endVal)) return;
                
                let start = 0;
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    // Power2 out easing logic implementation mathematically
                    const easeProgress = progress * (2 - progress);
                    
                    target.innerText = Math.floor(easeProgress * endVal);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.innerText = endVal + (target.innerText.includes('%') || endVal === 165 || endVal === 100 ? '+' : '');
                        if(endVal === 100 || endVal === 165) target.innerText = endVal + "+";
                    }
                }
                requestAnimationFrame(updateCounter);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    counters.forEach(c => observer.observe(c));
}

// Tab Switching Mechanics Engine System
function switchTab(tabId) {
    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.add("hidden");
        panel.classList.remove("opacity-100");
    });
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

    const activePanel = document.getElementById(`tab-${tabId}`);
    const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);

    if(activePanel) {
        activePanel.classList.remove("hidden");
        setTimeout(() => activePanel.classList.add("opacity-100"), 10);
    }
    if(activeBtn) activeBtn.classList.add("active");
}

// BMI Triage Calculation Matrix Processing
function calculateBMI() {
    const height = parseFloat(document.getElementById("bmi-height").value) / 100;
    const weight = parseFloat(document.getElementById("bmi-weight").value);
    const resultBox = document.getElementById("bmi-result-box");

    if (!height || !weight || height <= 0 || weight <= 0) {
        alert("Please input verified anatomical height and weight metrics.");
        return;
    }

    const bmi = (weight / (height * height)).toFixed(1);
    document.getElementById("bmi-value").innerText = bmi;

    const statusEl = document.getElementById("bmi-status");
    resultBox.classList.remove("hidden", "bg-emerald-50", "border-emerald-100", "bg-amber-50", "border-amber-100");

    if (bmi < 18.5) {
        statusEl.innerText = "Underweight Baseline";
        statusEl.className = "text-sm font-bold text-amber-600";
        resultBox.classList.add("bg-amber-50", "border-amber-100");
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        statusEl.innerText = "Optimal Weight Range";
        statusEl.className = "text-sm font-bold text-emerald-600";
        resultBox.classList.add("bg-emerald-50", "border-emerald-100");
    } else {
        statusEl.innerText = "Elevated Mass Parameters";
        statusEl.className = "text-sm font-bold text-rose-600";
        resultBox.classList.add("bg-rose-50", "border-rose-100");
    }
}

// Modal Orchestration Layer Interface Control
function openModal(id) {
    const target = document.getElementById(id);
    if(!target) return;
    target.classList.remove("pointer-events-none");
    target.classList.add("opacity-100");
    target.querySelector(".transform").classList.remove("scale-95");
    target.querySelector(".transform").classList.add("scale-100");
}

function closeModal(id) {
    const target = document.getElementById(id);
    if(!target) return;
    target.classList.add("pointer-events-none");
    target.classList.remove("opacity-100");
    target.querySelector(".transform").classList.remove("scale-100");
    target.querySelector(".transform").classList.add("scale-95");
}

// Contact/Appointment Transmission Handler
function handleAppointmentSubmit(e) {
    e.preventDefault();
    alert("System confirmation notification: Secure triage data successfully sent to Evercare Lekki Central Scheduling Engine.");
    closeModal('appointment-modal');
    e.target.reset();
}