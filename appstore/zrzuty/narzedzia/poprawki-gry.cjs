// What the game of package 90 (gra/, read only) still writes wrongly on the screens of the store pictures. The captures of the
// career (ekrany.cjs, ekrany-pad.cjs) show it as it must be in the game: a picture with one of these lines goes to the
// shops only with or after a package that has the same line.
//   tr 10  lang78/tr.txt line 6349: the phrase ends before its second sentence, so the verb of the first one lands behind the second
//   pt 10  lang78/pt.txt line 4674: in Brazil "pegar o pênalti" is what the goalkeeper does, the taker "bate"
//   tr 08  poster361.mjs, side(): a club whose name is not Turkish keeps its letters in capitals (BRIGHTON, not BRİGHTON), as crest44 does
const LISTA={
 tr:[['wziął {}.|İki golün var ama sondaki penaltıyı {1} kullandı.','wziął {}. W szatni pyta, czy się gniewasz.|İki golün var ama sondaki penaltıyı {1} kullandı. Soyunma odasında, bana kızdın mı diye soruyor.'],
  ["'<strong>'+esc(team(id))+'</strong>'+(id===f.me","'<strong lang=\"en\">'+esc(team(id))+'</strong>'+(id===f.me"]],
 pt:[['Você fez dois gols, mas quem pegou o pênalti no fim foi','Você fez dois gols, mas quem bateu o pênalti no fim foi']]
}
module.exports=(app,lang)=>{for(const [a,b] of LISTA[lang]||[]){if(app.includes(b))continue;if(!app.includes(a))throw Error('poprawki-gry.cjs: not in the game: '+a);app=app.replaceAll(a,b)}return app}
