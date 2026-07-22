const PASSWORD = "1414";

// Password
function checkPassword() {
    const input = document.getElementById("password").value.trim();
    const wrong = document.getElementById("wrong");

    if (input === PASSWORD) {
        playMusic();
        document.getElementById("password-screen").style.display = "none";
        document.getElementById("main").style.display = "block";
        startTimer();
        createHearts();
        setupRevealText();
    } else {
        wrong.innerHTML = "❌ Wrong password, try again ❤️";
        document.querySelector(".login-box").animate([
            { transform: "translateX(-8px)" },
            { transform: "translateX(8px)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(0px)" }
        ], {
            duration: 400
        });
    }
}

// Scroll
function scrollToLetter() {
    const letter = document.querySelector("#letter");

    letter.scrollIntoView({
        behavior: "smooth"
    });

    letter.classList.remove("letter-animate");
    void letter.offsetWidth;
    letter.classList.add("letter-animate");

    if (!typingStarted) {
        startTyping();
    }
}

// Love Letter
const text = `Hi Monteza ❤️

I made this little website just for you.

June 28, 2026 became a special day for me because that's when our story started.

Even though I'm still courting you, every conversation, every laugh, every Roblox game, and every memory with you has become something I treasure.

Thank you for giving me the chance to know you better.

I don't know what tomorrow will bring...

But I'll continue showing you that my feelings are genuine.

I hope this little surprise makes you smile.

Love,

JB ❤️`;

let index = 0;
let typingStarted = false;

const noteText = `The pictures above were created with AI.

Not because I wanted to pretend they're real,
but because I wanted to imagine what it would be like
to finally have a picture with you.

I know they're only edits.

The real memories we'll make together someday
will always be worth so much more.

Hopefully, when we finally meet,
we can recreate every single one of them together.

Until then...

I'll keep looking forward to that day.

❤️

— Jan`;

const endingText = `Monteza,

Thank you for allowing me to become part of your life.

Every conversation,

every game,

every late-night call,

every laugh,

and every memory we've made

has become something I truly treasure.

I know this website isn't perfect,

but every line of code was written with you in mind.

Thank you for trusting me,

for making me smile,

and for being the wonderful person you are.

I hope this is only the beginning of all the memories we'll create together.

With all my love,

Jan Barron

❤️`;

function typeText(element, text, speed = 16) {
    element.innerHTML = "";
    element.classList.add("revealed");

    let position = 0;

    function type() {
        if (position < text.length) {
            const char = text[position];
            element.innerHTML += char === "\n" ? "<br>" : char;
            position++;
            setTimeout(type, speed);
        }
    }

    type();
}

function setupRevealText() {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const element = entry.target;

            if (element.id === "note-text") {
                typeText(element, noteText, 12);
            } else if (element.id === "ending-text") {
                typeText(element, endingText, 12);
            }

            obs.unobserve(element);
        });
    }, { threshold: 0.4 });

    const noteEl = document.getElementById("note-text");
    const endingEl = document.getElementById("ending-text");
    if (noteEl) observer.observe(noteEl);
    if (endingEl) observer.observe(endingEl);
}

function startTyping() {
    if (typingStarted) return;
    typingStarted = true;

    let area = document.getElementById("typing");

    function type() {
        if (index < text.length) {
            area.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, 35);
        }
    }

    type();
}

// Timer
function startTimer() {

    const start = new Date("June 28, 2026 00:00:00");

    function update() {

        const now = new Date();

        const diff = now - start;

        if (diff < 0) return;

        const days = Math.floor(diff / 86400000);

        const hours = Math.floor(diff % 86400000 / 3600000);

        const minutes = Math.floor(diff % 3600000 / 60000);

        const seconds = Math.floor(diff % 60000 / 1000);

        document.getElementById("days").innerHTML = days;
        document.getElementById("hours").innerHTML = hours;
        document.getElementById("minutes").innerHTML = minutes;
        document.getElementById("seconds").innerHTML = seconds;

    }

    update();

    setInterval(update, 1000);

}

// Floating Hearts
function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.className = "heart";

        const hearts = ["💗","💖","💕","❤️","🌸","🎀"];

        heart.innerHTML = hearts[Math.floor(Math.random()*hearts.length)];

        heart.style.left = Math.random()*100+"vw";

        heart.style.animationDuration = 4+Math.random()*4+"s";

        heart.style.fontSize = 20+Math.random()*20+"px";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },8000);

    },350);

}

// Surprise
function surprise(){

document.getElementById("message").innerHTML=`

💖

Monteza,

I know we're not officially together yet...

but every day that I get to talk with you makes me happy.

Thank you for your time,

your kindness,

your patience,

and for letting me court you.

I'll continue showing you that you're someone very special to me.

No matter how long it takes...

I'll always be sincere with you.

❤️

- Jan

`;

document.getElementById("message").scrollIntoView({
behavior:"smooth"
});

}

// Press Enter
document.addEventListener("keypress",function(e){

if(e.key==="Enter"){

checkPassword();

}

});// ================= MUSIC =================

const music = new Audio("assets/music.mp3");

music.loop = true;
music.volume = 1;

function playMusic(){

    music.play().catch(err=>{
        console.log(err);
    });

}

function pauseMusic(){

    music.pause();

}

function createFlowerBurst(event) {
    const button = event.target.closest("button");
    if (!button) return;

    const burst = document.createElement("div");
    burst.className = "flower-burst";

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    burst.style.left = `${x}px`;
    burst.style.top = `${y}px`;

    const flowers = ["🌹", "🌸", "🪻", "🌼"];

    for (let i = 0; i < 28; i++) {
        const petal = document.createElement("span");
        petal.className = "flower-particle";
        petal.textContent = flowers[i % flowers.length];

        petal.style.left = `${Math.random() * 30 - 15}px`;
        petal.style.top = `${Math.random() * 30 - 15}px`;
        petal.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 420}px`);
        petal.style.setProperty("--drift-y", `${120 + Math.random() * 260}px`);
        petal.style.setProperty("--rotate", `${Math.random() * 1080 - 540}deg`);
        petal.style.animationDuration = `${2 + Math.random() * 1.2}s`;
        petal.style.animationDelay = `${Math.random() * 0.1}s`;

        burst.appendChild(petal);
    }

    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 3200);
}

document.addEventListener("click", (event) => {
    if (event.target.closest("button")) {
        createFlowerBurst(event);
    }
});
