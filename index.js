const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    webVersionCache: { type: 'none' },
    puppeteer: {
        headless: true,
        args: ['--no-sandbox','--disable-setuid-sandbox','--disable-gpu','--disable-dev-shm-usage']
    }
});

const startTime = Date.now();
function getUptime() {
    let s = Math.floor((Date.now() - startTime) / 1000);
    let h = Math.floor(s / 3600);
    let m = Math.floor((s % 3600) / 60);
    let sec = s % 60;
    return `${h}h ${m}m ${sec}s`;
}

const categories = {
    '1': { name: 'General', cmds: ['.ping', '.alive', '.menu', '.owner'] },
    '2': { name: 'Download', cmds: ['.ytmp3 <link>', '.ytmp4 <link>'] },
    '3': { name: 'Movies', cmds: ['.movie <name>'] },
    '4': { name: 'Adult 18+', cmds: ['Disabled'] },
    '5': { name: 'News', cmds: ['.news'] },
    '6': { name: 'Education', cmds: ['.meaning <word>'] },
    '7': { name: 'AI', cmds: ['.ai <text>'] },
    '8': { name: 'Audio FX', cmds: ['.bass', '.slow'] },
    '9': { name: 'Stickers', cmds: ['.sticker'] },
    '10': { name: 'Tools', cmds: ['.qr <text>'] },
    '11': { name: 'Group', cmds: ['.tagall'] },
    '12': { name: 'Status', cmds: ['.savestatus'] },
    '13': { name: 'Owner', cmds: ['.broadcast'] },
};

client.on('qr', (qr) => { qrcode.generate(qr, { small: true }); });
client.on('ready', () => { console.log('LIN - XI Ready!'); });

client.on('message', async (msg) => {
    try {
        if (msg.from === 'status@broadcast') return;
        if (msg.fromMe) return;
        let body = msg.body.trim();
        let senderName = msg._data.notifyName || 'Chanuda Jay';
        if (body === '.menu') {
            let now = new Date();
            let time = now.toLocaleTimeString('en-LK', { hour: '2-digit', minute: '2-digit' });
            let date = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
            let menuText = `┌───〔 🍀 *𝗟𝗜𝗡 - 𝗫𝗜 𝗕𝗢𝗧* 〕───┐\n   *𝗕𝗢𝗧 𝗠𝗘𝗡𝗨*\n└──────────────────────────┘\n\n╭─○〔 👤 *𝗨𝗦𝗘𝗥 𝗜𝗡𝗙𝗢* 〕\n│ 👤 *USER*   : ${senderName}\n│ ⏰ *TIME*   : ${time}\n│ 📅 *DATE*   : ${date}\n│ ⚡ *PREFIX* : [ . ]\n│ 📚 *CMDS*   : 172\n│ 🌐 *MODE*   : public\n│ 🟢 *STATUS* : _ONLINE_ (${getUptime()})\n╰──────────────────────────○\n\n✦ *𝗦𝗘𝗟𝗘𝗖𝗧 𝗔 𝗖𝗔𝗧𝗘𝗚𝗢𝗥𝗬* ✦\n──────────────────────────\n*1.* 🛠️ *General*  ➔  _9_\n*2.* 📥 *Download*  ➔  _24_\n*3.* 🎬 *Movies*  ➔  _12_\n*4.* 🔞 *Adult 18+*  ➔  _11_\n*5.* 📰 *News*  ➔  _5_\n*6.* 📚 *Education*  ➔  _4_\n*7.* 🤖 *AI*  ➔  _9_\n*8.* 🎵 *Audio FX*  ➔  _6_\n*9.* 🎨 *Stickers*  ➔  _14_\n*10.* 🧰 *Tools*  ➔  _31_\n*11.* 👥 *Group*  ➔  _16_\n*12.* 📊 *Status*  ➔  _11_\n*13.* 👑 *Owner*  ➔  _20_\n──────────────────────────\n📌 *Reply with a number (1-13)* or type \`.menu <category>\`.\n\n> *© 𝗟𝗜𝗡 - 𝗫𝗜 𝗕𝗢𝗧 • 𝗖𝗛𝗔𝗡𝗨𝗗𝗔 𝗝𝗔𝗬*`;
            await msg.reply(menuText);
            return;
        }
        if (/^[0-9]+$/.test(body) && categories[body]) {
            let cat = categories[body];
            let txt = `╭─○〔 ${cat.name} 〕\n`;
            cat.cmds.forEach(c => { txt += `│ • ${c}\n`; });
            txt += `╰──────────────────○`;
            await msg.reply(txt);
            return;
        }
        if (body === '.ping') await msg.reply(`Pong! ⚡ LIN - XI`);
        if (body === '.alive') await msg.reply(`🍀 *LIN - XI ONLINE!*`);
    } catch (e) { console.log(e.message); }
});
client.initialize();
