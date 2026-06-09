const express = require("express");
const router  = express.Router();

const players = [
    { id:1,  name:"KRATOSXV",     game:"GoW",      rank:"Top", wins:312, kd:"4.2", hours:"820", achievements:["God Slayer","Ragnarök Vet","Unbroken"],            stats:{Attack:95,Defense:88,Speed:76,Skill:91}, bio:"The Ghost of Sparta. Unstoppable force in every realm he enters." },
    { id:2,  name:"ATREUS_BOY",   game:"Ragnarok", rank:"Top", wins:280, kd:"3.8", hours:"640", achievements:["Son of Kratos","Sharpshooter","Loki's Mark"],       stats:{Attack:82,Defense:74,Speed:94,Skill:88}, bio:"Swift as an arrow. Deadly at any range." },
    { id:3,  name:"MIMIR_HEAD",   game:"GoW",      rank:"Mid", wins:144, kd:"2.1", hours:"390", achievements:["Wise Counsel","Severed but Alive"],                  stats:{Attack:42,Defense:35,Speed:60,Skill:97}, bio:"The smartest man alive... technically." },
    { id:4,  name:"FREYA_WAR",    game:"Ragnarok", rank:"Top", wins:265, kd:"3.5", hours:"710", achievements:["Valkyrie Queen","Runic Master","Odin's Fury"],       stats:{Attack:90,Defense:85,Speed:80,Skill:93}, bio:"Former Vanir goddess. Her wrath rivals Kratos himself." },
    { id:5,  name:"BALDUR_CURSE", game:"GoW",      rank:"Mid", wins:188, kd:"2.7", hours:"460", achievements:["Invulnerable","Odin's Son","Pain Seeker"],            stats:{Attack:88,Defense:99,Speed:85,Skill:72}, bio:"Cannot feel pain. Cannot be touched. Until the mistletoe..." },
    { id:6,  name:"THOR_HAMMER",  game:"Ragnarok", rank:"Top", wins:301, kd:"4.0", hours:"890", achievements:["Mjolnir Bearer","God of Thunder","Jotnar Slayer"],   stats:{Attack:98,Defense:80,Speed:70,Skill:85}, bio:"Thunder personified. Mjolnir never misses its mark." },
    { id:7,  name:"SINDRI_FORGE", game:"Ascension",rank:"Low", wins:62,  kd:"1.2", hours:"195", achievements:["Master Crafter","Dwarf Pride"],                      stats:{Attack:50,Defense:65,Speed:48,Skill:90}, bio:"His creations are legendary. His combat? Lets the weapons do the talking." },
    { id:8,  name:"BROK_STEEL",   game:"GoW",      rank:"Low", wins:78,  kd:"1.4", hours:"240", achievements:["Blue Dwarf","Leviathan Smith"],                       stats:{Attack:55,Defense:70,Speed:44,Skill:85}, bio:"Crude, loud, and surprisingly dangerous when cornered." },
    { id:9,  name:"THAMUR_GIANT", game:"GoW",      rank:"Mid", wins:156, kd:"2.3", hours:"415", achievements:["Stone Giant","Frozen Legend"],                        stats:{Attack:85,Defense:78,Speed:40,Skill:65}, bio:"His frozen corpse became a battlefield. Imagine him alive." },
    { id:10, name:"VALKYRIE_E",   game:"Ragnarok", rank:"Top", wins:255, kd:"3.6", hours:"680", achievements:["Einherjar Collector","Wing Blades","Sigrun's Student"],stats:{Attack:87,Defense:83,Speed:89,Skill:90}, bio:"Fallen Valkyrie reborn. Her dual-blade style is poetic and lethal." },
    { id:11, name:"JORMUNGANDR",  game:"Ragnarok", rank:"Mid", wins:177, kd:"2.5", hours:"500", achievements:["World Serpent","Time Traveler","Ally of Kratos"],     stats:{Attack:90,Defense:92,Speed:35,Skill:75}, bio:"Ancient beyond measure. The World Serpent speaks of time unraveling." },
    { id:12, name:"DRAUGR_KING",  game:"Ascension",rank:"Low", wins:45,  kd:"0.9", hours:"130", achievements:["Undead Warrior"],                                     stats:{Attack:48,Defense:55,Speed:52,Skill:40}, bio:"Risen from the battlefield of Midgard. Hungry, reckless, and hard to kill." }
];

router.get("/", (req, res) => {
    let result = [...players];
    if (req.query.game) result = result.filter(p => p.game.toLowerCase() === req.query.game.toLowerCase());
    if (req.query.rank) result = result.filter(p => p.rank.toLowerCase() === req.query.rank.toLowerCase());
    res.json({ count: result.length, players: result });
});

module.exports = router;