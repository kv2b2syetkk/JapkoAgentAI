
const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

let lastTopic = null;
let lastQuestion = null;

const topics = [
{
name: "decoration",
keys: ["deco", "decoration", "decorating", "art style", "visuals"],
answer: "Good decoration needs consistency. Choose a color palette, use detailed structures, add glow carefully and make sure every object fits the level's theme."
},
{
name: "glow",
keys: ["glow", "glowing", "neon"],
answer: "Glow can make a level look much better. Use several layers with different opacity values, but avoid excessive brightness."
},
{
name: "gameplay",
keys: ["gameplay", "gp", "playing"],
answer: "Good gameplay should be readable, consistent and synchronized with the music. Avoid unfair transitions and unnecessary difficulty spikes."
},
{
name: "wave",
keys: ["wave"],
answer: "Wave gameplay should have readable corridors and smooth transitions. Try combining different corridor sizes to create variety."
},
{
name: "ship",
keys: ["ship", "spaceship"],
answer: "Ship gameplay requires good control and balanced movement. Avoid sudden changes that make the level unnecessarily frustrating."
},
{
name: "cube",
keys: ["cube"],
answer: "Cube gameplay is a great way to create interesting timings, jumps and transitions. Focus on rhythm and readability."
},
{
name: "robot",
keys: ["robot"],
answer: "Robot gameplay can use different jump heights to create interesting challenges. Make sure the required jumps are readable."
},
{
name: "spider",
keys: ["spider"],
answer: "Spider gameplay works well with quick direction changes. Use clear structures so players can understand where they will teleport."
},
{
name: "ball",
keys: ["ball"],
answer: "Ball gameplay is based on gravity switching. Try using different platforms and gravity transitions to create variety."
},
{
name: "ufo",
keys: ["ufo"],
answer: "UFO gameplay is all about controlling your jumps. Good spacing and consistent timing make it much more enjoyable."
},
{
name: "triggers",
keys: ["trigger", "triggers"],
answer: "Triggers make levels dynamic. Important ones include Move, Rotate, Pulse, Alpha, Toggle, Spawn and Follow."
},
{
name: "move trigger",
keys: ["move trigger"],
answer: "Move triggers let you move objects during gameplay. Experiment with easing and duration to create smooth animations."
},
{
name: "pulse trigger",
keys: ["pulse trigger", "pulse"],
answer: "Pulse triggers change object colors temporarily. They are useful for syncing effects with music."
},
{
name: "alpha trigger",
keys: ["alpha trigger", "alpha"],
answer: "Alpha triggers control object transparency. They are useful for fading objects in and out."
},
{
name: "toggle trigger",
keys: ["toggle trigger", "toggle"],
answer: "Toggle triggers enable or disable groups of objects. They are useful for creating disappearing structures."
},
{
name: "spawn trigger",
keys: ["spawn trigger", "spawn"],
answer: "Spawn triggers activate other triggers through spawn groups. They help organize complicated sequences."
},
{
name: "camera",
keys: ["camera", "zoom", "offset"],
answer: "Camera controls can make a level feel more cinematic. Use smooth movements and avoid making gameplay difficult to follow."
},
{
name: "editor",
keys: ["editor", "level editor", "building"],
answer: "The Geometry Dash editor offers many tools for building levels. Organize objects into groups and use layers to keep your work manageable."
},
{
name: "groups",
keys: ["group", "groups", "group id"],
answer: "Group IDs allow you to control objects together. Give groups clear purposes to make complicated levels easier to manage."
},
{
name: "colors",
keys: ["color", "colors", "colour", "palette"],
answer: "A consistent color palette makes a level look professional. Try choosing two main colors and a few supporting shades."
},
{
name: "background",
keys: ["background", "bg"],
answer: "A good background adds atmosphere without distracting from gameplay. Use depth, gradients and subtle movement."
},
{
name: "block design",
keys: ["block design", "blocks", "block deco"],
answer: "Good block design uses consistent shapes, outlines and details. Make sure the structures fit the overall art style."
},
{
name: "3d effects",
keys: ["3d", "depth", "perspective"],
answer: "You can create a sense of depth using layered structures, shadows, perspective and different object sizes."
},
{
name: "music",
keys: ["music", "song", "songs"],
answer: "Choose music that matches your level's atmosphere. Strong beats are excellent places for transitions and visual effects."
},
{
name: "sync",
keys: ["sync", "synchronization", "synchronisation"],
answer: "Good sync connects gameplay and decoration to the music. Focus on important beats rather than adding effects everywhere."
},
{
name: "difficulty",
keys: ["difficulty", "hard", "easy", "insane"],
answer: "Difficulty depends on timings, consistency, precision and gameplay complexity. Test your level with multiple players."
},
{
name: "demons",
keys: ["demon", "demons"],
answer: "Geometry Dash has five Demon difficulties: Easy Demon, Medium Demon, Hard Demon, Insane Demon and Extreme Demon."
},
{
name: "extreme demon",
keys: ["extreme demon", "extreme"],
answer: "Extreme Demons are the highest official Demon difficulty. They usually require advanced skill, precision and consistency."
},
{
name: "easy demon",
keys: ["easy demon"],
answer: "Easy Demons are the lowest Demon difficulty. They are often a good starting point for players entering Demon difficulty."
},
{
name: "medium demon",
keys: ["medium demon"],
answer: "Medium Demons are more demanding than Easy Demons and often require better consistency and timing."
},
{
name: "hard demon",
keys: ["hard demon"],
answer: "Hard Demons require stronger control and more practice. Consistent gameplay is especially important."
},
{
name: "insane demon",
keys: ["insane demon"],
answer: "Insane Demons are a challenging difficulty that usually demands advanced gameplay skills."
},
{
name: "rating",
keys: ["rate", "rating", "rated", "star rate"],
answer: "Level ratings depend on quality, originality, gameplay, decoration and overall presentation. A polished level is more likely to impress players."
},
{
name: "feature",
keys: ["feature", "featured"],
answer: "Featured levels are recognized for their quality and presentation. Focus on originality, polish and strong gameplay."
},
{
name: "epic",
keys: ["epic", "epic rate"],
answer: "Epic is a higher rating tier. It recognizes levels with particularly strong overall quality."
},
{
name: "legendary",
keys: ["legendary"],
answer: "Legendary is a very high rating tier in Geometry Dash. It recognizes exceptional levels."
},
{
name: "mythic",
keys: ["mythic"],
answer: "Mythic is an extremely prestigious rating tier reserved for outstanding levels."
},
{
name: "verification",
keys: ["verify", "verification", "verifier"],
answer: "Verification proves that a level can be completed legitimately. The verifier should provide credible proof of completion."
},
{
name: "practice mode",
keys: ["practice", "practice mode"],
answer: "Practice Mode lets players learn a level by placing checkpoints. It is useful for understanding difficult sections."
},
{
name: "platformer",
keys: ["platformer", "platformer mode"],
answer: "Platformer levels allow players to move freely rather than following the traditional automatic scrolling gameplay."
},
{
name: "swing",
keys: ["swing", "swingcopter"],
answer: "Swing gameplay alternates between two movement directions. Good spacing and readable obstacles are important."
},
{
name: "dual",
keys: ["dual", "duals"],
answer: "Dual gameplay controls two icons simultaneously. Make sure both paths are understandable and fair."
},
{
name: "speed",
keys: ["speed", "speed portal"],
answer: "Speed portals change the movement speed. Use them carefully so transitions feel natural."
},
{
name: "portals",
keys: ["portal", "portals"],
answer: "Portals change gamemodes, gravity or speed. Make sure players can understand what happens after entering one."
},
{
name: "orbs",
keys: ["orb", "orbs"],
answer: "Orbs allow players to perform additional actions while jumping. Their placement is important for readable gameplay."
},
{
name: "spikes",
keys: ["spike", "spikes"],
answer: "Spikes are basic obstacles, but their placement can create interesting timings and patterns."
},
{
name: "level ideas",
keys: ["idea", "ideas", "level concept", "concept"],
answer: "Level idea: create an abandoned futuristic city where machines slowly activate as the music builds up."
},
{
name: "japkoteam",
keys: ["japkoteam", "japko team"],
answer: "JapkoTeam is a Geometry Dash building team. Keep creating and improving your levels! 🍎"
},
{
name: "pointercrate",
keys: ["pointercrate", "pointercrate demonlist"],
answer: "Pointercrate is known for its Geometry Dash Demonlist, which tracks some of the hardest levels in the game."
},
{
name: "demonlist",
keys: ["demonlist", "demon list"],
answer: "A Demonlist ranks difficult Geometry Dash levels according to its own rules and verification requirements."
},
{
name: "creator points",
keys: ["creator points", "cp"],
answer: "Creator Points are awarded to creators for certain rated levels. They are an important part of the creator community."
}
];

const questionTemplates = [
"What is {topic}?",
"Can you explain {topic}?",
"How does {topic} work?",
"Tell me about {topic}.",
"How can I improve my {topic}?",
"What should I know about {topic}?",
"Do you have any tips for {topic}?",
"Is {topic} important?",
"How do I use {topic}?",
"Give me advice about {topic}."
];

const database = [];

topics.forEach(topic => {
    questionTemplates.forEach(template => {
        database.push({
            question: template.replaceAll("{topic}", topic.name),
            answer: topic.answer,
            topic: topic.name
        });
    });
});

function random(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function findTopic(text) {
    const lower = text.toLowerCase();

    for (const topic of topics) {
        if (topic.keys.some(key => lower.includes(key))) {
            return topic;
        }
    }

    return null;
}

function getAnswer(text) {
    const lower = text.toLowerCase().trim();

    if (/^(hi|hello|hey|hiya|sup)[!. ]*$/i.test(lower)) {
        return "Hi! I'm JapkoAI, your Geometry Dash assistant! 🍎";
    }

    if (/^(who are you|what are you|who made you)[?.! ]*$/i.test(lower)) {
        return "I'm JapkoAI, a Geometry Dash assistant created by JapkoTeam! 🍎";
    }

    if (/^(yes|yeah|yep|sure|okay|ok|no|nope|nah)[!. ]*$/i.test(lower)) {
        if (lastTopic) {
            if (["yes", "yeah", "yep", "sure", "okay", "ok"].includes(lower.replace(/[!. ]/g, ""))) {
                return "Got it! Let's continue discussing " + lastTopic.name + ". " + lastTopic.answer;
            }

            return "No problem! We can move on to another Geometry Dash topic.";
        }

        return "Got it! What would you like to discuss about Geometry Dash?";
    }

    if (lower.includes("thank")) {
        return "You're welcome! Happy building! 🍎";
    }

    if (lower.includes("help")) {
        return "I can discuss decoration, gameplay, triggers, music, demons, rating, the editor and many other Geometry Dash topics!";
    }

    const topic = findTopic(text);

    if (topic) {
        lastTopic = topic;
        lastQuestion = text;
        return topic.answer;
    }

    if (lower.includes("more") && lastTopic) {
        return "Here is another tip about " + lastTopic.name + ": experiment with different approaches, test your results and keep your design consistent.";
    }

    if (lower.includes("why") && lastTopic) {
        return "Because " + lastTopic.name + " affects the overall quality and readability of your Geometry Dash level.";
    }

    return "I'm not sure about that yet! I can help with Geometry Dash decoration, gameplay, triggers, music, demons and level building. 🍎";
}

function addMessage(text, type) {
    const message = document.createElement("div");
    message.className = "message " + type;
    message.textContent = text;

    messages.appendChild(message);

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}

function useSuggestion(text) {
    input.value = text;
    sendMessage();
}

function sendMessage() {
    const text = input.value.trim();

    if (!text || sendButton.disabled) return;

    welcome.style.display = "none";
    addMessage(text, "user");

    input.value = "";
    input.style.height = "auto";
    sendButton.disabled = true;

    setTimeout(() => {
        const answer = getAnswer(text);
        addMessage(answer, "ai");
        sendButton.disabled = false;
        input.focus();
    }, 350);
}

input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
});

console.log("JapkoAI loaded with " + database.length + " question variations.");
