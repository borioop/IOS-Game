import SwiftUI
import WidgetKit

// The widget itself: when it is drawn and in which sizes. How it looks is in
// CareerCard.swift, what it says comes from the game.
struct Moment: TimelineEntry {
    let date: Date
    let card: CareerCard?
}

struct Diary: TimelineProvider {
    func placeholder(in context: Context) -> Moment { Moment(date: .now, card: .sample(on: .now)) }

    func getSnapshot(in context: Context, completion: @escaping (Moment) -> Void) {
        completion(Moment(date: .now, card: CardBox.read() ?? (context.isPreview ? .sample(on: .now) : nil)))
    }

    // The game writes a new card every time the player leaves it. In between only the
    // task of the day changes, at midnight.
    func getTimeline(in context: Context, completion: @escaping (Timeline<Moment>) -> Void) {
        let card = CardBox.read(), today = Calendar.current.startOfDay(for: .now)
        let mornings = (1...6).compactMap { Calendar.current.date(byAdding: .day, value: $0, to: today) }
        // Before the first unlock the phone keeps the card closed: look again soon.
        guard card != nil else {
            return completion(Timeline(entries: [Moment(date: .now, card: nil)], policy: .after(Date.now.addingTimeInterval(3600))))
        }
        completion(Timeline(entries: ([Date.now] + mornings).map { Moment(date: $0, card: card) }, policy: .atEnd))
    }
}

struct CareerView: View {
    @Environment(\.widgetFamily) private var family
    let moment: Moment

    var body: some View {
        if family == .accessoryRectangular {
            LockFace(card: moment.card).stage { Color.clear }
        } else {
            CardFace(card: moment.card, date: moment.date, wide: family == .systemMedium).stage { Backdrop() }
        }
    }
}

private extension View {
    // From iOS 17 the phone gives the margins and may take the picture away.
    @ViewBuilder
    func stage<Back: View>(@ViewBuilder _ back: () -> Back) -> some View {
        if #available(iOS 17.0, *) {
            containerBackground(for: .widget, content: back)
        } else {
            padding(14).frame(maxWidth: .infinity, maxHeight: .infinity).background(back())
        }
    }
}

@main
struct CareerWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "career", provider: Diary()) { CareerView(moment: $0) }
            .configurationDisplayName(Look.say("Twoja kariera", "Your career", "Tu carrera", "Sua carreira", "Deine Karriere", "Ta carrière", "La tua carriera", "Jouw carrière", "Kariyerin", "Kariermu"))
            .description(Look.say("Następny mecz, energia i zadanie dnia.", "Next match, energy and the task of the day.", "Próximo partido, energía y reto del día.", "Próximo jogo, energia e desafio do dia.", "Nächstes Spiel, Energie und Tagesaufgabe.", "Prochain match, énergie et défi du jour.", "Prossima partita, energia e sfida del giorno.", "Volgende wedstrijd, energie en de opdracht van de dag.", "Sıradaki maç, enerji ve günün görevi.", "Laga berikutnya, energi, dan tugas hari ini."))
            .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular])
    }
}
