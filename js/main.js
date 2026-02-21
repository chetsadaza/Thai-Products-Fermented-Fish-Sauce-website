document.addEventListener('DOMContentLoaded', () => {
    const heroImageContainer = document.getElementById('hero-image-container');
    const heroSection = document.getElementById('hero');

    // Configurations
    const FRAME_COUNT = 192;
    const images = []; // Array to store preloaded paths

    // Current frame state
    const appState = {
        currentIndex: 0,
        reqFrame: null
    };

    // Preload image paths to browser cache
    const preloadImages = () => {
        for (let i = 0; i < FRAME_COUNT; i++) {
            const indexStr = i.toString().padStart(3, '0');
            const src = `assets/images/frames/frame_${indexStr}.jpg`;

            // Force browser to fetch and cache
            const img = new Image();
            img.src = src;
            images.push(src);

            if (i === 0) {
                // Set initial frame as soon as the first image is known
                img.onload = () => renderFrame(0);
            }
        }
    };

    // Render by rapidly swapping CSS background image (hardware accelerated, incredibly sharp)
    const renderFrame = (index) => {
        if (!images[index]) return;
        heroImageContainer.style.backgroundImage = `url('${images[index]}')`;
    };

    // Main scroll logic bounded strictly to the Hero section
    const handleScroll = () => {
        const rect = heroSection.getBoundingClientRect();
        const sectionTop = rect.top;
        const scrollableDistance = rect.height - window.innerHeight;

        // If the section is scrolled completely out of view above
        if (sectionTop <= -scrollableDistance) {
            updateFrame(FRAME_COUNT - 1);
            return;
        }

        // If the section hasn't reached the top of the viewport yet
        if (sectionTop >= 0) {
            updateFrame(0);
            return;
        }

        // Calculate progress between 0 and 1
        let progress = Math.abs(sectionTop) / scrollableDistance;
        progress = Math.max(0, Math.min(1, progress));

        // Scroll Animations: Parallax and fade out the hero text so it doesn't block the bottle
        const heroText = document.querySelector('.hero-content');
        if (heroText) {
            // Fade text out completely by 30% of scroll progress
            const textOpacity = Math.max(0, 1 - (progress * 3.33));
            // Slight upward parallax movement
            const textY = progress * -150;
            heroText.style.opacity = textOpacity.toFixed(3);
            heroText.style.transform = `translateY(${textY}px)`;
        }

        // Map progress to target frame index
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(progress * FRAME_COUNT)
        );

        updateFrame(frameIndex);
    };

    // Throttle for mobile optimization (~30 JS fps max)
    let lastRenderTime = 0;
    const updateFrame = (index) => {
        if (appState.currentIndex === index) return;

        const now = performance.now();
        const isMobile = window.innerWidth <= 768;
        const THROTTLE_MS = isMobile ? 33 : 0;

        if (now - lastRenderTime < THROTTLE_MS) return;

        appState.currentIndex = index;
        lastRenderTime = now;

        if (appState.reqFrame) cancelAnimationFrame(appState.reqFrame);
        appState.reqFrame = requestAnimationFrame(() => renderFrame(index));
    };

    // Initialization
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initializing high-DPI scaling, preloading images and establishing layout
    preloadImages();
    handleScroll();

    // --- Ultra-Modern Scroll Reveals (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.text-reveal, .feature-card, .usage-item, .section-label, h2');

    // Set initial state for reveal elements
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a slight stagger delay based on DOM order
                const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100;

                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, delay);

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
});

// --- Recipe Data ---
const recipes = {
    som_tum: {
        title: "Classic Thai Som Tum (Green Papaya Salad)",
        image: "assets/images/som_tum.jpg",
        ingredients: [
            "2 cups shredded green papaya",
            "1/2 cup cherry tomatoes, halved",
            "1/4 cup roasted peanuts",
            "2-3 bird's eye chilies",
            "2 cloves garlic",
            "2 tbsp Thai Products Fermented Fish Sauce",
            "1.5 tbsp fresh lime juice",
            "1 tbsp palm sugar"
        ],
        instructions: [
            "In a mortar, lightly pound the garlic and chilies to release their oils.",
            "Add palm sugar, lime juice, and the Fermented Fish Sauce, stirring until the sugar dissolves.",
            "Add the cherry tomatoes and lightly bruise them with the pestle.",
            "Add the shredded green papaya and mix thoroughly, tossing the salad until well coated.",
            "Sprinkle with roasted peanuts before serving. Pair with sticky rice!"
        ]
    },
    curry: {
        title: "Spicy Red Curry with Chicken",
        image: "assets/images/curry.jpg",
        ingredients: [
            "500g chicken breast, sliced",
            "3 tbsp red curry paste",
            "400ml coconut milk",
            "1 cup bamboo shoots",
            "1/2 cup Thai sweet basil leaves",
            "2 tbsp Thai Products Fermented Fish Sauce (for deep umami)",
            "1 tbsp palm sugar",
            "Kaffir lime leaves"
        ],
        instructions: [
            "Heat a little coconut milk in a pan until oil separates. Sauté the red curry paste until aromatic.",
            "Add the sliced chicken and cook until outside is sealed.",
            "Pour in the rest of the coconut milk and bring to a gentle simmer.",
            "Stir in the Fermented Fish Sauce and palm sugar to balance the heat.",
            "Add bamboo shoots and torn kaffir lime leaves. Simmer for 10 minutes.",
            "Garnish with sweet basil and serve hot with jasmine rice."
        ]
    },
    dipping_sauce: {
        title: "Nam Jim Jaew (Isan Dipping Sauce)",
        image: "assets/images/dipping_sauce.jpg",
        ingredients: [
            "3 tbsp Thai Products Fermented Fish Sauce",
            "2 tbsp fresh lime juice",
            "1 tbsp toasted rice powder (Khao Khua)",
            "1 tbsp dried chili flakes (adjust to taste)",
            "1 tsp palm sugar",
            "2 tbsp chopped coriander/cilantro",
            "1 tbsp finely chopped shallots"
        ],
        instructions: [
            "In a small mixing bowl, whisk together the Fermented Fish Sauce, lime juice, and palm sugar until dissolved.",
            "Stir in the toasted rice powder and chili flakes. The rice powder gives it a necessary texture and thickened consistency.",
            "Add the chopped shallots and coriander.",
            "Taste and adjust. It should be sour, salty, spicy, and earthy.",
            "Serve as a dipping sauce for grilled meats like pork neck or grilled chicken."
        ]
    }
};

// --- Modal Functionality ---
window.openRecipe = (recipeId) => {
    const modal = document.getElementById('recipe-modal');
    const recipe = recipes[recipeId];
    if (!recipe) return;

    // Populate data
    document.getElementById('modal-img').src = recipe.image;
    document.getElementById('modal-title').textContent = recipe.title;

    // Build ingredients HTML
    const ingHTML = `
        <h4>Ingredients</h4>
        <ul>
            ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
        </ul>
    `;
    document.getElementById('modal-ingredients').innerHTML = ingHTML;

    // Build instructions HTML
    const instHTML = `
        <h4>Instructions</h4>
        <ol>
            ${recipe.instructions.map(inst => `<li>${inst}</li>`).join('')}
        </ol>
    `;
    document.getElementById('modal-instructions').innerHTML = instHTML;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
};

window.closeRecipe = () => {
    const modal = document.getElementById('recipe-modal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
};

// Close modal if user clicks outside the content area
document.getElementById('recipe-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'recipe-modal') {
        closeRecipe();
    }
});
