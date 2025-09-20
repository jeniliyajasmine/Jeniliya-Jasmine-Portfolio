// Typing effect
const text = `Hi, I'm Jeniliya Jasmine 👋

I’m a curious and creative soul who loves exploring new things. 
Coding excites me, and I enjoy turning ideas into projects.

Photography and editing let me capture sweet moments and nature’s beauty.

Fashion is another passion — I love choosing outfits, jewels, makeup and hairstyles.

Curiosity and creativity guide everything I do, 
and I’m always ready to learn and create something new.`;

let index = 0;
function typeEffect() {
  if (index < text.length) {
    document.querySelector(".typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 40);
  }
}

// Image sets
const skillWorks = {
  fashion: [
    "https://images.unsplash.com/photo-1542452255191-c85a98f2c5d1?crop=entropy&cs=srgb&fm=jpg&q=85",
    "https://images.unsplash.com/photo-1641839629833-4838a270e2ce?crop=entropy&cs=srgb&fm=jpg&q=85"
  ],
  nature: [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  ],
  editing: [
    "https://images.unsplash.com/photo-1656337869573-f7526c3b83e8?crop=entropy&cs=srgb&fm=jpg&q=85",
    "https://images.unsplash.com/photo-1737704452724-ede590e7854d?crop=entropy&cs=srgb&fm=jpg&q=85"
  ],
  coding: [
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?crop=entropy&cs=srgb&fm=jpg&q=85"
  ]
};

// Handle card clicks
function enableCardClicks() {
  const cards = document.querySelectorAll(".card");
  const gallery = document.getElementById("gallery");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("active")) return; // ✅ avoid rebuilding

      // Reset active states
      cards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");

      // Clear gallery
      gallery.innerHTML = "";

      // Determine which images to show
      const skill = card.id.split("-")[0]; // fashion, nature, editing, coding
      skillWorks[skill].forEach((img, i) => {
        const image = document.createElement("img");
        image.src = img;
        image.style.animationDelay = `${i * 0.2}s`;
        gallery.appendChild(image);
      });

      // Show gallery
      gallery.classList.add("show");
    });
  });
}

// Initialize
window.onload = () => {
  typeEffect();
  enableCardClicks();
};
