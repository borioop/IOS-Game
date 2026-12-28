// The App Store page in languages beyond Polish and British English (APP_STORE.md):
// node ios/languages.mjs <directory with key.json>
// Every language has its own name after "One-Touch:". Words of the name and of the line below
// it are never repeated in the keywords: Apple already counts them. The game itself speaks
// each of these languages since version 78, Dutch, Turkish and Indonesian since 82, and every description says so near the top.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
import {pictures} from './store.mjs'
const privacy='https://one-touch-game.pl/en/privacy/',help='https://one-touch-game.pl/en/'
export const languages=[
{locale:'en-US',name:'One-Touch: Soccer Career',subtitle:'Football player life simulator',
keywords:'striker,kick,penalty,goal,shoot,dribble,league,cup,transfer,coach,academy,legend,story,rpg,offline',
promotionalText:'You are sixteen and have one trial at an academy. The rest depends on what you do on the field and off it.',
description:`You start at sixteen, on trial at a soccer academy. You finish as a legend, or as someone who could have been one.

THE FIELD
You play only your own moments: shots, passes, dribbles, tackles, free kicks and penalties. Pull the arrow, choose the direction and the power, then the spot on the ball. Wind, rain, snow, tiredness and the player marking you all matter. A match takes about a minute and a half.

RELATIONSHIPS
The coach, the locker room, the fans and the sponsors remember what you do. The coach's trust gives you a place in the team, and without it you sit on the bench. Teammates have characters of their own, and a coach who believes in you may take you to a new club.

PRIVATE LIFE
Family, a friend from the old neighborhood, a girlfriend, a home and studies. You have one free evening between matches and you decide who gets it.

DECISIONS
Hundreds of questions from the locker room, the media and home. Your answers have a price, and some of them come back years later.

CAREER
Six countries, 21 leagues and over 480 fictional clubs. Promotion, relegation, cups, the national team, transfers, negotiations, injuries, investments and a farewell match. There are over 1100 medals to win.

SOMETHING NEW EVERY DAY
One task a day, done in the ordinary matches of your career. A day you miss takes nothing away.

IPHONE AND IPAD
Your career moves between devices through iCloud, and 44 achievements and four leaderboards wait in Game Center. On an iPad the game uses the whole screen, upright and on its side.

FAIR PLAY
You cannot buy a win here. An ad can double your pay if you ask for one. From the second season a short ad also appears once in five matches, and One Touch Pro, a one-time purchase, removes them all. The game works offline and without an account, in English, Spanish, Portuguese, German, French, Italian, Dutch, Turkish, Indonesian and Polish.

Clubs, competitions and players are fictional.`},
{locale:'de-DE',name:'One-Touch: Fußball-Karriere',subtitle:'Simulator: Leben als Fußballer',
keywords:'fussball,profi,spieler,stürmer,elfmeter,freistoß,liga,pokal,transfer,trainer,tor,offline',
promotionalText:'Du bist sechzehn und hast ein einziges Probetraining. Alles Weitere hängt davon ab, was du auf dem Platz und daneben tust.',
description:`Du beginnst mit sechzehn beim Probetraining einer Akademie. Du endest als Legende oder als jemand, der eine hätte werden können.

Das ganze Spiel ist auf Deutsch, außerdem auf Englisch, Spanisch, Französisch, Italienisch, Portugiesisch, Niederländisch, Türkisch, Indonesisch und Polnisch.

AUF DEM PLATZ
Du spielst nur deine eigenen Szenen: Schüsse, Pässe, Dribblings, Zweikämpfe, Freistöße und Elfmeter. Du ziehst den Pfeil, wählst Richtung und Kraft und dann den Punkt am Ball. Wind, Regen, Schnee, Müdigkeit und dein Gegenspieler zählen mit. Ein Spiel dauert rund anderthalb Minuten.

BEZIEHUNGEN
Trainer, Kabine, Fans und Sponsoren merken sich, was du tust. Das Vertrauen des Trainers bringt dich in die Startelf, ohne es sitzt du auf der Bank.

PRIVATLEBEN
Familie, ein Freund aus Kindertagen, die Freundin, ein Zuhause und die Schule. Zwischen zwei Spielen hast du einen freien Abend und entscheidest, wem er gehört.

ENTSCHEIDUNGEN
Hunderte Fragen aus Kabine, Medien und Familie. Antworten haben Folgen, und manche kommen Jahre später zurück.

KARRIERE
Sechs Länder, 21 Ligen und über 480 erfundene Vereine. Aufstieg, Abstieg, Pokale, Nationalmannschaft, Wechsel, Verhandlungen, Verletzungen und ein Abschiedsspiel. Über 1100 Medaillen warten.

IPHONE UND IPAD
Deine Karriere wandert über iCloud von Gerät zu Gerät. In Game Center gibt es 44 Erfolge und vier Bestenlisten.

FAIR
Siege kann man hier nicht kaufen. Werbung kann deinen Lohn verdoppeln, wenn du es willst. Ab der zweiten Saison erscheint außerdem alle fünf Spiele eine kurze Werbung, und One Touch Pro, ein einmaliger Kauf, entfernt sie ganz. Das Spiel läuft offline und ohne Konto.

Vereine, Wettbewerbe und Spieler sind erfunden.`},
{locale:'fr-FR',name:'One-Touch: Carrière de Foot',subtitle:'Simulateur de footballeur',
keywords:'football,joueur,buteur,but,penalty,coup franc,ligue,coupe,transfert,entraineur,vie,hors ligne',
promotionalText:'Tu as seize ans et un seul essai dans un centre de formation. La suite dépend de ce que tu feras sur le terrain et en dehors.',
description:`Tu commences à seize ans, à l'essai dans un centre de formation. Tu finis en légende, ou comme celui qui aurait pu en devenir une.

Tout le jeu est en français. Il existe aussi en anglais, espagnol, portugais, allemand, italien, néerlandais, turc, indonésien et polonais.

LE TERRAIN
Tu ne joues que tes propres actions : tirs, passes, dribbles, tacles, coups francs et penalties. Étire la flèche, choisis la direction et la puissance, puis l'endroit où frapper le ballon. Le vent, la pluie, la neige, la fatigue et ton défenseur comptent. Un match dure environ une minute et demie.

LES RELATIONS
L'entraîneur, le vestiaire, les supporters et les sponsors se souviennent de ce que tu fais. La confiance de l'entraîneur te donne une place dans l'équipe. Sans elle, c'est le banc.

LA VIE PRIVÉE
La famille, un ami d'enfance, une petite amie, une maison et les études. Entre deux matchs, tu as une soirée libre et tu décides à qui tu la donnes.

LES CHOIX
Des centaines de questions venues du vestiaire, des médias et de la maison. Tes réponses ont un prix, et certaines reviennent des années plus tard.

LA CARRIÈRE
Six pays, 21 championnats et plus de 480 clubs imaginaires. Montées, descentes, coupes, équipe nationale, transferts, négociations, blessures et un match d'adieu. Plus de 1100 médailles à gagner.

IPHONE ET IPAD
Ta carrière passe d'un appareil à l'autre avec iCloud. 44 succès et quatre classements t'attendent dans Game Center.

FRANC JEU
On n'achète pas la victoire ici. Une publicité peut doubler ton salaire si tu le demandes. À partir de la deuxième saison, une courte publicité apparaît aussi tous les cinq matchs, et One Touch Pro, un achat unique, les supprime toutes. Le jeu fonctionne hors ligne et sans compte.

Les clubs, les compétitions et les joueurs sont imaginaires.`},
{locale:'es-ES',name:'One-Touch: Carrera de Fútbol',subtitle:'Simulador: vida de futbolista',
keywords:'futbol,jugador,delantero,gol,penalti,tiro libre,liga,copa,fichajes,entrenador,cantera,offline',
promotionalText:'Tienes dieciséis años y una sola prueba en la cantera de un club. El resto depende de lo que hagas en el campo y fuera de él.',
description:`Empiezas con dieciséis años, a prueba en la cantera de un club. Terminas como leyenda o como alguien que pudo haberlo sido.

Todo el juego está en español. También está en inglés, portugués, francés, italiano, alemán, neerlandés, turco, indonesio y polaco.

EL CAMPO
Juegas solo tus propias jugadas: disparos, pases, regates, entradas, tiros libres y penaltis. Tiras de la flecha, eliges la dirección y la potencia, y después el punto del balón. Cuentan el viento, la lluvia, la nieve, el cansancio y quien te marca. Un partido dura cerca de minuto y medio.

RELACIONES
El entrenador, el vestuario, la afición y los patrocinadores recuerdan lo que haces. La confianza del entrenador te da un sitio en el equipo; sin ella, te quedas en el banquillo.

VIDA PRIVADA
La familia, un amigo del barrio, una novia, una casa y los estudios. Tienes una noche libre entre partidos y decides a quién se la das.

DECISIONES
Cientos de preguntas del vestuario, de la prensa y de casa. Tus respuestas tienen un precio, y algunas vuelven años después.

CARRERA
Seis países, 21 ligas y más de 480 clubes ficticios. Ascensos, descensos, copas, selección, fichajes, negociaciones, lesiones y un partido de despedida. Hay más de 1100 medallas.

IPHONE Y IPAD
Tu carrera pasa de un dispositivo a otro con iCloud. En Game Center te esperan 44 logros y cuatro clasificaciones.

JUEGO LIMPIO
Aquí no se compran victorias. Un anuncio puede doblar tu sueldo si tú lo pides. Desde la segunda temporada también aparece un anuncio corto cada cinco partidos, y One Touch Pro, una compra única, los quita todos. El juego funciona sin conexión y sin cuenta.

Los clubes, las competiciones y los jugadores son ficticios.`},
{locale:'es-MX',name:'One-Touch: Carrera de Fútbol',subtitle:'Simulador: vida de futbolista',
keywords:'futbol,jugador,delantero,gol,penal,tiro libre,liga,copa,fichajes,entrenador,soccer,offline',
promotionalText:'Tienes dieciséis años y una sola prueba en la academia de un club. Lo demás depende de lo que hagas en la cancha y fuera de ella.',
description:`Empiezas a los dieciséis años, a prueba en la academia de un club. Terminas como leyenda o como alguien que pudo haberlo sido.

Todo el juego está en español. También está en inglés, portugués, francés, italiano, alemán, neerlandés, turco, indonesio y polaco.

LA CANCHA
Juegas solo tus propias jugadas: tiros, pases, regates, barridas, tiros libres y penales. Jalas la flecha, eliges la dirección y la potencia, y luego el punto del balón. Cuentan el viento, la lluvia, la nieve, el cansancio y quien te marca. Un partido dura cerca de minuto y medio.

RELACIONES
El entrenador, el vestidor, la afición y los patrocinadores recuerdan lo que haces. La confianza del entrenador te da un lugar en el equipo; sin ella, te quedas en la banca.

VIDA PRIVADA
La familia, un amigo del barrio, una novia, una casa y los estudios. Tienes una noche libre entre partidos y decides a quién se la das.

DECISIONES
Cientos de preguntas del vestidor, de la prensa y de tu casa. Tus respuestas tienen un precio, y algunas regresan años después.

CARRERA
Seis países, 21 ligas y más de 480 clubes ficticios. Ascensos, descensos, copas, selección, fichajes, negociaciones, lesiones y un partido de despedida. Hay más de 1100 medallas.

IPHONE Y IPAD
Tu carrera pasa de un dispositivo a otro con iCloud. En Game Center te esperan 44 logros y cuatro tablas de posiciones.

JUEGO LIMPIO
Aquí no se compran victorias. Un anuncio puede duplicar tu sueldo si tú lo pides. Desde la segunda temporada también aparece un anuncio corto cada cinco partidos, y One Touch Pro, una compra única, los quita todos. El juego funciona sin conexión y sin cuenta.

Los clubes, las competencias y los jugadores son ficticios.`},
{locale:'it',name:'One-Touch: Carriera nel Calcio',subtitle:'Simulatore: vita da calciatore',
keywords:'giocatore,attaccante,gol,rigore,punizione,campionato,coppa,mercato,allenatore,bomber,offline',
promotionalText:'Hai sedici anni e un solo provino nel vivaio di un club. Il resto dipende da quello che farai in campo e fuori.',
description:`Cominci a sedici anni, in prova nel vivaio di un club. Finisci da leggenda, o da chi avrebbe potuto diventarlo.

Tutto il gioco è in italiano. C'è anche in inglese, spagnolo, portoghese, francese, tedesco, olandese, turco, indonesiano e polacco.

IL CAMPO
Giochi solo le tue azioni: tiri, passaggi, dribbling, contrasti, punizioni e rigori. Trascini la freccia, scegli la direzione e la potenza, poi il punto del pallone. Contano il vento, la pioggia, la neve, la stanchezza e chi ti marca. Una partita dura circa un minuto e mezzo.

I RAPPORTI
L'allenatore, lo spogliatoio, i tifosi e gli sponsor ricordano quello che fai. La fiducia dell'allenatore ti dà un posto in squadra; senza, resti in panchina.

LA VITA PRIVATA
La famiglia, un amico d'infanzia, una ragazza, una casa e lo studio. Hai una sera libera tra una partita e l'altra e decidi a chi dedicarla.

LE SCELTE
Centinaia di domande dallo spogliatoio, dai giornalisti e da casa. Le risposte hanno un prezzo, e alcune tornano dopo anni.

LA CARRIERA
Sei paesi, 21 campionati e oltre 480 club inventati. Promozioni, retrocessioni, coppe, nazionale, trasferimenti, trattative, infortuni e una partita d'addio. Ci sono oltre 1100 medaglie da vincere.

IPHONE E IPAD
La carriera passa da un dispositivo all'altro con iCloud. In Game Center ti aspettano 44 obiettivi e quattro classifiche.

GIOCO PULITO
Qui le vittorie non si comprano. Una pubblicità può raddoppiare lo stipendio, se lo chiedi tu. Dalla seconda stagione compare anche una breve pubblicità ogni cinque partite, e One Touch Pro, un acquisto una tantum, le toglie tutte. Il gioco funziona senza connessione e senza account.

Club, competizioni e giocatori sono inventati.`},
{locale:'pt-BR',name:'One-Touch: Carreira no Futebol',subtitle:'Simulador de vida de jogador',
keywords:'atacante,gol,pênalti,falta,liga,copa,transferência,técnico,craque,boleiro,offline',
promotionalText:'Você tem dezesseis anos e uma única chance na peneira de um clube. O resto depende do que você fizer dentro e fora de campo.',
description:`Você começa aos dezesseis anos, na peneira da base de um clube. Termina como lenda, ou como alguém que poderia ter sido uma.

O jogo inteiro está em português do Brasil. Também está em inglês, espanhol, francês, italiano, alemão, holandês, turco, indonésio e polonês.

O CAMPO
Você joga só os seus próprios lances: chutes, passes, dribles, desarmes, faltas e pênaltis. Puxe a seta, escolha a direção e a força e depois o ponto da bola. Contam o vento, a chuva, a neve, o cansaço e quem marca você. Uma partida dura cerca de um minuto e meio.

RELAÇÕES
O técnico, o vestiário, a torcida e os patrocinadores se lembram do que você faz. A confiança do técnico garante um lugar no time; sem ela, você fica no banco.

VIDA PESSOAL
A família, um amigo de infância, uma namorada, uma casa e os estudos. Você tem uma noite livre entre as partidas e decide com quem vai passar.

DECISÕES
Centenas de perguntas do vestiário, da imprensa e de casa. As respostas têm um preço, e algumas voltam anos depois.

CARREIRA
Seis países, 21 ligas e mais de 480 clubes fictícios. Acessos, rebaixamentos, copas, seleção, transferências, negociações, lesões e um jogo de despedida. São mais de 1100 medalhas.

IPHONE E IPAD
Sua carreira passa de um aparelho para outro pelo iCloud. No Game Center esperam 44 conquistas e quatro rankings.

JOGO LIMPO
Aqui não se compram vitórias. Um anúncio pode dobrar seu salário, se você pedir. A partir da segunda temporada, um anúncio curto também aparece a cada cinco partidas, e o One Touch Pro, uma compra única, remove todos. O jogo funciona sem internet e sem conta.

Os clubes, as competições e os jogadores são fictícios.`},
{locale:'nl-NL',name:'One-Touch: Voetbalcarrière',subtitle:'Simulator: leven als prof',
keywords:'voetbal,voetballer,spits,goal,penalty,vrije trap,competitie,beker,transfer,trainer,offline',
promotionalText:'Je bent zestien en krijgt één proeftraining bij een jeugdopleiding. De rest hangt af van wat je op het veld en daarbuiten doet.',
description:`Je begint op je zestiende met een proeftraining bij een jeugdopleiding. Je eindigt als legende, of als iemand die er een had kunnen worden.

Het hele spel is in het Nederlands. Je kunt ook kiezen voor Engels, Duits, Frans, Spaans, Portugees, Italiaans, Turks, Indonesisch en Pools.

OP HET VELD
Je speelt alleen je eigen acties: schoten, passes, dribbels, tackles, vrije trappen en penalty's. Trek aan de pijl, kies de richting en de kracht en daarna de plek op de bal. Wind, regen, sneeuw, vermoeidheid en je directe tegenstander tellen allemaal mee. Een wedstrijd duurt ongeveer anderhalve minuut.

RELATIES
De trainer, de kleedkamer, de fans en de sponsors onthouden wat je doet. Met het vertrouwen van de trainer sta je in de basis, zonder dat vertrouwen zit je op de bank.

PRIVÉLEVEN
Familie, een jeugdvriend, een vriendin, een huis en een studie. Tussen twee wedstrijden heb je één vrije avond en jij bepaalt wie die krijgt.

KEUZES
Honderden vragen uit de kleedkamer, van de media en van thuis. Je antwoorden hebben een prijs, en sommige komen jaren later terug.

CARRIÈRE
Zes landen, 21 competities en meer dan 480 fictieve clubs. Promotie, degradatie, bekers, de nationale ploeg, transfers, onderhandelingen, blessures en een afscheidswedstrijd. Er zijn meer dan 1100 medailles te winnen.

IPHONE EN IPAD
Je carrière gaat via iCloud mee van het ene naar het andere apparaat. In Game Center wachten 44 prestaties en vier ranglijsten.

EERLIJK SPEL
Een overwinning kun je hier niet kopen. Een advertentie kan je salaris verdubbelen, als jij dat wilt. Vanaf het tweede seizoen verschijnt er ook één keer per vijf wedstrijden een korte advertentie, en One Touch Pro, een eenmalige aankoop, haalt ze allemaal weg. Het spel werkt offline en zonder account.

Clubs, competities en spelers zijn fictief.`},
{locale:'tr',name:'One-Touch: Futbol Kariyeri',subtitle:'Futbolcu hayatı simülasyonu',
keywords:'forvet,gol,penaltı,frikik,şut,çalım,lig,kupa,transfer,teknik direktör,maç,top,oyun,internetsiz',
promotionalText:'On altı yaşındasın ve altyapı seçmelerinde tek bir şansın var. Gerisi sahada ve saha dışında yaptıklarına bağlı.',
description:`On altı yaşında, bir altyapının seçmelerinde başlıyorsun. Sonunda ya bir efsane oluyorsun ya da olabilecekken olamayan biri.

Oyunun tamamı Türkçe. Ayrıca İngilizce, Almanca, Fransızca, İspanyolca, Portekizce, İtalyanca, Felemenkçe, Endonezce ve Lehçe seçenekleri var.

SAHA
Yalnızca kendi pozisyonlarını oynuyorsun: şut, pas, çalım, top kapma, frikik ve penaltı. Oku çek, yönü ve gücü seç, sonra topa vuracağın noktayı belirle. Rüzgâr, yağmur, kar, yorgunluk ve seni tutan rakip, hepsinin etkisi var. Bir maç yaklaşık bir buçuk dakika sürüyor.

İLİŞKİLER
Hoca, soyunma odası, taraftar ve sponsorlar yaptıklarını unutmuyor. Hocanın güveni seni ilk 11’e taşıyor, o güven yoksa kulübede oturuyorsun.

ÖZEL HAYAT
Ailen, mahalleden bir arkadaşın, kız arkadaşın, evin ve derslerin. İki maç arasında tek bir boş akşamın var ve onu kime ayıracağına sen karar veriyorsun.

KARARLAR
Soyunma odasından, basından ve evden gelen yüzlerce soru. Verdiğin cevapların bir bedeli var, bazıları yıllar sonra karşına çıkıyor.

KARİYER
Altı ülke, 21 lig ve 480’den fazla kurgusal kulüp. Yükselme, küme düşme, kupalar, milli takım, transferler, pazarlıklar, sakatlıklar ve bir veda maçı. Kazanılacak 1100’den fazla madalya var.

IPHONE VE IPAD
Kariyerin iCloud ile bir cihazdan diğerine geçiyor. Game Center’da 44 başarı ve dört sıralama seni bekliyor.

ADİL OYUN
Burada galibiyet satın alınmaz. İstersen bir reklam maaşını ikiye katlayabilir. İkinci sezondan itibaren her beş maçta bir kısa bir reklam da çıkıyor; tek seferlik bir satın alma olan One Touch Pro bunların hepsini kaldırıyor. Oyun internetsiz ve hesap açmadan çalışıyor.

Kulüpler, turnuvalar ve oyuncular kurgusaldır.`},
{locale:'id',name:'One-Touch: Karier Sepak Bola',subtitle:'Simulator hidup pemain bola',
keywords:'sepakbola,striker,gol,penalti,tendangan bebas,liga,piala,transfer,pelatih,timnas,game,offline',
promotionalText:'Umurmu enam belas tahun dan kamu cuma punya satu kesempatan seleksi di akademi. Sisanya tergantung aksimu di dalam dan di luar lapangan.',
description:`Kamu memulai di usia enam belas tahun, ikut seleksi di sebuah akademi. Di akhir cerita kamu jadi legenda, atau orang yang seharusnya bisa jadi legenda.

Seluruh game ini berbahasa Indonesia. Tersedia juga dalam bahasa Inggris, Spanyol, Portugis, Jerman, Prancis, Italia, Belanda, Turki, dan Polandia.

DI LAPANGAN
Kamu hanya memainkan momenmu sendiri: tembakan, umpan, dribel, tekel, tendangan bebas, dan penalti. Tarik panahnya, pilih arah dan tenaga, lalu titik sentuh di bola. Angin, hujan, salju, kelelahan, dan pemain yang menjagamu ikut berpengaruh. Satu laga berlangsung sekitar satu setengah menit.

HUBUNGAN
Pelatih, ruang ganti, suporter, dan sponsor ingat semua yang kamu lakukan. Kepercayaan pelatih memberimu tempat di starting XI. Tanpa itu, kamu duduk di bangku cadangan.

KEHIDUPAN PRIBADI
Keluarga, sahabat masa kecil, pacar, rumah, dan sekolah. Di antara dua laga ada satu malam bebas, dan kamu yang memutuskan malam itu untuk siapa.

KEPUTUSAN
Ratusan pertanyaan dari ruang ganti, media, dan rumah. Setiap jawaban ada harganya, dan sebagian kembali bertahun-tahun kemudian.

KARIER
Enam negara, 21 liga, dan lebih dari 480 klub fiktif. Promosi, degradasi, piala, timnas, transfer, negosiasi, cedera, dan laga perpisahan. Ada lebih dari 1100 medali untuk diraih.

IPHONE DAN IPAD
Kariermu berpindah antarperangkat lewat iCloud. Di Game Center menanti 44 pencapaian dan empat papan peringkat.

MAIN BERSIH
Kemenangan tidak dijual di sini. Satu iklan bisa menggandakan gajimu kalau kamu mau. Mulai musim kedua, iklan singkat juga muncul setiap lima laga, dan One Touch Pro, pembelian sekali saja, menghapus semuanya. Game ini bisa dimainkan offline dan tanpa akun.

Klub, kompetisi, dan pemain di game ini fiktif.`}
]
const link=(type,id)=>({data:{type,id}})
export async function fill(ask,say=console.log){
  const app=(await ask('v1/apps?filter[bundleId]='+bundle)).data[0].id
  const version=(await ask('v1/apps/'+app+'/appStoreVersions?limit=5')).data.find(v=>['PREPARE_FOR_SUBMISSION','READY_FOR_REVIEW','REJECTED','DEVELOPER_REJECTED','METADATA_REJECTED'].includes(v.attributes.appStoreState))
  if(!version)throw Error('No version that can be changed')
  const info=(await ask('v1/apps/'+app+'/appInfos')).data.find(i=>i.attributes.state!=='READY_FOR_DISTRIBUTION')
  const put=async(path,type,parent,id,locale,attributes)=>{
    const old=(await ask(path)).data.find(x=>x.attributes.locale===locale)
    if(old){await ask('v1/'+type+'/'+old.id,'PATCH',{data:{type,id:old.id,attributes}});return old.id}
    return (await ask('v1/'+type,'POST',{data:{type,attributes:{locale,...attributes},relationships:{[parent]:link(parent+'s',id)}}})).data.id
  }
  for(const l of languages){
    await put('v1/appInfos/'+info.id+'/appInfoLocalizations?limit=50','appInfoLocalizations','appInfo',info.id,l.locale,{name:l.name,subtitle:l.subtitle,privacyPolicyUrl:privacy})
    const place=await put('v1/appStoreVersions/'+version.id+'/appStoreVersionLocalizations?limit=50','appStoreVersionLocalizations','appStoreVersion',version.id,l.locale,{description:l.description,keywords:l.keywords,promotionalText:l.promotionalText,supportUrl:help,marketingUrl:help})
    await pictures(ask,place,l.locale,fetch,say)
    say(l.locale+' ok')
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8'))
  await fill(client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))}))
}
