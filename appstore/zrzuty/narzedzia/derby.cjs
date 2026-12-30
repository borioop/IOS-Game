// The clubs of the reader's country. A language without a league in the game takes the English ones.
//   (lang)         two rivals of the first league, the first is the club of the hero: the derby (08) and his shirt (10)
//   .wolny(lang)   two rivals for the free kick (03): the board shows three letters of each, so the towns differ
//   .kraj(lang)    [number of a career of the bot, his country] for the shirts (09), see kariera.mjs: many colours, his national team, and no Polish
//                  club outside Poland (the tablet and the open phone have their own numbers: KARIERY in ekrany-pad.cjs)
//                  START=<number> tries another career
const D={pl:[373,360],en:[4,7],de:[260,277],es:[72,82],fr:[317,332],it:[159,165]}
const W={pl:[378,381],de:[262,263],es:[101,103],it:[182,224]}
const K={pl:[3,0],en:[2,1],de:[10,4],es:[7,2],fr:[5,5],it:[2,3],pt:[8,55],nl:[26,25],tr:[25,49],id:[3,142]}
module.exports=lang=>D[lang]||D.en
module.exports.wolny=lang=>W[lang]||D[lang]||D.en
module.exports.kraj=lang=>process.env.START?[+process.env.START,K[lang][1]]:K[lang]
