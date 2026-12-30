// v90: first names and surnames of the players from the Netherlands and Scotland, the
// same format as localNames in world.mjs: two strings, split with split(' ').
// A surname of two words holds a space that never breaks (\u00a0), so it stays one piece
// in the pool, in the lists and on the shirt, where name.split(' ').at(-1) is read.
// Every first name meets every surname and no pair is a known person: names90.test.mjs.
// 34 and 32 surnames share no divisor with the 61 of rosterName, so a team never has one twice.
export const names90={
 Holandia:['Daan Sem Bram Thijs Joost Niels Stijn Jelle Wout Floris Gijs Pim Teun Hidde Wessel Sjoerd Jurre Koen','Hagedoorn Kloosterman Oosterhuis Middelkoop Tuinstra Zandstra Overwater Blokland Slagter Wolbers Spijkerman Haverkamp Kortekaas Nagtegaal Brandsma Elzinga Reitsma Winkelman Eggink Noordhoek Rijksen Buitenhuis Tamminga Ruitenberg Kastelein Lankhorst Grootveld van\u00a0Laar de\u00a0Waard van\u00a0Delden ter\u00a0Braak de\u00a0Kruif de\u00a0Regt van\u00a0Meurs'],
 Szkocja:['Callum Euan Fraser Ross Cameron Finlay Rory Blair Struan Gregor Murdo Keir Duncan Greig Kyle Craig Connor Ryan','McCrindle McKendrick McKerrow McRobbie McGlashan McClymont McKechnie McInally McWhinnie MacNab MacKellar Arbuckle Braidwood Cairncross Kinloch Moncrieff Pitcairn Struthers Wardlaw Girdwood Learmonth Wedderburn Dalgarno Fairgrieve Raeburn Tweedie Lochhead Rattray Smeaton Dinwoodie Bannerman Haddow'],
}
