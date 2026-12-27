// The languages of the pictures in the shops. The first argument of the scripts can choose:
// one language ("de"), several ("de,es,fr") or, left out, all of them.
const locale={pl:'pl-PL',en:'en-GB',de:'de-DE',es:'es-ES',fr:'fr-FR',it:'it-IT',pt:'pt-BR',nl:'nl-NL',tr:'tr-TR',id:'id-ID'},all=Object.keys(locale)
const chosen=/^(?:pl|en|de|es|fr|it|pt|nl|tr|id)(?:,(?:pl|en|de|es|fr|it|pt|nl|tr|id))*$/
module.exports={locale,all,
 pick:text=>chosen.test(text||'')?text.split(','):all,
 // The man on the shirt, and the money of the shop pictures.
 player:lang=>lang==='pl'?'Jan Lis':'Alex Fox',coin:lang=>lang==='pl'?'PLN':'EUR',
 // What the aim says when the kick will be a shot, not a pass.
 shoots:/Strza|Shot|Wolej|Volley|Głow|Head|Schuss|Kopfball|Tiro|Volea|Cabez|Tir\b|Volée|Tête|Al volo|testa|Chute|Voleio|Cabece|Schot|Kopbal|Omhaal|Şut|Vuruş|Kafa|Vole|Tembak|Tendang|Voli|Sundul/i}
