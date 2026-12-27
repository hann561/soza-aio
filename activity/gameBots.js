'use strict';

/*
 * Pemain bot untuk game Activity. Bot hanya "pemain biasa" dengan id `bot:<n>` dan penanda `bot: true`;
 * tiap engine punya fungsi bot(room, botIds, now) -> { id, action } | null yang memutuskan langkah bot,
 * lalu gameCore / ludo.js menjalankannya lewat jalur aksi yang sama dengan pemain manusia (aturan tetap sama).
 */

const crypto = require('crypto');

const NAMES = ['Soza Bot', 'Robo Kiki', 'Bot Mimi', 'Robo Dodo', 'Bot Nana', 'Robo Zizi', 'Bot Lulu', 'Robo Gogo'];

const isBot = (p) => !!(p && p.bot);
const humans = (room) => room.players.filter((p) => !p.left && !p.bot);
const botIds = (room) => room.players.filter((p) => !p.left && p.bot).map((p) => p.id);

/** Data pemain bot baru (id unik di room, nama tidak kembar). */
function newBot(room, color, extra = {}) {
    const used = new Set(room.players.map((p) => p.name));
    const name = NAMES.find((n) => !used.has(n)) || `Soza Bot ${room.players.length + 1}`;
    room.botSeq = (room.botSeq || 0) + 1;
    return { id: `bot:${room.id}:${room.botSeq}`, name, avatar: null, bot: true, color, left: false, missed: 0, ...extra };
}

/** Jeda berpikir bot (ms), acak supaya terasa seperti pemain. */
const thinkMs = () => 900 + crypto.randomInt(0, 1100);

const pick = (arr) => arr[crypto.randomInt(0, arr.length)];
const chance = (p) => crypto.randomInt(0, 1000) < p * 1000;

module.exports = { isBot, humans, botIds, newBot, thinkMs, pick, chance };
