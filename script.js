const player = document.querySelector(".player");
const button = document.querySelector(".button_player");
const overlay = document.querySelector(".overlay");

button.addEventListener("click", () => {
  if (player.paused) {
    player.play();
    overlay.style.display = "none";
    button.style.display = "none";
  } else {
    player.pause();
  }
});

document.addEventListener("DOMContentLoaded", function () {
    const messageContainer = document.querySelector(".messages");
    const snowContainer = document.querySelector(".snow-container");

    const particlesPerThousandPixels = 0.1;
    const fallSpeed = 1.25;
    const pauseWhenNotActive = true;
    const maxSnowflakes = 200;
    const snowflakes = [];
    const maxMessages = 10;
    const messages = [];

    let snowflakeInterval;
    let isTabActive = true;

    function resetSnowflake(snowflake) {
        const size = Math.random() * 5 + 1;
        const viewportWidth = window.innerWidth - size; // Adjust for snowflake size
        const viewportHeight = window.innerHeight;

        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${Math.random() * viewportWidth}px`; // Constrain within viewport width
        snowflake.style.top = `-${size}px`;

        const animationDuration = (Math.random() * 3 + 2) / fallSpeed;
        snowflake.style.animationDuration = `${animationDuration}s`;
        snowflake.style.animationTimingFunction = "linear";
        snowflake.style.animationName =
            Math.random() < 0.5 ? "fall" : "diagonal-fall";

        setTimeout(() => {
            if (parseInt(snowflake.style.top, 10) < viewportHeight) {
                resetSnowflake(snowflake);
            } else {
                snowflake.remove(); // Remove when it goes off the bottom edge
            }
        }, animationDuration * 1000);
    }

    function createSnowflake() {
        if (snowflakes.length < maxSnowflakes) {
            const snowflake = document.createElement("div");
            snowflake.classList.add("snowflake");
            snowflakes.push(snowflake);
            snowContainer.appendChild(snowflake);
            resetSnowflake(snowflake);
        }
    }

    function generateSnowflakes() {
        const numberOfParticles =
            Math.ceil((window.innerWidth * window.innerHeight) / 1000) *
            particlesPerThousandPixels;
        const interval = 5000 / numberOfParticles;

        clearInterval(snowflakeInterval);
        snowflakeInterval = setInterval(() => {
            if (isTabActive && snowflakes.length < maxSnowflakes) {
                requestAnimationFrame(createSnowflake);
            }
        }, interval);
    }

    function handleVisibilityChange() {
        if (!pauseWhenNotActive) return;

        isTabActive = !document.hidden;
        if (isTabActive) {
            generateSnowflakes();
        } else {
            clearInterval(snowflakeInterval);
        }
    }

    function handleMessage(message) {
        const viewportWidth = window.innerWidth - message.offsetWidth;
        const viewportHeight = window.innerHeight - message.offsetHeight;

        message.style.left = `${Math.random() * viewportWidth}px`; // Constrain within viewport width
        message.style.top = `${Math.random() * viewportHeight}px`; // Constrain within viewport height
           
        if (Math.random() > 0.5) {
            if (message.classList.contains("hidden")) {
                message.classList.remove("hidden");
            }
        } else {
            if (!message.classList.contains("hidden")) {
                message.classList.add("hidden");
            }
        }

        setTimeout(() => {
            handleMessage(message)
        }, 1000);
    }

    function generateMessages() {
        for (let i = 0; i < maxMessages; i++) {
            const message = document.createElement("div");
            message.innerHTML = "Merry X-MAS!";
            message.classList.add("message");
            messages.push(message);
            messageContainer.appendChild(message);
            handleMessage(message);
        }
    }

    generateMessages()
    generateSnowflakes();

    window.addEventListener("resize", () => {
        clearInterval(snowflakeInterval);
        setTimeout(generateSnowflakes, 1000);
    });

    document.addEventListener("visibilitychange", handleVisibilityChange);
});
