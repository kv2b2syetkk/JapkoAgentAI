
const input = document.getElementById("userInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

let lastCategory = null;

const categories = [
{
name: "Level Building",
keywords: ["building", "build", "create level", "make level", "level building"],
description: "Level Building",
answers: [
"Start with a clear concept and choose a song that matches your idea. Build the gameplay first, then decorate it.",
"Try planning your level in sections. Give every section its own identity while keeping the whole level consistent.",
"Good level building requires planning, readable gameplay, and a consistent visual style."
]
},
{
name: "Level Decoration",
keywords: ["decoration", "decorate", "deco", "decorating"],
description: "Level Decoration",
answers: [
"Use a consistent color palette, different layers, glow, and carefully placed details.",
"Try combining simple block structures with atmospheric backgrounds and lighting effects.",
"Decoration should make the level look better without making the gameplay difficult to see."
]
},
{
name: "Gameplay Design",
keywords: ["gameplay", "gp", "gameplay design"],
description: "Gameplay Design",
answers: [
"Good gameplay should feel smooth, fair, and synchronized with the music.",
"Use different gameplay patterns to keep the level interesting. Avoid repeating the same idea too often.",
"Make sure every transition is readable and every obstacle is possible to understand."
]
},
{
name: "Level Beating Suggestions",
keywords: ["beating", "beat level", "how to beat", "beating levels", "level beating"],
description: "Level Beating Suggestions",
answers: [
"Practice difficult sections separately before attempting the entire level.",
"Use practice mode to identify which parts cause the most trouble. Focus on improving consistency.",
"Learn the timing of difficult transitions and try to keep your attempts consistent."
]
},
{
name: "Level Verification",
keywords: ["verification", "verify", "verifying", "verifier"],
description: "Level Verification",
answers: [
"Verification is the process of completing a level to prove that it is possible.",
"Before verification, make sure the level has been tested and that no impossible sections remain.",
"Consistent practice and understanding the level's hardest parts are important for verification."
]
},
{
name: "Trigger Guide",
keywords: ["trigger", "triggers", "trigger guide"],
description: "Trigger Guide",
answers: [
"Geometry Dash has many triggers, including Move, Rotate, Scale, Alpha, Toggle, Spawn, Stop, Color, Pulse, Follow, and more.",
"Triggers control animations, colors, object movement, camera effects, and gameplay interactions.",
"Choose a trigger based on the effect you want to create. For example, use Move for movement and Alpha for opacity."
]
},
{
name: "Color Design",
keywords: ["color", "colors", "colour", "palette", "color design"],
description: "Color Design",
answers: [
"Try using two main colors and one accent color. This makes the level look more consistent.",
"Use contrasting colors to separate gameplay objects from the background.",
"Color channels are useful for controlling multiple objects and creating animated color effects."
]
},
{
name: "Song Suggestions",
keywords: ["song", "music", "songs", "music sync", "song suggestions"],
description: "Song Suggestions",
answers: [
"Choose a song with a clear rhythm and interesting sections that can inspire different gameplay ideas.",
"Listen to the song several times and mark its important beats before building the level.",
"Try matching gameplay transitions and decoration effects to the music."
]
},
{
name: "Difficulty Suggestions",
keywords: ["difficulty", "easy demon", "medium demon", "hard demon", "insane demon", "extreme demon"],
description: "Difficulty Suggestions",
answers: [
"Geometry Dash Demon difficulties are Easy Demon, Medium Demon, Hard Demon, Insane Demon, and Extreme Demon.",
"Choose a difficulty based on the actual gameplay rather than the decoration or level length.",
"Test your level carefully and compare its difficulty with other levels in the same category."
]
},
{
name: "Demonlist Guide",
keywords: ["demonlist", "demon list", "pointercrate", "top demon"],
description: "Demonlist Guide",
answers: [
"Pointercrate is known for maintaining a major Geometry Dash Demon List.",
"Demonlist placements are based on the list's ranking rules and player records.",
"Always check the current list for up-to-date placements."
]
},
{
name: "Editor Tutorials",
keywords: ["editor", "editor tutorial", "how to use editor"],
description: "Editor Tutorials",
answers: [
"Start by learning object placement, groups, color channels, and basic triggers.",
"Groups allow you to control multiple objects with the same trigger.",
"Build a small test level to experiment with editor features before using them in a large project."
]
},
{
name: "Performance Optimization",
keywords: ["optimization", "optimize", "fps", "lag", "performance"],
description: "Performance Optimization",
answers: [
"Reduce unnecessary objects and avoid excessive visual effects when optimizing a level.",
"Use groups and reusable designs to keep your editor organized.",
"Test your level on different devices when possible."
]
},
{
name: "Gameplay Modes",
keywords: ["game modes", "gamemodes", "cube", "ship", "wave", "robot", "spider", "ball", "ufo", "swing"],
description: "Gameplay Modes",
answers: [
"Geometry Dash includes Cube, Ship, Ball, UFO, Wave, Robot, Spider, and Swing gameplay modes.",
"Each mode has different movement mechanics. Try combining them to create varied gameplay.",
"Make transitions between game modes clear and give players enough time to understand the new movement."
]
},
{
name: "Creator Tips",
keywords: ["creator tips", "creator", "improve creating", "improve as creator"],
description: "Creator Tips",
answers: [
"Study levels you admire and identify what makes their gameplay and decoration work.",
"Ask other creators for feedback and improve your weakest sections.",
"Practice building regularly and experiment with new techniques."
]
},
{
name: "Level Ideas",
keywords: ["level ideas", "ideas", "theme", "concept", "inspiration"],
description: "Level Ideas",
answers: [
"Try a futuristic city, a mysterious forest, an underwater world, or a space adventure.",
"Build your level around a specific atmosphere and let the music guide its visual identity.",
"An original concept can make your level memorable. Start with one strong idea and develop it."
]
}
];

const slang = {
"peak": "PEAK! ABSOLUTE CINEMA! 🔥",
"tuff": "THAT'S TUFF! 💯",
"cool": "That's actually cool! 😎",
"fire": "STRAIGHT FIRE! 🔥",
"goated": "GOATED! 🐐",
"mid": "A little mid, not gonna lie. 😭",
"cooked": "WE'RE COOKED. 💀",
"insane": "THAT'S INSANE! 🤯",
"based": "BASED! 💯",
"awesome": "THAT'S AWESOME! ✨",
"sick": "THAT'S SICK! 🔥",
"crazy": "ABSOLUTELY CRAZY! 🤯",
"real": "REAL. 💯",
"gg": "GG! WELL PLAYED! 🏆",
"lol": "LOL 😭",
"bruh": "BRUHHH 💀",
"nice": "NICE! ✨",
"perfect": "PERFECT! 💯",
"w": "MASSIVE W! 🏆"
};

function normalize(text) {
    return text.toLowerCase()
        .replace(/[’']/g, "")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = sender === "user"
        ? "user-message"
        : "bot-message";

    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
}

function findCategory(text) {
    const clean = normalize(text);

    for (const category of categories) {
        for (const keyword of category.keywords) {
            const key = normalize(keyword);
            const regex = new RegExp(
                "(^|\\s)" + key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(\\s|$)"
            );

            if (regex.test(clean)) {
                return category;
            }
        }
    }

    return null;
}

function randomAnswer(category) {
    const answers = category.answers;
    return answers[Math.floor(Math.random() * answers.length)];
}

function getAnswer(text) {
    const clean = normalize(text);

    if (slang[clean]) {
        return slang[clean];
    }

    for (const word in slang) {
        if (word.length > 1 &&
            new RegExp("(^|\\s)" + word + "(\\s|$)").test(clean)) {
            return slang[word];
        }
    }

    if (/^(hi|hello|hey|yo|sup)$/.test(clean)) {
        return "Hey! Welcome to JapkoAI! What are we creating today? 🎮";
    }

    if (/^(thanks|thank you|thx)$/.test(clean)) {
        return "You're welcome! Happy creating! ✨";
    }

    if (/^(bye|goodbye|cya)$/.test(clean)) {
        return "See you later! Keep creating! 👋";
    }

    if (/^(yes|yeah|yep|sure|okay|ok)$/.test(clean)) {
        return "Got it! Let's continue. What would you like to know?";
    }

    if (/^(no|nope|nah)$/.test(clean)) {
        return "No problem! Let's try something different.";
    }

    if (clean.includes("who are you")) {
        return "I'm JapkoAI, a Geometry Dash assistant designed to help creators and players! 🤖";
    }

    if (clean.includes("what can you do") || clean === "help") {
        return "I can help with level building, decoration, gameplay, triggers, level beating tips, music, and much more!";
    }

    const category = findCategory(clean);

    if (category) {
        lastCategory = category;
        return randomAnswer(category);
    }

    if (lastCategory) {
        return "Are you asking about " + lastCategory.name + "? Please give me a little more detail.";
    }

    return "I don't know that topic yet. Try asking about one of my Geometry Dash categories! 🎮";
}

function sendMessage() {
    const text = input.value.trim();

    if (!text) return;

    if (welcome) {
        welcome.style.display = "none";
    }

    addMessage(text, "user");
    input.value = "";

    const answer = getAnswer(text);

    setTimeout(() => {
        addMessage(answer, "bot");
    }, 250);
}

function useSuggestion(text) {
    input.value = text;
    sendMessage();
}

console.log("JapkoAI loaded!");
console.log("Categories:", categories.length);
