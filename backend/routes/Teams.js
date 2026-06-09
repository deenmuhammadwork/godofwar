const express = require("express");
const router  = express.Router();

const teams = [
    { id:1, name:"Sparta Warriors", members:["KRATOSXV","ATREUS_BOY"],         game:"GoW",      wins:45, losses:5  },
    { id:2, name:"Asgard Thunder",  members:["THOR_HAMMER","BALDUR_CURSE"],     game:"Ragnarok", wins:38, losses:10 },
    { id:3, name:"Vanir Gods",      members:["FREYA_WAR","VALKYRIE_E"],         game:"Ragnarok", wins:41, losses:7  },
    { id:4, name:"Dwarf Forge",     members:["SINDRI_FORGE","BROK_STEEL"],      game:"Ascension",wins:12, losses:22 },
    { id:5, name:"Ancient Beasts",  members:["JORMUNGANDR","THAMUR_GIANT"],     game:"GoW",      wins:28, losses:15 },
    { id:6, name:"Realm Walkers",   members:["MIMIR_HEAD","DRAUGR_KING"],       game:"Ascension",wins:9,  losses:28 }
];

router.get("/", (req, res) => {
    let result = [...teams];
    if (req.query.game) result = result.filter(t => t.game.toLowerCase() === req.query.game.toLowerCase());
    res.json({ count: result.length, teams: result });
});

module.exports = router;
