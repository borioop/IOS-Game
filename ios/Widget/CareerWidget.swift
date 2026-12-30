import SwiftUI
import WidgetKit

// The widget itself: when it is drawn and in which sizes. How it looks is in
// CareerCard.swift, what it says comes from the game.
struct Moment: TimelineEntry {
    let date: Date
    let card: CareerCard?
}

struct Diary: TimelineProvider {
    func placeholder(in context: Context) -> Moment { Moment(date: .now, card: .sample()) }

    func getSnapshot(in context: Context, completion: @escaping (Moment) -> Void) {
        completion(Moment(date: .now, card: CardBox.read() ?? (context.isPreview ? .sample() : nil)))
    }

    // The game writes a new card and calls the widget every time the player leaves it.
    func getTimeline(in context: Context, completion: @escaping (Timeline<Moment>) -> Void) {
        let card = CardBox.read()
        // Before the first unlock the phone keeps the card closed: look again soon.
        completion(Timeline(entries: [Moment(date: .now, card: card)], policy: card == nil ? .after(Date.now.addingTimeInterval(3600)) : .never))
    }
}

struct CareerView: View {
    @Environment(\.widgetFamily) private var family
    let moment: Moment

    var body: some View {
        if family == .accessoryRectangular {
            LockFace(card: moment.card).stage { Color.clear }
        } else {
            CardFace(card: moment.card, wide: family == .systemMedium).stage { Backdrop() }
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
            .description(Look.say("Następny mecz, energia i ostatni wynik.", "Next match, energy and the last result.", "Próximo partido, energía y último resultado.", "Próximo jogo, energia e último resultado.", "Nächstes Spiel, Energie und letztes Ergebnis.", "Prochain match, énergie et dernier résultat.", "Prossima partita, energia e ultimo risultato.", "Volgende wedstrijd, energie en laatste uitslag.", "Sıradaki maç, enerji ve son sonuç.", "Laga berikutnya, energi, dan hasil terakhir."))
            .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular])
    }
}
