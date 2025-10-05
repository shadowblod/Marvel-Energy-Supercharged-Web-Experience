gsap.registerPlugin(ScrollTrigger);

let mm = gsap.matchMedia();

mm.add("(min-width: 769px)", () => {
  // 🖥️ Desktop Animations
  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".page2",
      start: "top 70%",
      end: "bottom 60%",
      scrub: 2, // smooth scroll sync
    }
  });

  tl.to("#rdc", {
    top: "110%",
    left: "5%",
    duration: 0.5,
    ease: "power2.out"
  });

  tl.to("#bet", {
    top: "190%",
    left: "19%",
    duration: 0.5,
    ease: "power2.out"
  }, "<");

  tl.to("#bull", {
    top: "190%",
    right: "10%",
    duration: 2,
    ease: "power2.out"
  }, "<");

  let tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".page3",
      start: "top 80%",
      end: "bottom 70%",
      scrub: 3,
    }
  });

  tl2.from("#hulk", {
    rotate: "-90deg",
    left: "70%",
    top: "170%",
    duration: 0.5,
    ease: "power2.out"
  });

  tl2.from("#sp", {
    rotate: "-80deg",
    top: "-50%",
    duration: 2,
    ease: "power2.out"
  });

  tl2.from("#hel", {
    top: "1%",
    duration: 2,
    ease: "power2.out"
  });

  tl.to("#rdc", {
    top: "220%",
    left: "33%",
    duration: 2,
    ease: "power2.out"
  });
});

mm.add("(max-width: 768px)", () => {
  // 📱 Mobile Animations (simplified or reset)
  gsap.set(["#rdc", "#bet", "#bull", "#hulk", "#sp", "#hel"], { clearProps: "all" });

  // Optional: Add subtle fade-in or scale animations for mobile
  gsap.from(".card", {
    opacity: 0,
    scale: 0.9,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
    scrollTrigger: {
      trigger: ".page3",
      start: "top 90%",
      toggleActions: "play none none reverse"
    }
  });
});

gsap.from("#bet", {
  opacity: 0,
  y: 100,
  duration: 2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#bet",
    start: "top 80%",
    toggleActions: "play none none reverse"
  }
});

gsap.from("#bull", {
  opacity: 0,
  y: 100,
  duration: 2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#bet",
    start: "top 80%",
    toggleActions: "play none none reverse"
  }
});

gsap.from("h1", {
  opacity: 0,
  x: 100,
  yoyo:"true",
  duration: 3,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#bet",
    start: "top 80%",
    toggleActions: "play none none reverse",
    yoyo:"true",
    repeat: -1,
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const bulb = document.getElementById("bulb");
  const sound = document.getElementById("bulbSound");

  if (!bulb || !sound) {
    console.warn("Bulb or sound element not found");
    return;
  }

  // Unlock audio context on first user interaction
  document.body.addEventListener("click", () => {
    sound.play().then(() => sound.pause());
  }, { once: true });

  // Play sound on hover
  bulb.addEventListener("mouseenter", () => {
    sound.currentTime = 0;
    sound.play().catch(err => console.error("Audio play failed:", err));
  });
});



// sound effect part

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
      const soundName = btn.getAttribute('data-sound');
      const sound = new Audio(`sounds/${soundName}.mp3`);
      sound.currentTime = 0;
      sound.play();
  });
});
