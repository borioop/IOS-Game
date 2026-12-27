import SwiftUI
import WidgetKit
import Security

// The widget of the Home Screen. The page writes one card (widget68.mjs) when the
// player leaves the game; every word on it is ready. This file belongs to the app,
// which keeps the card, and to the widget, which draws it.
struct CareerCard: Codable, Equatable {
    struct Words: Codable, Equatable {
        var next, energy, task, done: String
    }
    struct Team: Codable, Equatable {
        var name, short, base, trim: String
        var mine: Bool
    }
    struct Match: Codable, Equatable {
        var title, league, `where`: String
        var teams: [Team]
    }
    struct Chore: Codable, Equatable {
        var date, goal, reward: String
        var done: Bool
    }
    var words: Words
    var energy: Int
    var place, league: String
    var tasks: [Chore]
    var match: Match?

    // The task belongs to a real day of the player's own calendar.
    func task(on date: Date) -> Chore? {
        let day = Calendar(identifier: .gregorian).dateComponents([.year, .month, .day], from: date)
        let key = String(format: "%04d-%02d-%02d", day.year ?? 0, day.month ?? 0, day.day ?? 0)
        return tasks.first { $0.date == key }
    }
}

// One entry of the phone's keychain, in the group both the app and the widget may
// open (keychain-access-groups in the two entitlements files). The first group of
// that list is where a new entry goes, so no group has to be named here.
enum CardBox {
    private static let place: [CFString: Any] = [
        kSecClass: kSecClassGenericPassword,
        kSecAttrService: "onetouch.widget",
        kSecAttrAccount: "card"
    ]

    static func read() -> CareerCard? {
        guard let kept = data() else { return nil }
        return try? JSONDecoder().decode(CareerCard.self, from: kept)
    }

    static func data() -> Data? {
        var found: CFTypeRef?
        let query = place.merging([kSecReturnData: true]) { $1 }
        guard SecItemCopyMatching(query as CFDictionary, &found) == errSecSuccess else { return nil }
        return found as? Data
    }

    // An empty text: there is no career, the widget goes back to its first picture.
    @discardableResult
    static func write(_ text: String) -> Bool {
        let new = Data(text.utf8)
        guard new != data() ?? Data() else { return true }
        SecItemDelete(place as CFDictionary)
        guard !new.isEmpty else { return true }
        // The widget draws while the phone is locked as well, after its first unlock.
        let entry = place.merging([
            kSecValueData: new,
            kSecAttrAccessible: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        ]) { $1 }
        return SecItemAdd(entry as CFDictionary, nil) == errSecSuccess
    }
}

enum Look {
    static let ink = Color(red: 0.012, green: 0.031, blue: 0.098)
    static let sky = Color(red: 0.055, green: 0.165, blue: 0.361)
    static let lime = Color(red: 0.859, green: 1, blue: 0.255)
    static let orange = Color(red: 1, green: 0.384, blue: 0.22)
    static let soft = Color(red: 0.78, green: 0.86, blue: 0.96)
    // The app borrows the font and the pictures of the widget to look at it in a test.
    static var bundle = Bundle.main

    static func font(_ size: CGFloat) -> Font { .custom("OneTouchDisplay-ExtraBoldItalic", fixedSize: size) }

    // The languages of the game, in the order of every list of words below.
    static let tongue: Int = {
        let first = String((Bundle.main.preferredLocalizations.first ?? "en").prefix(2))
        return ["pl", "en", "es", "pt", "de", "fr", "it", "nl", "tr", "id"].firstIndex(of: first) ?? 1
    }()

    static func say(_ words: String...) -> String { words[tongue] }
}

private extension Color {
    init(hex: String) {
        let n = UInt32(hex.dropFirst(), radix: 16) ?? 0x286be5
        self.init(red: Double(n >> 16 & 255) / 255, green: Double(n >> 8 & 255) / 255, blue: Double(n & 255) / 255)
    }
}

// The same crest as in the game, drawn on the same grid of 64 by 72.
struct Crest: View {
    let team: CareerCard.Team

    var body: some View {
        Canvas { context, size in
            let k = min(size.width / 64, size.height / 72)
            let at = { (x: CGFloat, y: CGFloat) in CGPoint(x: x * k, y: y * k) }
            var shield = Path()
            shield.move(to: at(3, 9))
            shield.addLine(to: at(32, 2))
            shield.addLine(to: at(61, 9))
            shield.addLine(to: at(61, 37))
            shield.addQuadCurve(to: at(32, 70), control: at(61, 56))
            shield.addQuadCurve(to: at(3, 37), control: at(3, 56))
            shield.closeSubpath()
            var stripe = Path()
            stripe.addLines([at(20, 8), at(32, 5), at(44, 8), at(44, 58), at(32, 66), at(20, 58)])
            stripe.closeSubpath()
            context.fill(shield, with: .color(Color(hex: team.base)))
            context.fill(stripe, with: .color(Color(hex: team.trim)))
            context.stroke(shield, with: .color(.white), lineWidth: 2 * k)
            context.fill(Path(CGRect(x: 2 * k, y: 23 * k, width: 60 * k, height: 23 * k)), with: .color(Color(red: 0.027, green: 0.078, blue: 0.169)))
            context.draw(Text(team.short).font(.system(size: 17 * k, weight: .semibold)).foregroundColor(.white), at: at(32, 34.5))
        }
        .aspectRatio(64 / 72, contentMode: .fit)
        .accessibilityHidden(true)
    }
}

// The night stadium behind the card, darker where the words are.
struct Backdrop: View {
    var body: some View {
        ZStack {
            Look.ink
            Image("Stadium", bundle: Look.bundle).resizable().scaledToFill().opacity(0.62)
            LinearGradient(colors: [Look.sky.opacity(0.35), Look.ink.opacity(0.55), Look.ink.opacity(0.92)], startPoint: .top, endPoint: .bottom)
        }
    }
}

// The next match: the host on the left, as everywhere in the game.
struct MatchFace: View {
    let card: CareerCard

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text((card.match?.title ?? card.words.next).uppercased())
                .font(Look.font(17)).foregroundColor(Look.lime).lineLimit(1).minimumScaleFactor(0.7)
            Text(card.match?.where ?? card.league)
                .font(.system(size: 11, weight: .semibold)).foregroundColor(Look.soft).lineLimit(1).minimumScaleFactor(0.8)
            Spacer(minLength: 4)
            if let teams = card.match?.teams {
                HStack(alignment: .top, spacing: 6) {
                    ForEach(teams, id: \.name) { team in
                        VStack(spacing: 3) {
                            Crest(team: team).frame(height: 38)
                            Text(team.name.uppercased())
                                .font(Look.font(13)).foregroundColor(team.mine ? Look.lime : .white)
                                .multilineTextAlignment(.center).lineLimit(2).minimumScaleFactor(0.65)
                        }
                        .frame(maxWidth: .infinity)
                    }
                }
            }
            Spacer(minLength: 4)
            HStack(spacing: 5) {
                Image(systemName: "bolt.fill").font(.system(size: 10)).foregroundColor(Look.lime)
                GeometryReader { room in
                    ZStack(alignment: .leading) {
                        Capsule().fill(.white.opacity(0.2))
                        Capsule().fill(card.energy < 40 ? Look.orange : Look.lime)
                            .frame(width: room.size.width * CGFloat(card.energy) / 100)
                    }
                }
                .frame(height: 5)
                Text("\(card.energy)%").font(Look.font(15)).foregroundColor(.white).fixedSize()
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("\(card.words.energy) \(card.energy)%")
        }
    }
}

// The task of the day and the place in the table.
struct TaskFace: View {
    let card: CareerCard
    let date: Date

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if let task = card.task(on: date) {
                Text(card.words.task.uppercased())
                    .font(Look.font(15)).foregroundColor(Look.orange).lineLimit(1)
                Text(task.goal.uppercased())
                    .font(Look.font(21)).foregroundColor(.white).lineLimit(3).minimumScaleFactor(0.7)
                    .padding(.top, 2)
                Label(task.done ? card.words.done : task.reward, systemImage: task.done ? "checkmark.circle.fill" : "gift.fill")
                    .font(.system(size: 11, weight: .semibold)).foregroundColor(Look.lime)
                    .lineLimit(2).minimumScaleFactor(0.8).padding(.top, 5)
            }
            Spacer(minLength: 4)
            if !card.place.isEmpty {
                Text(card.place.uppercased()).font(Look.font(19)).foregroundColor(.white).lineLimit(1)
            }
            Text(card.league).font(.system(size: 11, weight: .semibold)).foregroundColor(Look.soft).lineLimit(1).minimumScaleFactor(0.8)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

// Before the first career, or before the phone is unlocked for the first time.
struct EmptyFace: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Image("Logo", bundle: Look.bundle).resizable().scaledToFit().frame(maxWidth: 150, maxHeight: 30, alignment: .leading)
            Spacer(minLength: 0)
            Text(Look.say("TWOJA KARIERA CZEKA", "YOUR CAREER AWAITS", "TU CARRERA TE ESPERA", "SUA CARREIRA TE ESPERA", "DEINE KARRIERE WARTET", "TA CARRIÈRE T’ATTEND", "LA TUA CARRIERA TI ASPETTA", "JE CARRIÈRE WACHT", "KARİYERİN SENİ BEKLİYOR", "KARIERMU MENANTI"))
                .font(Look.font(23)).foregroundColor(.white).lineLimit(3).minimumScaleFactor(0.7)
            Text(Look.say("Otwórz grę", "Open the game", "Abre el juego", "Abra o jogo", "Spiel öffnen", "Ouvre le jeu", "Apri il gioco", "Open het spel", "Oyunu aç", "Buka game")).font(.system(size: 12, weight: .semibold)).foregroundColor(Look.lime)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
    }
}

// One line of the lock screen, in the colour the player gave it.
struct LockFace: View {
    let card: CareerCard?

    var body: some View {
        VStack(alignment: .leading, spacing: 1) {
            if let card, let match = card.match {
                Text(match.title.uppercased()).font(Look.font(15)).widgetAccentable().lineLimit(1).minimumScaleFactor(0.7)
                Text(match.teams.map(\.name).joined(separator: " – ")).font(.system(size: 13, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.6)
                Text("\(card.words.energy) \(card.energy)%\(card.place.isEmpty ? "" : " · " + card.place)").font(.system(size: 12)).lineLimit(1).minimumScaleFactor(0.7)
            } else {
                Text("ONE TOUCH").font(Look.font(17)).widgetAccentable()
                Text(Look.say("Twoja kariera czeka", "Your career awaits", "Tu carrera te espera", "Sua carreira te espera", "Deine Karriere wartet", "Ta carrière t’attend", "La tua carriera ti aspetta", "Je carrière wacht", "Kariyerin seni bekliyor", "Kariermu menanti")).font(.system(size: 13))
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct CardFace: View {
    let card: CareerCard?
    let date: Date
    let wide: Bool

    var body: some View {
        if let card {
            HStack(spacing: 16) {
                MatchFace(card: card).frame(maxWidth: .infinity)
                if wide {
                    Rectangle().fill(.white.opacity(0.18)).frame(width: 1)
                    TaskFace(card: card, date: date)
                }
            }
        } else {
            EmptyFace()
        }
    }
}

extension CareerCard {
    // The picture in the gallery of widgets, before there is a career to show.
    static func sample(on date: Date) -> CareerCard {
        let day = Calendar(identifier: .gregorian).dateComponents([.year, .month, .day], from: date)
        return CareerCard(
            words: Words(next: Look.say("Następny mecz", "Next match", "Próximo partido", "Próximo jogo", "Nächstes Spiel", "Prochain match", "Prossima partita", "Volgende wedstrijd", "Sıradaki maç", "Laga berikutnya"), energy: Look.say("Energia", "Energy", "Energía", "Energia", "Energie", "Énergie", "Energia", "Energie", "Enerji", "Energi"), task: Look.say("Zadanie dnia", "Task of the day", "Reto del día", "Desafio do dia", "Tagesaufgabe", "Défi du jour", "Sfida del giorno", "Opdracht van de dag", "Günün görevi", "Tugas hari ini"), done: Look.say("Zrobione", "Done", "Hecho", "Feito", "Geschafft", "Fait", "Fatto", "Klaar", "Tamam", "Selesai")),
            energy: 82, place: Look.say("3. miejsce", "3rd place", "3.º puesto", "3º lugar", "Platz 3", "3e place", "3º posto", "3e plaats", "3. sıra", "Peringkat 3"), league: Look.say("Liga Polska 1", "Polish League 1", "Liga Polaca 1", "Liga Polonesa 1", "Polnische Liga 1", "Ligue polonaise 1", "Lega Polacca 1", "Poolse Liga 1", "Polonya Ligi 1", "Liga Polandia 1"),
            tasks: [Chore(
                date: String(format: "%04d-%02d-%02d", day.year ?? 0, day.month ?? 0, day.day ?? 0),
                goal: Look.say("Podaj celnie 3 razy", "Complete 3 passes", "Completa 3 pases", "Acerte 3 passes", "3 Pässe anbringen", "Réussis 3 passes", "Completa 3 passaggi", "Geef 3 goede passes", "3 isabetli pas ver", "Lepaskan 3 umpan akurat"),
                reward: Look.say("Pieniądze i drużyna +2", "Money and team +2", "Dinero y equipo +2", "Dinheiro e time +2", "Geld und Team +2", "Argent et équipe +2", "Soldi e squadra +2", "Geld en team +2", "Para ve takım +2", "Uang dan tim +2"), done: false
            )],
            match: Match(title: Look.say("Kolejka 12", "Round 12", "Jornada 12", "Rodada 12", "12. Spieltag", "12e journée", "12ª giornata", "Speelronde 12", "12. hafta", "Pekan 12"), league: Look.say("Liga Polska 1", "Polish League 1", "Liga Polaca 1", "Liga Polonesa 1", "Polnische Liga 1", "Ligue polonaise 1", "Lega Polacca 1", "Poolse Liga 1", "Polonya Ligi 1", "Liga Polandia 1"), where: Look.say("U siebie", "Home", "En casa", "Em casa", "Heimspiel", "À domicile", "In casa", "Thuis", "İç saha", "Kandang"), teams: [
                Team(name: "Syrena Warszawa", short: "SW", base: "#00703C", trim: "#FFFFFF", mine: true),
                Team(name: "Jura Częstochowa", short: "JC", base: "#D71920", trim: "#0A4DA2", mine: false)
            ])
        )
    }
}
