
const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

let lastTopic = null;
let lastQuestion = "";
let lastAnswer = "";

const topics = [
{
name: "Move Trigger",
keys: ["move trigger", "move triggers"],
answer: `MOVE TRIGGER

The Move Trigger moves objects assigned to a specific Target Group ID.

HOW IT WORKS:
It changes the position of selected objects along the X and Y axes. You can move objects horizontally, vertically or in both directions.

MAIN SETTINGS:
• Target Group ID: Selects which objects will move.
• Move X: Controls horizontal movement.
• Move Y: Controls vertical movement.
• Duration: Determines how long the movement takes.
• Easing: Controls acceleration and deceleration.
• Spawn Triggered: Allows activation through a Spawn Trigger.
• Multi Trigger: Allows repeated activation where supported.

EASING:
Easing changes how movement progresses over time. For example, Ease In starts slowly, while Ease Out finishes slowly.

EXAMPLES:
• Moving platforms.
• Animated backgrounds.
• Moving decorations.
• Sliding doors.
• Objects following a visual sequence.

TIPS:
Use different durations and easing settings to create natural animations. Remember that objects need the correct Group ID to be affected.`
},
{
name: "Rotate Trigger",
keys: ["rotate trigger", "rotate triggers", "rotation trigger", "rotate block"],
answer: `ROTATE TRIGGER

The Rotate Trigger rotates objects assigned to a Target Group ID.

HOW IT WORKS:
It rotates selected objects around a center point. The center can be defined using a Center Group ID.

MAIN SETTINGS:
• Target Group ID: Selects the objects to rotate.
• Center Group ID: Defines the center of rotation.
• Degrees: Determines the rotation angle.
• Duration: Controls how long the rotation takes.
• Easing: Changes the rotation's acceleration and deceleration.
• Spawn Triggered: Allows activation through a Spawn Trigger.

ROTATION:
Positive and negative angles can produce rotation in different directions. The rotation amount determines how far the objects turn.

EXAMPLES:
• Rotating gears.
• Spinning decorations.
• Mechanical structures.
• Animated symbols.
• Rotating platforms.

TIPS:
Use a suitable Center Group ID to control the rotation point. Experiment with different angles and durations to create smooth mechanical animations.`
},
{
name: "Alpha Trigger",
keys: ["alpha trigger", "alpha triggers"],
answer: `ALPHA TRIGGER

The Alpha Trigger controls the transparency of objects.

HOW IT WORKS:
It changes the opacity of objects assigned to a Target Group ID. This allows objects to appear, disappear or become partially transparent.

MAIN SETTINGS:
• Target Group ID: Selects which objects are affected.
• Opacity: Sets the final transparency value.
• Duration: Determines how long the transition takes.
• Spawn Triggered: Allows activation through a Spawn Trigger.

OPACITY VALUES:
• 1.00 = Fully visible.
• 0.75 = Mostly visible.
• 0.50 = Half transparent.
• 0.25 = Mostly transparent.
• 0.00 = Fully invisible.

EXAMPLES:
• Fading decorations.
• Disappearing objects.
• Smooth scene transitions.
• Hidden structures.
• Atmospheric effects.

TIPS:
Use different durations to create smooth fades. Remember that making an object invisible does not necessarily disable its collision or gameplay interaction.`
},
{
name: "Stop Trigger",
keys: ["stop trigger", "stop triggers"],
answer: `STOP TRIGGER

The Stop Trigger stops ongoing movement animations affecting a selected group of objects.

HOW IT WORKS:
It targets objects using a Target Group ID and stops their ongoing movement.

MAIN SETTINGS:
• Target Group ID: Selects the group whose movement should stop.
• Spawn Triggered: Allows activation through a Spawn Trigger.

WHAT DOES IT STOP?
It is primarily used to stop movement controlled by Move Trigger animations. It does not automatically disable every other type of trigger or animation.

EXAMPLES:
• Stopping moving platforms.
• Freezing animated decorations.
• Stopping moving backgrounds.
• Controlling mechanical animations.

TIPS:
Combine Stop Triggers with Move Triggers to control when objects start and stop moving. Test the order of trigger activation carefully.`
},
{
name: "Color Trigger",
keys: ["color trigger", "color triggers", "colour trigger", "colour triggers"],
answer: `COLOR TRIGGER

The Color Trigger changes the color of objects and color channels during gameplay.

HOW IT WORKS:
It changes a selected color channel or a group of objects assigned to a specific channel.

MAIN SETTINGS:
• Target Color: Selects the color channel to change.
• Red: Controls the red color component.
• Green: Controls the green color component.
• Blue: Controls the blue color component.
• Duration: Determines how long the color transition takes.
• Opacity: Controls the strength of the color effect.
• Blending: Controls how the color is applied.
• Spawn Triggered: Allows activation through a Spawn Trigger.

COLOR CHANNELS:
Color channels allow multiple objects to share the same color. Changing the channel can update all connected objects.

EXAMPLES:
• Changing the level's atmosphere.
• Background color transitions.
• Neon decorations.
• Color synchronization with music.
• Changing the colors of structures.

TIPS:
Choose a consistent color palette. Use smooth transitions to make color changes feel natural.`
},
{
name: "Pulse Trigger",
keys: ["pulse trigger", "pulse triggers"],
answer: `PULSE TRIGGER

The Pulse Trigger creates a temporary color effect on selected objects or color channels.

HOW IT WORKS:
It temporarily changes the color or brightness of a selected target. The effect can be synchronized with music or gameplay events.

MAIN SETTINGS:
• Target: Selects the color channel or group affected.
• Target Color: Determines which color is used.
• Fade In: Controls how quickly the pulse appears.
• Hold: Determines how long the effect remains.
• Fade Out: Controls how quickly the effect disappears.
• Exclusive: Controls how the pulse interacts with other pulse effects.
• Spawn Triggered: Allows activation through a Spawn Trigger.

PULSE SEQUENCE:
1. The pulse begins.
2. The color or brightness changes.
3. The effect remains visible during the hold.
4. The effect fades away.

EXAMPLES:
• Flashing decorations.
• Music synchronization.
• Neon effects.
• Background flashes.
• Beat-based animations.

TIPS:
Use Pulse Triggers on important musical beats. Avoid excessive flashing and keep the effect comfortable to look at.`
},
{
name: "Gameplay",
keys: ["gameplay", "gp"],
answer: `GAMEPLAY

Good Geometry Dash gameplay should be readable, consistent and enjoyable.

IMPORTANT ELEMENTS:
• Timing: Jumps and movements should feel intentional.
• Readability: Players should understand upcoming obstacles.
• Consistency: Avoid sudden unexplained difficulty changes.
• Sync: Connect gameplay to the music.
• Transitions: Make gamemode changes understandable.

TIPS:
Test your level regularly and ask other players for feedback.`
},
{
name: "Decoration",
keys: ["decoration", "deco", "decorating", "art style"],
answer: `DECORATION

Good decoration uses consistent shapes, colors and visual elements.

IMPORTANT ELEMENTS:
• Color palette: Choose a limited set of colors.
• Block design: Create recognizable structures.
• Glow: Use glow to add depth.
• Outlines: Help separate objects.
• Background: Add atmosphere without distracting from gameplay.
• Details: Use details to support the main design.

TIPS:
Keep the entire level visually consistent. More objects do not automatically mean better decoration.`
},
{
name: "Glow",
keys: ["glow", "glowing"],
answer: `GLOW

Glow creates a soft light effect around objects.

HOW TO USE IT:
• Use different glow sizes.
• Adjust opacity.
• Combine glow with outlines.
• Use contrasting colors.
• Avoid covering important gameplay elements.

Glow works especially well in neon, futuristic and atmospheric levels.`
},
{
name: "Wave",
keys: ["wave"],
answer: `WAVE GAMEMODE

Wave gameplay uses diagonal movement controlled by holding and releasing.

IMPORTANT ELEMENTS:
• Corridor readability.
• Consistent obstacle spacing.
• Smooth transitions.
• Balanced difficulty.
• Clear visual decoration.

TIPS:
Alternate between tighter and wider sections to create variety.`
},
{
name: "Ship",
keys: ["ship", "spaceship"],
answer: `SHIP GAMEMODE

The Ship moves vertically depending on whether the player holds or releases.

IMPORTANT ELEMENTS:
• Flight control.
• Ceiling and floor spacing.
• Speed changes.
• Gravity transitions.
• Consistent movement patterns.

TIPS:
Make corridors readable and avoid sudden unfair changes in spacing.`
},
{
name: "Cube",
keys: ["cube"],
answer: `CUBE GAMEMODE

The Cube is the classic Geometry Dash gamemode.

IMPORTANT ELEMENTS:
• Jump timing.
• Orb placement.
• Platform spacing.
• Spike patterns.
• Landing accuracy.

TIPS:
Use music rhythm to make jumps feel natural.`
},
{
name: "Robot",
keys: ["robot"],
answer: `ROBOT GAMEMODE

The Robot can perform jumps with different heights depending on how long the player holds.

IMPORTANT ELEMENTS:
• Jump duration.
• Platform spacing.
• Timing.
• Landing positions.

TIPS:
Use different jump heights to create interesting gameplay patterns.`
},
{
name: "Spider",
keys: ["spider"],
answer: `SPIDER GAMEMODE

The Spider instantly switches between the floor and ceiling when activated.

IMPORTANT ELEMENTS:
• Clear surfaces.
• Teleport timing.
• Obstacle placement.
• Gravity transitions.

TIPS:
Make sure players can understand where the Spider will land.`
},
{
name: "Ball",
keys: ["ball"],
answer: `BALL GAMEMODE

The Ball switches gravity when activated.

IMPORTANT ELEMENTS:
• Gravity switching.
• Platform positioning.
• Timing.
• Alternating surfaces.

TIPS:
Use clear visual patterns to help players understand each gravity change.`
},
{
name: "UFO",
keys: ["ufo"],
answer: `UFO GAMEMODE

The UFO performs separate jumps when activated in the air.

IMPORTANT ELEMENTS:
• Jump timing.
• Vertical spacing.
• Orb placement.
• Consistent obstacle patterns.

TIPS:
Use different jump sequences to create variety.`
},
{
name: "Swing",
keys: ["swing", "swingcopter"],
answer: `SWING GAMEMODE

The Swing changes its direction of movement when activated.

IMPORTANT ELEMENTS:
• Direction changes.
• Corridor spacing.
• Timing.
• Consistent transitions.

TIPS:
Make direction changes readable and avoid unnecessary visual clutter.`
},
{
name: "Dual",
keys: ["dual", "duals"],
answer: `DUAL MODE

Dual mode allows two icons to play simultaneously.

IMPORTANT ELEMENTS:
• Both gameplay paths.
• Shared timing.
• Gravity differences.
• Readability.
• Balanced difficulty.

TIPS:
Test both icons carefully. A section should be understandable from both perspectives.`
},
{
name: "Music",
keys: ["music", "song", "songs"],
answer: `MUSIC

Music is an important part of Geometry Dash level design.

TIPS:
• Choose a song that matches the theme.
• Identify strong beats.
• Use quieter sections for transitions.
• Synchronize important gameplay moments.
• Avoid adding effects to every single beat.`
},
{
name: "Sync",
keys: ["sync", "synchronization", "synchronisation"],
answer: `SYNC

Synchronization connects gameplay and decoration to the music.

You can synchronize:
• Jumps.
• Color changes.
• Pulse effects.
• Moving objects.
• Rotations.
• Camera movements.

TIPS:
Focus on important beats and musical changes.`
},
{
name: "Demon Difficulties",
keys: ["demon difficulty", "demon difficulties", "demon"],
answer: `DEMON DIFFICULTIES

Geometry Dash has five official Demon difficulty categories:

1. Easy Demon
2. Medium Demon
3. Hard Demon
4. Insane Demon
5. Extreme Demon

Difficulty depends on gameplay, timing, precision and consistency.`
},
{
name: "Rating",
keys: ["rating", "rated", "rate", "star rate"],
answer: `LEVEL RATING

Level ratings recognize the quality of Geometry Dash creations.

Important factors include:
• Decoration.
• Gameplay.
• Originality.
• Overall presentation.
• Technical quality.

A polished and consistent level is more likely to impress players.`
},
{
name: "Feature",
keys: ["feature", "featured"],
answer: `FEATURED LEVELS

Featured is a recognition tier in Geometry Dash.

Levels are recognized for their overall quality, presentation and creativity. Focus on originality and polish.`
},
{
name: "Epic",
keys: ["epic rate", "epic"],
answer: `EPIC RATING

Epic is a higher level rating tier.

It recognizes levels with particularly strong quality and presentation.`
},
{
name: "Legendary",
keys: ["legendary"],
answer: `LEGENDARY RATING

Legendary is a prestigious rating tier in Geometry Dash.

It recognizes exceptional levels with outstanding overall quality.`
},
{
name: "Mythic",
keys: ["mythic"],
answer: `MYTHIC RATING

Mythic is one of the highest rating tiers in Geometry Dash.

It recognizes exceptionally impressive creations.`
},
{
name: "Triggers",
keys: ["triggers", "trigger"],
answer: `TRIGGERS

Triggers control different events and effects in Geometry Dash.

Six basic triggers:

1. Move Trigger: Moves objects.
2. Rotate Trigger: Rotates objects.
3. Alpha Trigger: Changes transparency.
4. Stop Trigger: Stops movement.
5. Color Trigger: Changes colors.
6. Pulse Trigger: Creates temporary color effects.

You can combine triggers to create complex level animations.`
},
{
name: "Level Ideas",
keys: ["level idea", "level ideas", "concept", "ideas"],
answer: `LEVEL IDEA

Create a futuristic city where abandoned machines slowly activate as the music builds up.

Possible sections:
• Intro: Quiet abandoned streets.
• Build-up: Lights begin turning on.
• Drop: The city becomes fully active.
• Ending: The city transforms into a glowing futuristic landscape.`
},
{
name: "Editor",
keys: ["editor", "level editor", "building"],
answer: `LEVEL EDITOR

The Geometry Dash editor provides tools for building levels.

Important concepts:
• Groups.
• Color channels.
• Triggers.
• Layers.
• Object positioning.
• Editor preview.

Organize your objects and groups to make complicated projects easier to manage.`
},
{
name: "Groups",
keys: ["group id", "group ids", "groups"],
answer: `GROUP IDS

Group IDs allow you to control multiple objects together.

They are useful for:
• Move Triggers.
• Rotate Triggers.
• Alpha Triggers.
• Toggle Triggers.
• Spawn Triggers.

Assign groups carefully and avoid unnecessary ID confusion.`
},
{
name: "Background",
keys: ["background", "bg"],
answer: `BACKGROUND DESIGN

A good background creates atmosphere without distracting from gameplay.

Try using:
• Gradients.
• Layered structures.
• Subtle movement.
• Atmospheric glow.
• Consistent colors.`
},
{
name: "Block Design",
keys: ["block design", "blocks"],
answer: `BLOCK DESIGN

Block design is an important part of Geometry Dash decoration.

Consider:
• Shapes.
• Outlines.
• Color contrast.
• Repeated patterns.
• Structural depth.

Keep your block design consistent throughout the level.`
},
{
name: "Pointercrate",
keys: ["pointercrate"],
answer: `POINTERCRATE

Pointercrate is known for maintaining a Geometry Dash Demonlist.

It tracks difficult levels and uses verification and ranking requirements to manage its list.`
},
{
name: "Demonlist",
keys: ["demonlist", "demon list"],
answer: `DEMONLIST

A Demonlist ranks difficult Geometry Dash levels according to its own rules.

Different lists can have different ranking systems and requirements.`
},
{
name: "Verification",
keys: ["verification", "verifier", "verify"],
answer: `VERIFICATION

Verification confirms that a level can be completed legitimately.

A verifier should provide credible proof of completion and follow the relevant community rules.`
},
{
name: "Practice Mode",
keys: ["practice mode", "practice"],
answer: `PRACTICE MODE

Practice Mode allows players to learn a level using checkpoints.

It is useful for understanding difficult sections and improving consistency.`
},
{
name: "Speed Portals",
keys: ["speed portal", "speed portals", "speed"],
answer: `SPEED PORTALS

Speed Portals change the movement speed of the icon.

They affect gameplay rhythm and obstacle spacing. Make sure transitions remain readable.`
},
{
name: "Orbs",
keys: ["orbs", "orb"],
answer: `ORBS

Orbs allow players to perform additional actions while jumping.

Different orb types have different effects. Their placement and timing are important for readable gameplay.`
},
{
name: "Portals",
keys: ["portals", "portal"],
answer: `PORTALS

Portals can change gamemodes, gravity and speed.

Make sure players can understand what happens after entering a portal.`
},
{
name: "Creator Points",
keys: ["creator points"],
answer: `CREATOR POINTS

Creator Points are awarded to creators for certain rated levels.

They are an important part of Geometry Dash creator progression.`
},
{
name: "Platformer",
keys: ["platformer"],
answer: `PLATFORMER MODE

Platformer levels allow players to move freely rather than following traditional automatic scrolling gameplay.

Good platformer design focuses on controls, level layout and clear objectives.`
},
{
name: "Spikes",
keys: ["spikes", "spike"],
answer: `SPIKES

Spikes are basic Geometry Dash obstacles.

Their placement affects timing, difficulty and gameplay readability.`
},
{
name: "Color Channels",
keys: ["color channel", "color channels"],
answer: `COLOR CHANNELS

Color Channels allow multiple objects to share a color.

Changing a channel can update all connected objects at once.

They are especially useful for large decorations and synchronized color effects.`
},
{
name: "Easing",
keys: ["easing", "ease in", "ease out"],
answer: `EASING

Easing controls how an animation progresses over time.

Examples include:
• Ease In: Starts slowly.
• Ease Out: Finishes slowly.
• Ease In Out: Starts and finishes slowly.
• Linear: Moves at a constant rate.

Easing is useful for making animations feel more natural.`
}
];

const questionTemplates = [
"What is {topic}?",
"Can you explain {topic}?",
"How does {topic} work?",
"Tell me about {topic}.",
"How can I improve {topic}?",
"What should I know about {topic}?",
"Do you have tips for {topic}?",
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

function findTopic(text) {
    const lower = text.toLowerCase();

    const sortedTopics = [...topics].sort((a, b) => {
        const aMatch = Math.max(...a.keys.map(k => k.length));
        const bMatch = Math.max(...b.keys.map(k => k.length));
        return bMatch - aMatch;
    });

    return sortedTopics.find(topic =>
        topic.keys.some(key => lower.includes(key))
    ) || null;
}

function getAnswer(text) {
    const lower = text.toLowerCase().trim();
    const clean = lower.replace(/[.!? ]/g, "");

    if (/^(hi|hello|hey|hiya|sup)$/.test(clean)) {
        return "Hi! I'm JapkoAI, your Geometry Dash assistant! 🍎";
    }

    if (/^(whoareyou|whomadeyou|whatisyourname)$/.test(clean)) {
        return "I'm JapkoAI, a Geometry Dash assistant created by JapkoTeam! 🍎";
    }

    if (/^(yes|yeah|yep|sure|okay|ok)$/.test(clean)) {
        if (lastTopic) {
            return "Great! Let's continue with " + lastTopic.name + ". " + lastAnswer;
        }
        return "Got it! What would you like to discuss about Geometry Dash?";
    }

    if (/^(no|nope|nah)$/.test(clean)) {
        if (lastTopic) {
            return "No problem! We can move on from " + lastTopic.name + ". What else would you like to learn about?";
        }
        return "Understood! What would you like to talk about?";
    }

    if (lower.includes("thank")) {
        return "You're welcome! Happy building! 🍎";
    }

    if (lower.includes("more") && lastTopic) {
        return "Here is the explanation again:\n\n" + lastAnswer + "\n\nTry asking about a specific setting for more information.";
    }

    if (lower.includes("repeat") && lastTopic) {
        return lastAnswer;
    }

    const topic = findTopic(text);

    if (topic) {
        lastTopic = topic;
        lastQuestion = text;
        lastAnswer = topic.answer;
        return topic.answer;
    }

    if (lower.includes("help")) {
        return "I can help with Geometry Dash decoration, gameplay, triggers, gamemodes, music, demons, level ratings and editor tools. What would you like to learn?";
    }

    if (lower.includes("what can you do")) {
        return "I can explain Geometry Dash mechanics, give level-building tips and help you understand triggers, gameplay and decoration.";
    }

    return "I don't have a detailed answer for that yet. Try asking me about a Geometry Dash topic such as Move Trigger, Rotate Trigger, Alpha Trigger, Stop Trigger, Color Trigger or Pulse Trigger.";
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

console.log("JapkoAI loaded!");
console.log("Question variations:", database.length);
console.log("Topics:", topics.length);
