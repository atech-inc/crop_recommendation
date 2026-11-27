const fruits = document.querySelectorAll(".backIcons img");

const attractionRadius = 120;
const attractionStrength = 0.15;
const maxMovement = 18;

// Cursor movement
document.addEventListener("mousemove", (e) => {

    fruits.forEach((fruit) => {

        const rect = fruit.getBoundingClientRect();

        const fruitX = rect.left + rect.width / 2;
        const fruitY = rect.top + rect.height / 2;

        const distanceX = e.clientX - fruitX;
        const distanceY = e.clientY - fruitY;

        const distance = Math.sqrt(
            distanceX ** 2 + distanceY ** 2
        );

        if (distance < attractionRadius) {

            const strength =
                (1 - distance / attractionRadius) * attractionStrength;

            const moveX = Math.max(
                -maxMovement,
                Math.min(maxMovement, distanceX * strength)
            );

            const moveY = Math.max(
                -maxMovement,
                Math.min(maxMovement, distanceY * strength)
            );

            fruit.style.transform =
                `translate(${moveX}px, ${moveY}px)`;

        } else {

            fruit.style.transform = "translate(0px, 0px)";

        }

    });

});


// Click to pop
fruits.forEach((fruit) => {

    fruit.addEventListener("click", () => {

        fruit.classList.remove("pop");

        // Restart animation
        void fruit.offsetWidth;

        fruit.classList.add("pop");

    });

    fruit.addEventListener("animationend", () => {
        fruit.classList.remove("pop");
    });

});


const parameterInfo = {
    nitrogen: {
        title: "Nitrogen (N)",
        description: "Nitrogen is an essential nutrient that supports leaf growth and the development of healthy green vegetation. Its availability helps determine which crops can thrive in the soil."
    },

    phosphorus: {
        title: "Phosphorus (P)",
        description: "Phosphorus supports root development, energy transfer and flowering. It is important for healthy plant establishment and crop development."
    },

    potassium: {
        title: "Potassium (K)",
        description: "Potassium helps regulate water movement, strengthens plants and supports resistance to environmental stress."
    },

    temperature: {
        title: "Temperature",
        description: "Temperature describes how hot or cold the environment is. Different crops have different temperature requirements for healthy growth."
    },

    humidity: {
        title: "Humidity",
        description: "Humidity measures the amount of moisture in the air. It affects plant water loss and can influence crop growth."
    },

    ph: {
        title: "Soil pH",
        description: "Soil pH measures how acidic or alkaline the soil is. It affects how easily plants can absorb essential nutrients."
    },

    rainfall: {
        title: "Rainfall",
        description: "Rainfall represents the amount of water received by an area. It is an important factor in determining the water availability needed for crop growth."
    }
};

const infoPanel = document.querySelector("#infoPanel");

const labels = document.querySelectorAll(
    ".input label[data-info]"
);

labels.forEach(label => {

    label.addEventListener("click", () => {

        const selected = parameterInfo[label.dataset.info];

        if (!selected) return;

        // Update information
        infoPanel.querySelector("h3").textContent =
            selected.title;

        infoPanel.querySelector("p").textContent =
            selected.description;

        // Highlight selected label
        labels.forEach(item => {
            item.classList.remove("active-label");
        });

        label.classList.add("active-label");

    });

});