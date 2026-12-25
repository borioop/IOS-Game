"""The order list of the v65 crowd recordings. Run it to write sounds65.json."""
import json
from pathlib import Path
TAIL=', no commentary, no instruments except where named, no recognizable song'
S={
 # key: seconds, type, longest, label, trigger, prompt
 'derbyDuel':(12,'chant',12,'Derby · dwie trybuny','losowo w derbach i klasykach, od miasteczka w górę','Thousands of football ultras chanting in unison without a break, one stand sings a deep wordless "oh-oh-oooh", the rival stand answers with aggressive "hey! hey! hey!", booming supporter drum all the way through, stadium echo'),
 'derbyRoar':(10,'crowd',9,'Gol w derbach','gol gospodarzy w derbach i klasyku','Huge football crowd screaming with joy the instant a goal is scored, sustained deafening cheering for ten seconds, thousands of yelling voices, a few firecracker bangs'),
 'villageDerby':(10,'chant',10,'Derby na wsi','losowo w derbach na małym boisku','Hundred local fans at a small village football derby, hoarse shouting, cowbells, one supporter drum, banging on metal fence, mocking laughter, intimate open-air recording'),
 'ourEnd':(12,'chant',12,'Nasz sektor na wyjeździe','losowo na wyjeździe, częściej gdy prowadzicie lub mecz jest ważny','Two thousand travelling football supporters packed in one away corner singing a proud original wordless chant with drum and claps, close perspective, big hostile stadium quiet around them'),
 'ourEndGoal':(9,'crowd',8,'Wasz gol na wyjeździe','gol twojej drużyny na wyjeździe','One away section of football supporters erupting wildly after their team scores, two thousand screaming voices close by, limbs and seats clattering, rest of the big stadium stunned and silent'),
 'finalWalkout':(11,'crowd',10,'Wyjście na finał','początek finału','Giant stadium crowd cheering and applauding louder and louder, eighty thousand excited voices in one long crescendo, shouts, claps and whistles, two distant firework bangs'),
 'nationChant':(12,'chant',12,'Doping dla kadry','losowo w meczach reprezentacji','Huge national team football crowd singing a slow proud original wordless chant in unison, families and men together, deep drum, long warm "ooh oh oh" phrases, giant stadium reverberation'),
 'nervous':(10,'chant',10,'Nerwy na trybunach','ostatni kwadrans meczu o stawkę przy wyniku na styku','Nervous football stadium crowd in the last minutes of a decisive match, tense restless murmur, single anxious shouts, sudden collective gasps, uneven clapping'),
 'urge':(10,'chant',10,'Niosą do wyrównania','ostatni kwadrans, gospodarze przegrywają jednym golem','Football stadium crowd driving their losing team forward, rhythmic stamping feet and loud repeated "hey! hey! hey!" shouts getting faster and louder, desperate hope'),
 'halfEmpty':(10,'chant',10,'Pusty stadion','losowo przy niskiej frekwencji','Small group of two hundred football fans chanting in an almost empty big stadium, thin voices echoing off empty concrete stands and plastic seats, lonely drum'),
 'partyChant':(12,'chant',12,'Święto na trybunach','losowo, gdy gospodarze prowadzą co najmniej trzema golami','Football stadium party during an easy win, thousands of happy supporters bouncing and singing a cheerful original wordless "la la la" chant, laughter, fast claps'),
 'exodus':(8,'chant',8,'Kibice wychodzą','końcówka, gospodarze przegrywają wysoko','Disappointed football fans leaving early, plastic stadium seats flipping up, tired muttering, sparse sarcastic claps, scattered finger whistles, half-empty stand'),
 'titleWin':(12,'crowd',11,'Koniec · cel osiągnięty','koniec wygranego meczu o stawkę','Football stadium in ecstasy at the end of a title-winning match, long overwhelming roar of joy, people crying and hugging, horns, thousands of voices breaking into wordless singing'),
 'whistleWall':(6,'chant',6,'Ściana gwizdów','twój atak, rożny i karny na wyjeździe w ważnym meczu lub przy pełnym stadionie','Deafening wall of shrill human finger whistles from fifty thousand hostile football fans trying to distract an attacker, continuous and piercing, open-air stadium'),
 'freeBuild':(6,'chant',6,'Klaskanie przed rzutem wolnym','wasz rzut wolny u siebie','Football stadium crowd clapping slowly in unison before a free kick, claps accelerating into rolling applause with a rising "ooooh"'),
 'heroChant':(8,'chant',8,'Przyśpiewka dla bohatera','losowo u siebie, gdy trybuny cię lubią albo masz dwa gole','Football stadium saluting its star player, rhythmic clap pattern clap clap clap-clap-clap followed by one huge joyful shout "HEY!", repeated, thousands of voices'),
 'levelRoar':(8,'crowd',7,'Gol na wyrównanie','gol gospodarzy na wyrównanie','Football stadium after an equalising goal, sudden explosive roar mixed with relief, thousands shouting "yes" noises, fast urgent clapping pushing the team for more'),
 'villageWin':(7,'crowd',6,'Koniec · wygrana na wsi','koniec wygranego meczu na wsi','Hundred local football supporters celebrating a win at a small village pitch, warm cheering, clapping along the fence, laughter, one cowbell, intimate open-air recording')
}
out={'model':'eleven_text_to_sound_v3','sounds':{k:dict(seconds=s,type=t,longest=l,keep=1,label=a,trigger=b,prompt=p+TAIL) for k,(s,t,l,a,b,p) in S.items()}}
assert all(len(x['prompt'])<=450 for x in out['sounds'].values())
Path(__file__).with_name('sounds65.json').write_text(json.dumps(out,ensure_ascii=False,indent=1)+'\n')
print(len(S),'sounds',sum(x[0] for x in S.values()),'s')
