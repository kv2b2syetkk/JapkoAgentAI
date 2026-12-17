
const input = document.getElementById("userInput");
const sendButton = document.querySelector("button[onclick='sendMessage()']");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

let lastTopic = null;

const slang = {
    peak: "PEAK! ABSOLUTE CINEMA. 🔥",
    tuff: "THAT'S TUFF! 💯",
    cool: "That's actually cool! 😎",
    fire: "STRAIGHT FIRE! 🔥",
    w: "MASSIVE W! 🏆",
    goated: "GOATED! 🐐",
    mid: "A little mid, not gonna lie. 😭",
    cooked: "WE'RE COOKED. 💀",
    insane: "THAT'S INSANE! 🔥",
    based: "BASED! 💯",
    awesome: "That's awesome! ✨",
    sick: "THAT'S SICK! 🔥",
    crazy: "ABSOLUTELY CRAZY. 🤯",
    real: "REAL. 💯",
    ez: "EZZZZ! 🏆",
    gg: "GG! WELL PLAYED! 🎮",
    lol: "LOL 😭",
    bruh: "BRUHHH 💀",
    rip: "RIP. 😔",
    nice: "NICE! ✨",
    perfect: "PERFECT! 💯",
    beautiful: "BEAUTIFUL! ✨",
    amazing: "AMAZING! 🔥"
};

const topics = [
{
keys:["move trigger","move"],
name:"Move Trigger",
answer:"The Move Trigger moves selected groups. You can control X and Y movement, duration, easing, and target groups."
},
{
keys:["rotate trigger","rotate"],
name:"Rotate Trigger",
answer:"The Rotate Trigger rotates selected groups around a center point. You can set the angle, duration, direction, and easing."
},
{
keys:["scale trigger","scale"],
name:"Scale Trigger",
answer:"The Scale Trigger changes the size of selected groups. You can adjust X scale, Y scale, duration, and easing."
},
{
keys:["alpha trigger","alpha"],
name:"Alpha Trigger",
answer:"The Alpha Trigger changes the opacity of objects. Set the target opacity and duration to create fade effects."
},
{
keys:["toggle trigger","toggle"],
name:"Toggle Trigger",
answer:"The Toggle Trigger enables or disables objects belonging to selected groups."
},
{
keys:["spawn trigger","spawn"],
name:"Spawn Trigger",
answer:"The Spawn Trigger activates other triggers. It is useful for chained effects and complex sequences."
},
{
keys:["stop trigger","stop"],
name:"Stop Trigger",
answer:"The Stop Trigger stops selected groups or trigger-related actions."
},
{
keys:["pulse trigger","pulse"],
name:"Pulse Trigger",
answer:"The Pulse Trigger creates a temporary color pulse. You can customize the color, fade in, hold, and fade out."
},
{
keys:["color trigger","color"],
name:"Color Trigger",
answer:"The Color Trigger changes object colors. You can choose a color channel, blending, duration, and target color."
},
{
keys:["follow player trigger","follow player"],
name:"Follow Player Trigger",
answer:"The Follow Player Trigger makes selected objects follow the player. You can adjust the X and Y following behavior."
},
{
keys:["follow trigger","follow"],
name:"Follow Trigger",
answer:"The Follow Trigger makes one group follow another group with adjustable movement and duration."
},
{
keys:["shake trigger","shake"],
name:"Shake Trigger",
answer:"The Shake Trigger creates camera or object shaking effects. Adjust strength, duration, and frequency."
},
{
keys:["animate trigger","animate"],
name:"Animate Trigger",
answer:"The Animate Trigger plays animations on supported objects and groups."
},
{
keys:["touch trigger","touch"],
name:"Touch Trigger",
answer:"The Touch Trigger activates when the player touches a configured object. It can be used for interactive effects."
},
{
keys:["collision trigger","collision"],
name:"Collision Trigger",
answer:"The Collision Trigger detects collisions between configured groups and can activate other effects."
},
{
keys:["count trigger","count"],
name:"Count Trigger",
answer:"The Count Trigger checks the number of items or objects matching its conditions."
},
{
keys:["pickup trigger","pickup"],
name:"Pickup Trigger",
answer:"The Pickup Trigger allows objects or items to be collected and used in level logic."
},
{
keys:["instant count trigger","instant count"],
name:"Instant Count Trigger",
answer:"The Instant Count Trigger checks a count immediately instead of waiting for a delayed check."
},
{
keys:["item edit trigger","item edit"],
name:"Item Edit Trigger",
answer:"The Item Edit Trigger changes item values used by other triggers and level logic."
},
{
keys:["camera trigger","camera"],
name:"Camera Trigger",
answer:"Camera triggers control camera behavior, including movement and other camera effects."
},
{
keys:["zoom trigger","zoom"],
name:"Zoom Trigger",
answer:"The Zoom Trigger changes the camera zoom level. You can create smooth zoom-ins and zoom-outs."
},
{
keys:["offset trigger","offset"],
name:"Offset Trigger",
answer:"The Offset Trigger changes the camera offset to adjust what part of the level is visible."
},
{
keys:["static trigger","static"],
name:"Static Trigger",
answer:"The Static Camera Trigger helps keep the camera in a fixed position or control its movement."
},
{
keys:["song trigger","song"],
name:"Song Trigger",
answer:"The Song Trigger controls music playback and song-related behavior in a level."
},
{
keys:["sfx trigger","sfx"],
name:"SFX Trigger",
answer:"The SFX Trigger plays sound effects. You can configure the sound and its playback settings."
},
{
keys:["time trigger","time"],
name:"Time Trigger",
answer:"The Time Trigger is used for time-based level logic and effects."
},
{
keys:["event trigger","event"],
name:"Event Trigger",
answer:"The Event Trigger works with events to activate actions when configured conditions are met."
},
{
keys:["random trigger","random"],
name:"Random Trigger",
answer:"The Random Trigger selects between possible outcomes, making gameplay or effects less predictable."
},
{
keys:["sequence trigger","sequence"],
name:"Sequence Trigger",
answer:"The Sequence Trigger runs configured actions in a particular order."
},
{
keys:["advanced follow trigger","advanced follow"],
name:"Advanced Follow Trigger",
answer:"The Advanced Follow Trigger provides more detailed control over how objects follow a target."
},
{
keys:["gradient trigger","gradient"],
name:"Gradient Trigger",
answer:"The Gradient Trigger creates color gradients between configured colors and positions."
},
{
keys:["shader trigger","shader"],
name:"Shader Trigger",
answer:"Shader effects change the visual appearance of the level. Available effects depend on the game version."
},
{
keys:["gameplay","gameplay ideas"],
name:"Gameplay",
answer:"Good gameplay should feel consistent, readable, and synced with the music. Avoid unfair transitions and random difficulty spikes."
},
{
keys:["decoration","decorating","deco"],
name:"Decoration",
answer:"Good decoration uses a consistent color palette, clear shapes, readable structures, and effects that support the song."
},
{
keys:["glow","glow effect"],
name:"Glow",
answer:"Glow can add depth and atmosphere. Use different glow intensities to separate foreground and background objects."
},
{
keys:["wave"],
name:"Wave",
answer:"Wave gameplay requires precise diagonal movement. Good wave sections use readable corridors and consistent spacing."
},
{
keys:["ship"],
name:"Ship",
answer:"Ship gameplay is based on controlling vertical movement. Vary corridor sizes carefully to create interesting difficulty."
},
{
keys:["cube"],
name:"Cube",
answer:"Cube gameplay uses jumps, orbs, pads, and timing. Syncing jumps with the music can make a section feel satisfying."
},
{
keys:["robot"],
name:"Robot",
answer:"Robot gameplay allows variable jump heights. Use this to create interesting timing challenges."
},
{
keys:["spider"],
name:"Spider",
answer:"Spider gameplay switches between surfaces instantly. Clear transitions are important for readable gameplay."
},
{
keys:["ball"],
name:"Ball",
answer:"Ball gameplay changes gravity when activated. Alternate gravity sections can create interesting patterns."
},
{
keys:["ufo"],
name:"UFO",
answer:"UFO gameplay uses repeated taps to control jumps. Rhythm and spacing are important."
},
{
keys:["swing"],
name:"Swing",
answer:"Swing gameplay changes direction with input. Keep the movement readable and make transitions feel fair."
},
{
keys:["dual"],
name:"Dual",
answer:"Dual gameplay controls two players at once. Make sure both paths are understandable and balanced."
},
{
keys:["music","song sync","sync"],
name:"Music Sync",
answer:"Sync objects, pulses, transitions, and gameplay actions with important beats in the song."
},
{
keys:["demon difficulties","demon difficulty","easy demon","medium demon","hard demon","insane demon","extreme demon"],
name:"Demon Difficulties",
answer:"Geometry Dash Demon difficulties are Easy Demon, Medium Demon, Hard Demon, Insane Demon, and Extreme Demon."
},
{
keys:["rating","rateworthy"],
name:"Level Rating",
answer:"A rateworthy level usually needs polished gameplay, strong decoration, originality, and overall consistency."
},
{
keys:["feature","featured"],
name:"Feature",
answer:"A Featured level receives a higher creator rating than a standard rated level."
},
{
keys:["epic"],
name:"Epic",
answer:"Epic is a higher level rating given to levels with particularly strong overall quality."
},
{
keys:["legendary"],
name:"Legendary",
answer:"Legendary is a special high rating for exceptional levels."
},
{
keys:["mythic"],
name:"Mythic",
answer:"Mythic is an extremely prestigious level rating."
},
{
keys:["level ideas","ideas"],
name:"Level Ideas",
answer:"Try building a level around a clear theme, a strong song, and a visual identity. Make every section feel connected."
},
{
keys:["editor"],
name:"Level Editor",
answer:"The Geometry Dash editor lets you build gameplay, decoration, triggers, and effects. Groups and color channels help organize complex levels."
},
{
keys:["background"],
name:"Background",
answer:"A good background adds atmosphere without making gameplay difficult to see."
},
{
keys:["block design","blocks"],
name:"Block Design",
answer:"Block design should match the level theme. Use consistent outlines, shading, and details."
},
{
keys:["pointercrate"],
name:"Pointercrate",
answer:"Pointercrate is known for hosting the Geometry Dash Demon List and related rankings."
},
{
keys:["demonlist","demon list"],
name:"Demonlist",
answer:"A Demonlist ranks difficult Geometry Dash levels based on its own rules and verification systems."
},
{
keys:["verification","verify"],
name:"Verification",
answer:"Verification means completing a level to prove that it is possible. The verifier's completion is an important part of a level's release."
},
{
keys:["practice mode","practice"],
name:"Practice Mode",
answer:"Practice Mode lets you place checkpoints and learn difficult sections of a level."
},
{
keys:["speed portal","speed portals"],
name:"Speed Portals",
answer:"Speed portals change the player's speed. They can be used to create different gameplay rhythms."
},
{
keys:["orbs"],
name:"Orbs",
answer:"Orbs are activated by player input and can change jumps or movement. Different orb colors have different effects."
},
{
keys:["portals"],
name:"Portals",
answer:"Portals can change game mode, gravity, speed, size, and other gameplay properties."
},
{
keys:["creator points"],
name:"Creator Points",
answer:"Creator Points are awarded to creators for eligible rated levels and other qualifying achievements."
},
{
keys:["platformer"],
name:"Platformer",
answer:"Platformer mode allows free movement through a level rather than the classic automatic forward movement."
},
{
keys:["spikes"],
name:"Spikes",
answer:"Spikes are basic hazards. Their placement should be fair and clearly visible."
},
{
keys:["color channels","channels"],
name:"Color Channels",
answer:"Color channels let you control colors across multiple objects. They make it easier to create consistent palettes and animated color effects."
},
{
keys:["easing"],
name:"Easing",
answer:"Easing controls how an animation changes speed over time. Examples include Ease In, Ease Out, and Ease In Out."
}
];

function normalize(text) {
    return text.toLowerCase()
        .replace(/[’']/g, "")
        .replace(/[^a-z0-9\s-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = sender === "user" ? "user-message" : "bot-message";
    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
}

function findTopic(text) {
    const clean = normalize(text);

    return topics
        .flatMap(topic => topic.keys.map(key => ({topic, key})))
        .sort((a, b) => b.key.length - a.key.length)
        .find(item => {
            const escaped = item.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            return new RegExp("(^|\\s)" + escaped + "($|\\s)").test(clean);
        })?.topic;
}

function getAnswer(text) {
    const clean = normalize(text);

    if (slang[clean]) {
        return slang[clean];
    }

    for (const [word, answer] of Object.entries(slang)) {
        if (word.length > 1 && new RegExp("(^|\\s)" + word + "($|\\s)").test(clean)) {
            return answer;
        }
    }

    if (/^(hi|hello|hey|yo|sup)$/.test(clean)) {
        return "Hey! Welcome to JapkoAI. What do you need help with? ✨";
    }

    if (/^(thanks|thank you|thx)$/.test(clean)) {
        return "You're welcome! Happy creating! ✨";
    }

    if (/^(bye|goodbye|cya)$/.test(clean)) {
        return "See you later! Keep creating! 👋";
    }

    if (/^(yes|yeah|yep|sure|okay|ok)$/.test(clean)) {
        return "Got it! Tell me a little more so I can help.";
    }

    if (/^(no|nope|nah)$/.test(clean)) {
        return "No problem. What would you like to change?";
    }

    if (clean.includes("who are you")) {
        return "I'm JapkoAI, a Geometry Dash assistant made for level creators. 🎮";
    }

    if (clean.includes("what can you do") || clean.includes("help")) {
        return "I can explain Geometry Dash triggers, gameplay, decoration, level building, and Demonlist topics. Ask me about a specific subject!";
    }

    if (clean.includes("how are you")) {
        return "I'm running perfectly. Ready to help with Geometry Dash! 🤖";
    }

    const topic = findTopic(clean);

    if (topic) {
        lastTopic = topic;
        return topic.answer;
    }

    if (lastTopic) {
        return "Are you asking about " + lastTopic.name + "? Give me a little more detail.";
    }

    return "I don't have a clear answer for that yet. Try asking about a Geometry Dash trigger, gameplay, decoration, or level building.";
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

if (sendButton) {
    sendButton.addEventListener("click", sendMessage);
}

if (input) {
    input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });
}

console.log("JapkoAI loaded!");
console.log("Topics:", topics.length);
console.log("Slang responses:", Object.keys(slang).length);
