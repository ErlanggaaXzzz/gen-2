global.owner = [
  "6282247684638", //ganti nomor owner
  "" //nomor owner kedua kalo ada
]
global.botname = "Sasuke Crash"
global.nomorbot = '6282247684638'
global.urlfoto = 'https://files.catbox.moe/tt3wcm.jpg'

//setting cpanel
global.domain = "https://privat.langx.ganztzy.biz.id"
global.apikey = "ptla_1TSXTlMVE55gZ83nzbzRLushZo58cAHF93vdE2EbcN1"
global.capikey = "ptlc_aE82V0J94FjYYUg8FFjliA4SueZBL1FZNSUL9J5weNZ"
global.eggsnya = "15"
global.location = "1"
//settings sticker wm
global.author = "Sticker By Sasuke Crash"
//mess
global.mess = {
 group: '*Fitur Ini Hanya Untuk Didalam Grup*',
 admin: '*Fitur Ini Dapat Digunakan Ketika Bot Menjadi Admin*',
 botadmin: "*Bot bukan admin kocak!*",
 owner: '*Fitur Ini Hanya Untuk Owner Bot*',
 premium: '*Fitur Ini Hanya Untuk User Premium*',
 wait: '*Proses, Mohon Tunggu Sebentar...*',
 success: '*Success*',
 adminbot: '*bot bukan admin kocak!*',
 admin: '*khusus admin dek*!'
}

let fs = require('fs')
let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(`Update ${__filename}`)
delete require.cache[file]
require(file)
})