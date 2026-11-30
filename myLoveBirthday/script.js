
/* ==================================
   OPEN THE SURPRISE
================================== */

function openSurprise() {

    var welcome = document.getElementById("welcome");
    var main = document.getElementById("main-content");

    if (!welcome || !main) {
        alert("Welcome section or main content is missing!");
        return;
    }

    welcome.style.display = "none";

    main.classList.remove("hidden");

    window.scrollTo(0, 0);

    createHearts(20);

    startHeartAnimation();

    startTypewriter();

    setupScrollAnimations();

}


/* ==================================
   TYPEWRITER ANIMATION
================================== */

function startTypewriter() {

    var element = document.getElementById("typewriter");

    if (!element) return;

    var message =
        "Today is all about you, my favourite person. ❤️";

    var index = 0;

    element.textContent = "";

    function type() {

        if (index < message.length) {

            element.textContent += message.charAt(index);

            index++;

            setTimeout(type, 65);

        }

    }

    type();

}


/* ==================================
   SCROLL REVEAL ANIMATION
================================== */

function setupScrollAnimations() {

    var items = document.querySelectorAll(
        ".section-card, .final-content, .photo"
    );

    items.forEach(function(item) {

        item.classList.add("reveal");

    });


    if (!("IntersectionObserver" in window)) {

        items.forEach(function(item) {

            item.classList.add("visible");

        });

        return;

    }


    var observer = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    items.forEach(function(item) {

        observer.observe(item);

    });

}


/* ==================================
   REASONS WHY I LOVE YOU
================================== */

var reasons = [

    "Your beautiful smile makes my day brighter. ❤️",

    "You always make me feel special and loved. 💕",

    "Even though we are far apart, my heart is always with you. 💗",

    "You are my favourite person in the whole world. I love you! 💖"

];


function showReason(index) {

    var message = document.getElementById("reason-message");

    if (!message || index < 0 || index >= reasons.length) {
        return;
    }

    message.textContent = reasons[index];

    message.classList.remove("message-pop");

    void message.offsetWidth;

    message.classList.add("message-pop");

    createHearts(5);

}


/* ==================================
   BIRTHDAY CANDLE ANIMATION
================================== */

var candlesBlown = false;


function blowCandles() {

    var flames = document.querySelectorAll(".flame");

    var message = document.getElementById("cake-message");

    var button = document.getElementById("cake-button");


    if (!flames.length || !message || !button) {

        alert("Please check the birthday cake HTML!");

        return;

    }


    if (!candlesBlown) {

        candlesBlown = true;


        flames.forEach(function(flame) {

            flame.classList.add("out");

        });


        message.textContent =
            "Happy Birthday, my love! May all your dreams come true! ❤️";


        button.textContent = "Candles Blown! ❤️";

        button.disabled = true;


        createHearts(20);

        launchFireworks(35);

    }

}


/* ==================================
   SURPRISE GIFT
================================== */

function openGift() {

    var message = document.getElementById("gift-message");

    var button = document.getElementById("gift-button");


    if (!message || !button) return;


    message.classList.remove("hidden");

    message.classList.add("gift-open");


    button.textContent = "Your Gift Is Open! ❤️";

    button.disabled = true;


    createHearts(25);

    launchFireworks(50);

}


/* ==================================
   FLOATING HEARTS
================================== */

function createHearts(amount) {

    var container = document.getElementById("hearts");

    if (!container) return;


    var decorations = [
        "❤️",
        "💕",
        "💗",
        "🌸",
        "💖",
        "✨"
    ];


    for (var i = 0; i < amount; i++) {

        var heart = document.createElement("span");

        heart.className = "heart";


        heart.textContent =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];


        heart.style.left = (Math.random() * 100) + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (4 + Math.random() * 4) + "s";


        container.appendChild(heart);


        setTimeout(function(currentHeart) {

            if (currentHeart.parentNode) {

                currentHeart.remove();

            }

        }.bind(null, heart), 8500);

    }

}


/* ==================================
   FIREWORKS CELEBRATION
================================== */

function launchFireworks(amount) {

    var container = document.getElementById("hearts");

    if (!container) return;


    var symbols = [
        "✨",
        "⭐",
        "💫",
        "🎉"
    ];


    for (var i = 0; i < amount; i++) {

        var spark = document.createElement("span");

        spark.className = "firework";


        spark.textContent =
            symbols[
                Math.floor(Math.random() * symbols.length)
            ];


        spark.style.left =
            (10 + Math.random() * 80) + "vw";

        spark.style.top =
            (15 + Math.random() * 65) + "vh";

        spark.style.animationDelay =
            (Math.random() * 0.8) + "s";


        container.appendChild(spark);


        setTimeout(function(currentSpark) {

            currentSpark.remove();

        }.bind(null, spark), 2200);

    }

}


/* ==================================
   CONTINUOUS HEART ANIMATION
================================== */

var heartAnimationStarted = false;


function startHeartAnimation() {

    if (heartAnimationStarted) return;

    heartAnimationStarted = true;


    setInterval(function() {

        createHearts(1);

    }, 1500);

}


/* ==================================
   WEBSITE LOADED
================================== */

console.log("Birthday website loaded successfully! ❤️");
