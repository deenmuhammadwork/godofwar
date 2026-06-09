const express = require("express");
const router  = express.Router();

const tournaments = [
    { id:1, name:"Midgard Championship",  game:"GoW",      date:"2025-08-01", prize:"5000 Gold",  status:"Upcoming",  participants:32,  fee:10 },
    { id:2, name:"Ragnarök Open",         game:"Ragnarok", date:"2025-08-15", prize:"8000 Gold",  status:"Upcoming",  participants:64,  fee:15 },
    { id:3, name:"Ascension Cup",         game:"Ascension",date:"2025-07-20", prize:"3000 Gold",  status:"Completed", participants:16,  fee:8  },
    { id:4, name:"Nine Realms Grand Prix",game:"GoW",      date:"2025-09-01", prize:"15000 Gold", status:"Upcoming",  participants:128, fee:20 },
    { id:5, name:"Asgard Invitational",   game:"Ragnarok", date:"2025-07-10", prize:"6000 Gold",  status:"Completed", participants:32,  fee:12 }
];

router.get("/", (req, res) => {
    let result = [...tournaments];
    if (req.query.game)   result = result.filter(t => t.game.toLowerCase()   === req.query.game.toLowerCase());
    if (req.query.status) result = result.filter(t => t.status.toLowerCase() === req.query.status.toLowerCase());
    res.json({ count: result.length, tournaments: result });
});

module.exports = router;