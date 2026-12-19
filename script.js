
const app = document.getElementById("app");

const categories = [
{
name: "Level Building",
icon: "🏗️",
items: ["Starting a Level", "Choosing a Song", "Level Structure", "Originality"]
},
{
name: "Level Decoration",
icon: "🎨",
items: ["Block Design", "Glow Decoration", "Backgrounds", "Effects"]
},
{
name: "Gameplay Design",
icon: "🎮",
items: ["Cube Gameplay", "Wave Gameplay", "Ship Gameplay", "Gameplay Sync"]
},
{
name: "Level Beating Suggestions",
icon: "🏆",
items: ["Practice Routine", "Improving Consistency", "Learning Difficult Sections"]
},
{
name: "Level Verification",
icon: "✅",
items: ["Verification Process", "Testing Gameplay", "Verifier Tips"]
},
{
name: "Trigger Guide",
icon: "⚙️",
items: [
"Basic Triggers",
"Movement Triggers",
"Camera Triggers",
"Gameplay Triggers",
"Item & Logic Triggers",
"Audio Triggers",
"Visual Triggers"
]
},
{
name: "Color Design",
icon: "🌈",
items: ["Color Palettes", "Color Channels", "Color Contrast"]
},
{
name: "Song Suggestions",
icon: "🎵",
items: ["Choosing Music", "Music Sync", "Song Atmosphere"]
},
{
name: "Difficulty Suggestions",
icon: "📊",
items: ["Easy Demon", "Medium Demon", "Hard Demon", "Insane Demon", "Extreme Demon"]
},
{
name: "Demonlist Guide",
icon: "👹",
items: ["Demonlist Rankings", "Pointercrate", "Level Placement"]
},
{
name: "Editor Tutorials",
icon: "🛠️",
items: ["Groups", "Editor Basics", "Object Management"]
},
{
name: "Performance Optimization",
icon: "⚡",
items: ["Object Optimization", "Reducing Lag", "Effect Optimization"]
},
{
name: "Gameplay Modes",
icon: "🕹️",
items: ["Cube", "Ship", "Ball", "UFO", "Wave", "Robot", "Spider", "Swing"]
},
{
name: "Creator Tips",
icon: "💡",
items: ["Improving as a Creator", "Getting Feedback", "Building Techniques"]
},
{
name: "Level Ideas",
icon: "✨",
items: ["Futuristic", "Nature", "Space", "Dark Atmosphere", "Abstract"]
}
];

// Detailed trigger database
const triggers = [
{
name: "Move Trigger",
group: "Basic Triggers",
purpose: "Moves selected objects or groups to another position.",
settings: [
"Target Group ID: selects the group that will move.",
"Move X: controls horizontal movement.",
"Move Y: controls vertical movement.",
"Duration: determines how long the movement takes.",
"Easing: controls the acceleration and deceleration of the movement.",
"Spawn Triggered: allows activation through a Spawn Trigger."
],
example: "Assign a platform to Group 1. Set Target Group ID to 1 and Move Y to 100. The platform moves upwards.",
mistakes: [
"Using the wrong Group ID.",
"Assigning no objects to the target group.",
"Using an unintended movement direction.",
"Setting an incorrect duration."
],
tip: "Use Move Triggers for moving platforms, animated backgrounds, transitions and decorative movement."
},
{
name: "Rotate Trigger",
group: "Basic Triggers",
purpose: "Rotates selected objects around a configured center point.",
settings: [
"Target Group ID: identifies the objects to rotate.",
"Degrees: determines the rotation angle.",
"Duration: controls the rotation time.",
"Easing: changes the rotation animation.",
"Center Group ID: can define the rotation center.",
"Lock Rotation: controls whether rotation is maintained relative to the selected setup."
],
example: "Assign a decorative object to Group 2 and configure a rotation of 180 degrees over 2 seconds.",
mistakes: [
"Using an incorrect rotation center.",
"Selecting the wrong target group.",
"Using an unsuitable duration."
],
tip: "Use Rotate for rotating decorations, gears, symbols and animated structures."
},
{
name: "Scale Trigger",
group: "Basic Triggers",
purpose: "Changes the size of selected objects.",
settings: [
"Target Group ID: selects the objects.",
"Scale X: controls horizontal scaling.",
"Scale Y: controls vertical scaling.",
"Duration: controls how long scaling takes.",
"Easing: controls the animation curve.",
"Center Group ID: can define the scaling center."
],
example: "Select a decoration group and animate its scale from its normal size to a larger size.",
mistakes: [
"Using extreme scaling values.",
"Selecting an incorrect group.",
"Forgetting that the scale center affects the result."
],
tip: "Scale is useful for expanding decorations, animated symbols and visual transitions."
},
{
name: "Alpha Trigger",
group: "Basic Triggers",
purpose: "Changes the opacity of selected objects.",
settings: [
"Target Group ID: selects the objects.",
"Opacity: determines visibility, from transparent to opaque.",
"Duration: determines fade time.",
"Blending: controls the visual blending option when available.",
"Spawn Triggered: allows activation through another trigger."
],
example: "Set a background group's opacity to 0 over 1 second to make it disappear gradually.",
mistakes: [
"Setting opacity to zero and expecting objects to be deleted.",
"Using the wrong group.",
"Confusing transparency with object removal."
],
tip: "Use Alpha for fading objects in and out."
},
{
name: "Toggle Trigger",
group: "Basic Triggers",
purpose: "Enables or disables objects belonging to selected groups.",
settings: [
"Target Group ID: selects the group.",
"Activate: enables the selected objects.",
"Spawn Triggered: controls activation through a Spawn Trigger."
],
example: "Use a Toggle Trigger to switch a decorative object group on or off.",
mistakes: [
"Using the wrong group.",
"Expecting a smooth fade instead of an instant visibility change."
],
tip: "Use Toggle for switching objects and structures on or off."
},
{
name: "Spawn Trigger",
group: "Basic Triggers",
purpose: "Activates other triggers through their configured Target Group IDs.",
settings: [
"Target Group ID: identifies the group of triggers to activate.",
"Delay: controls activation timing where supported.",
"Multi Trigger: allows repeated activation when configured.",
"Spawn Triggered: controls whether the trigger itself is activated by another trigger."
],
example: "Assign a Move Trigger to Group 10. Activate Group 10 with a Spawn Trigger to start its movement.",
mistakes: [
"Using a group ID that contains no triggers.",
"Creating unintended activation loops.",
"Confusing the trigger's target group with the objects moved by another trigger."
],
tip: "Spawn is essential for building complex sequences and coordinated effects."
},
{
name: "Stop Trigger",
group: "Basic Triggers",
purpose: "Stops selected trigger-driven actions.",
settings: [
"Target Group ID: selects the group whose actions should stop.",
"Stop Mode: controls the relevant stopping behavior where available.",
"Spawn Triggered: controls activation through another trigger."
],
example: "Use Stop to stop a continuously moving or rotating group.",
mistakes: [
"Selecting the wrong group.",
"Expecting it to reverse an action automatically."
],
tip: "Use Stop when you need to end an ongoing animation or action."
},
{
name: "Color Trigger",
group: "Basic Triggers",
purpose: "Changes the color of a selected color channel.",
settings: [
"Target Color Channel: selects the channel to modify.",
"Red, Green and Blue: define the color values.",
"Opacity: controls transparency.",
"Duration: controls transition time.",
"Blending: controls color blending.",
"Copy Color: can use another configured color source where supported."
],
example: "Create a color channel for the background and animate it from blue to purple.",
mistakes: [
"Editing the wrong color channel.",
"Assigning objects to a different channel.",
"Using colors with insufficient gameplay contrast."
],
tip: "Use Color Triggers to create atmosphere and synchronize color changes with music."
},
{
name: "Pulse Trigger",
group: "Basic Triggers",
purpose: "Creates a temporary color pulse on a color channel.",
settings: [
"Target Color Channel: selects the channel.",
"Pulse Color: defines the pulse color.",
"Fade In: controls the transition into the pulse.",
"Hold: controls how long the pulse remains.",
"Fade Out: controls the return to the original color.",
"Exclusive: controls interaction with other pulses where available."
],
example: "Create a short white pulse on a color channel when the music hits a strong beat.",
mistakes: [
"Using pulses too frequently.",
"Choosing a pulse color that makes gameplay difficult to read.",
"Setting fade times that do not match the music."
],
tip: "Use Pulse for beat synchronization and temporary lighting effects."
},
{
name: "Follow Trigger",
group: "Movement Triggers",
purpose: "Makes one group follow another group.",
settings: [
"Target Group ID: selects the group that follows.",
"Follow Group ID: selects the group being followed.",
"X Mod: controls horizontal following.",
"Y Mod: controls vertical following.",
"Duration: controls movement behavior.",
"Easing: adjusts the movement response."
],
example: "Configure one decorative group to follow another group to create connected movement.",
mistakes: [
"Reversing the target and followed groups.",
"Using incorrect group IDs."
],
tip: "Use Follow for connected decorations and moving structures."
},
{
name: "Follow Player Trigger",
group: "Movement Triggers",
purpose: "Makes selected objects follow the player's position.",
settings: [
"Target Group ID: selects the objects.",
"X Follow: controls horizontal following.",
"Y Follow: controls vertical following.",
"Follow Delay: adjusts the response delay.",
"Max Speed: limits movement speed where supported."
],
example: "Make a decorative object follow the player while keeping a controlled distance.",
mistakes: [
"Using too much following strength.",
"Creating distracting movement."
],
tip: "Use Follow Player for player-linked decorations and effects."
},
{
name: "Advanced Follow Trigger",
group: "Movement Triggers",
purpose: "Provides additional control over following behavior.",
settings: [
"Target Group ID: selects the following group.",
"Follow Group ID: selects the reference group.",
"X and Y Follow Strength: control the following response.",
"Offset: adjusts relative position.",
"Duration: controls the transition.",
"Easing: adjusts movement behavior."
],
example: "Create a decorative object that follows another group with a controlled offset.",
mistakes: [
"Using incorrect group references.",
"Choosing excessive follow strength."
],
tip: "Use Advanced Follow when ordinary following behavior is not precise enough."
},
{
name: "Camera Zoom Trigger",
group: "Camera Triggers",
purpose: "Changes the camera zoom level.",
settings: [
"Zoom: defines the target zoom value.",
"Duration: controls the transition time.",
"Easing: controls zoom acceleration.",
"Target Group ID: can be used with supported target-based camera options."
],
example: "Create a gradual zoom-in during a major transition.",
mistakes: [
"Using an extreme zoom value.",
"Making the gameplay area difficult to see."
],
tip: "Use camera zoom to emphasize important moments without hiding gameplay."
},
{
name: "Camera Offset Trigger",
group: "Camera Triggers",
purpose: "Adjusts the camera's position relative to its normal view.",
settings: [
"X Offset: horizontal camera adjustment.",
"Y Offset: vertical camera adjustment.",
"Duration: controls transition time.",
"Easing: controls the camera movement curve."
],
example: "Move the camera slightly upwards to reveal a decorative structure.",
mistakes: [
"Moving the camera too far from the gameplay.",
"Using an abrupt transition."
],
tip: "Use camera offsets to reveal scenery and improve level composition."
},
{
name: "Shake Trigger",
group: "Camera Triggers",
purpose: "Creates a shaking effect.",
settings: [
"Strength: controls shake intensity.",
"Duration: controls how long shaking lasts.",
"Interval: controls the timing between shake changes where supported.",
"Direction: controls the direction of the effect where available."
],
example: "Use a short, subtle shake during a powerful musical impact.",
mistakes: [
"Using excessive shake.",
"Making obstacles hard to read."
],
tip: "Use shake sparingly for emphasis."
},
{
name: "Touch Trigger",
group: "Gameplay Triggers",
purpose: "Activates configured actions when the player interacts with a designated object.",
settings: [
"Target Group ID: identifies the relevant objects.",
"Activate Group: selects the trigger group to activate.",
"Touch Conditions: configure the supported activation conditions.",
"Hold: can control continuous interaction where supported."
],
example: "Create an interactive object that activates a group when the player touches it.",
mistakes: [
"Using incorrect group assignments.",
"Not testing the interaction in the intended game mode."
],
tip: "Use Touch for interactive gameplay and custom level mechanics."
},
{
name: "Collision Trigger",
group: "Gameplay Triggers",
purpose: "Detects configured collision interactions between groups.",
settings: [
"Block A Group: identifies one collision group.",
"Block B Group: identifies the other collision group.",
"Activate Group: selects what happens after collision.",
"Target conditions: configure the supported collision behavior."
],
example: "Detect when two configured groups collide and activate a visual effect.",
mistakes: [
"Using incorrect collision groups.",
"Expecting a collision when the objects do not interact as configured."
],
tip: "Use Collision for custom interactions and event-driven effects."
},
{
name: "Count Trigger",
group: "Gameplay Triggers",
purpose: "Checks a configured count and compares it against a condition.",
settings: [
"Item ID: selects the item being counted.",
"Count: defines the comparison value.",
"Comparison: determines how the count is evaluated.",
"Activate Group: selects the action to activate when the condition is met."
],
example: "Check whether a configured item count reaches a chosen value and activate a group.",
mistakes: [
"Using an incorrect Item ID.",
"Confusing group IDs with item IDs."
],
tip: "Use Count for progress systems and conditional events."
},
{
name: "Pickup Trigger",
group: "Gameplay Triggers",
purpose: "Changes item values when a pickup interaction occurs.",
settings: [
"Item ID: identifies the item.",
"Count: defines the amount to add or change.",
"Activate Group: can activate a group based on the configured setup."
],
example: "Use an item counter to track collected objects in a custom level system.",
mistakes: [
"Using mismatched Item IDs.",
"Not initializing the item value."
],
tip: "Use Pickup for collectible systems and item-based gameplay."
},
{
name: "Instant Count Trigger",
group: "Gameplay Triggers",
purpose: "Performs an immediate count check.",
settings: [
"Item ID: selects the item.",
"Comparison Value: defines the value to check.",
"Comparison Type: determines the condition.",
"Activate Group: selects the group to activate."
],
example: "Check an item value immediately and activate an event if the condition is satisfied.",
mistakes: [
"Checking an item before it has been initialized.",
"Using the wrong comparison."
],
tip: "Use Instant Count for immediate conditional logic."
},
{
name: "Item Edit Trigger",
group: "Item & Logic Triggers",
purpose: "Changes or manipulates item values.",
settings: [
"Item ID: selects the item.",
"Operation: defines the type of edit.",
"Value: defines the amount or value used.",
"Target Item: selects another item when required by the operation."
],
example: "Change a counter value to track progress through a custom mechanic.",
mistakes: [
"Editing the wrong item.",
"Using an unintended operation.",
"Confusing an item ID with a group ID."
],
tip: "Use Item Edit to build counters and advanced level logic."
},
{
name: "Random Trigger",
group: "Item & Logic Triggers",
purpose: "Selects a random outcome from configured possibilities.",
settings: [
"Chance or Weight: controls the possible outcome distribution.",
"Target Groups: define possible results.",
"Activate Group: selects the resulting action."
],
example: "Choose between two decorative effects to create variation.",
mistakes: [
"Expecting a fixed result from a random event.",
"Using incorrectly configured target groups."
],
tip: "Use Random for varied events and unpredictable decoration."
},
{
name: "Sequence Trigger",
group: "Item & Logic Triggers",
purpose: "Runs configured actions in a defined sequence.",
settings: [
"Target Groups: define the actions.",
"Order: determines activation order.",
"Delay: controls timing between steps.",
"Repeat: controls repeated sequence behavior where supported."
],
example: "Activate several groups in order to create a multi-stage animation.",
mistakes: [
"Using an incorrect sequence order.",
"Setting delays that interrupt the intended timing."
],
tip: "Use Sequence for multi-stage animations and coordinated events."
},
{
name: "Song Trigger",
group: "Audio Triggers",
purpose: "Controls supported song playback behavior.",
settings: [
"Song Selection: chooses the relevant song.",
"Playback Position: controls the starting position where supported.",
"Volume: adjusts playback volume where supported.",
"Fade: controls audio transitions where available."
],
example: "Use a supported song control to create a music transition.",
mistakes: [
"Using an unavailable song.",
"Creating abrupt audio changes unintentionally."
],
tip: "Use song controls to coordinate music and level events."
},
{
name: "SFX Trigger",
group: "Audio Triggers",
purpose: "Plays configured sound effects.",
settings: [
"SFX Selection: selects the sound effect.",
"Volume: controls sound intensity.",
"Pitch: adjusts pitch where supported.",
"Speed: adjusts playback speed where supported."
],
example: "Play a short sound effect when a visual event happens.",
mistakes: [
"Using too many overlapping sound effects.",
"Setting an unsuitable volume."
],
tip: "Use SFX for impacts, transitions and interactive sounds."
},
{
name: "Gradient Trigger",
group: "Visual Triggers",
purpose: "Creates a gradient between configured colors.",
settings: [
"Color A: first gradient color.",
"Color B: second gradient color.",
"Target: selects the relevant color or object target.",
"Duration: controls transition time where supported."
],
example: "Create a transition between two colors to give a background a changing atmosphere.",
mistakes: [
"Using colors with insufficient contrast.",
"Applying the gradient to the wrong target."
],
tip: "Use gradients for smooth and colorful visual transitions."
},
{
name: "Shader Trigger",
group: "Visual Triggers",
purpose: "Controls supported shader-based visual effects.",
settings: [
"Shader: selects the available effect.",
"Intensity: controls effect strength where supported.",
"Target: selects the relevant visual target.",
"Duration: controls transition timing where supported."
],
example: "Apply a subtle supported visual effect during a transition.",
mistakes: [
"Using effects that make gameplay unreadable.",
"Assuming every device supports identical visual performance."
],
tip: "Use shaders carefully and test performance."
}
];

const genericAdvice = {
"Level Building": "Plan the level before decorating. Start with a clear concept and build gameplay that matches the music.",
"Level Decoration": "Use a consistent art direction, color palette and visual hierarchy.",
"Gameplay Design": "Make gameplay readable, fair and synchronized with the song.",
"Level Beating Suggestions": "Use practice mode, identify difficult sections and improve consistency.",
"Level Verification": "Test every section and make sure the level is possible and consistent.",
"Color Design": "Use contrast to keep gameplay readable and decoration visually clear.",
"Song Suggestions": "Choose a song that matches your intended atmosphere and gameplay.",
"Difficulty Suggestions": "Judge difficulty by gameplay and consistency, not decoration.",
"Demonlist Guide": "Check current list rules and placements before making ranking claims.",
"Editor Tutorials": "Learn groups, channels, object placement and triggers one feature at a time.",
"Performance Optimization": "Remove unnecessary objects and effects while preserving the visual quality.",
"Gameplay Modes": "Give each mode readable obstacles and fair transitions.",
"Creator Tips": "Ask for feedback, study other levels and practise building.",
"Level Ideas": "Start with one central theme and develop a consistent visual identity."
};

let currentCategory = null;
let currentSubcategory = null;

function clearApp() {
    app.innerHTML = "";
}

function makeButton(label, callback, icon = "chevron-right") {
    const button = document.createElement("button");
    button.className = "japko-button";
    button.type = "button";
    button.innerHTML = `
        <span>${label}</span>
        <span class="japko-arrow">›</span>
    `;
    button.addEventListener("click", callback);
    return button;
}

function heading(title, subtitle) {
    const h = document.createElement("div");
    h.className = "japko-heading";
    h.innerHTML = `
        <h1>${title}</h1>
        <p>${subtitle}</p>
    `;
    app.appendChild(h);
}

function showHome() {
    clearApp();
    currentCategory = null;
    currentSubcategory = null;

    heading("JAPKOAI", "GEOMETRY DASH ASSISTANT");

    const intro = document.createElement("p");
    intro.className = "japko-intro";
    intro.textContent = "What would you like help with?";
    app.appendChild(intro);

    categories.forEach((category, index) => {
        app.appendChild(makeButton(
            category.icon + "  " + category.name,
            () => showCategory(index)
        ));
    });
}

function showCategory(index) {
    clearApp();
    currentCategory = categories[index];
    currentSubcategory = null;

    heading(currentCategory.name, "Choose a topic");

    app.appendChild(makeButton("← BACK TO HOME", showHome));

    currentCategory.items.forEach(item => {
        app.appendChild(makeButton(item, () => {
            if (currentCategory.name === "Trigger Guide") {
                showTriggerGroup(item);
            } else {
                showAdvice(item);
            }
        }));
    });
}

function showTriggerGroup(group) {
    clearApp();
    currentSubcategory = group;

    heading(group, "Select a trigger");

    app.appendChild(makeButton("← BACK", () => {
        showCategory(categories.findIndex(c => c.name === "Trigger Guide"));
    }));

    triggers
        .filter(trigger => trigger.group === group)
        .forEach(trigger => {
            app.appendChild(makeButton(trigger.name, () => {
                showTriggerDetails(trigger);
            }));
        });

    const note = document.createElement("p");
    note.className = "japko-note";
    note.textContent = "More trigger guides can be added to this database.";
    app.appendChild(note);
}

function addSection(title, content) {
    const section = document.createElement("section");
    section.className = "japko-section";

    const h = document.createElement("h3");
    h.textContent = title;

    const p = document.createElement("p");
    p.textContent = content;

    section.append(h, p);
    app.appendChild(section);
}

function addList(title, items) {
    const section = document.createElement("section");
    section.className = "japko-section";

    const h = document.createElement("h3");
    h.textContent = title;

    const ul = document.createElement("ul");

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });

    section.append(h, ul);
    app.appendChild(section);
}

function showTriggerDetails(trigger) {
    clearApp();

    heading(trigger.name, "Detailed Geometry Dash Trigger Guide");

    app.appendChild(makeButton("← BACK TO TRIGGERS", () => {
        showTriggerGroup(trigger.group);
    }));

    addSection("1. WHAT DOES IT DO?", trigger.purpose);
    addList("2. SETTINGS EXPLAINED", trigger.settings);
    addSection("3. PRACTICAL EXAMPLE", trigger.example);
    addList("4. COMMON MISTAKES", trigger.mistakes);
    addSection("5. JAPKOAI TIP", trigger.tip);

    const footer = document.createElement("p");
    footer.className = "japko-note";
    footer.textContent = "JapkoAI • Geometry Dash Trigger Guide";
    app.appendChild(footer);
}

function showAdvice(item) {
    clearApp();

    heading(item, "JapkoAI Advice");

    app.appendChild(makeButton("← BACK", () => {
        showCategory(categories.indexOf(currentCategory));
    }));

    const advice = document.createElement("div");
    advice.className = "japko-result";

    advice.innerHTML = `
        <h2>YOUR ADVICE</h2>
        <p>${genericAdvice[currentCategory.name] || "Explore this topic and experiment with different ideas."}</p>
    `;

    app.appendChild(advice);

    addSection("TOPIC", item);
    addSection("JAPKOAI RECOMMENDATION",
        "Start with the basics, test your ideas in the editor and improve your work step by step.");

    const back = makeButton("BACK TO CATEGORIES", showHome);
    app.appendChild(back);
}

showHome();
