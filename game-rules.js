// Diese Texte werden vor jedem Spiel angezeigt. Die drei neuen Spiele sind
// als Entwurf schon hinterlegt; freigeschaltet werden sie in einem späteren Paket.
export const GAME_RULES = {
 same: {
  intro: 'Denkt wie die anderen und sammelt gemeinsam Punkte!',
  steps: [
   'Alle sehen dieselbe Frage und schreiben ihre Antwort geheim auf.',
   'Nach Abgabe oder Zeitablauf werden die Antworten gemeinsam aufgedeckt.',
   'Ohne Teams gibt es für jede übereinstimmende Antwort einen Punkt pro weiterer Person.',
   'Im Teammodus gibt es 3 Punkte für vollständig gleiche Teamantworten, bei teilweiser Übereinstimmung 1 Punkt.'
  ]
 },
 hot: {
  intro: 'Wie gut trifft dein Hinweis eine geheime Zahl von 1 bis 10?',
  steps: [
   'Eine Person sieht eine geheime Zahl und gibt passend zur Kategorie einen kurzen Hinweis.',
   'Alle anderen schätzen die Zahl; im Teammodus legt das Team eine Antwort fest.',
   'Genau getroffen: +3; um 1 daneben: +1; um 2 daneben: 0; ab 3 daneben: −2.',
   'Risk verdoppelt Punkte, Second Chance wechselt die Kategorie, Cut blendet vier falsche Zahlen aus – jeder Joker einmal pro Spiel.'
  ]
 },
 imp: {
  intro: 'Finde die Imposter, ohne das gemeinsame geheime Wort zu verraten.',
  steps: [
   'Die meisten erhalten dasselbe geheime Wort; die Imposter erfahren es nicht.',
   'Alle tippen einen Hinweis. Erst danach werden die Hinweise zusammen aufgedeckt.',
   'Diskutiert gemeinsam und stimmt anschließend geheim über eine verdächtige Person ab.',
   'Enttarnte Imposter erhalten eine letzte Chance, das Wort zu erraten.'
  ]
 },
 jeo: {
  intro: 'Ein Wissensduell mit zwei Boards, fünf Kategorien und einem Buzzer.',
  steps: [
   'Wählt ein Feld mit einer Kategorie und einer Punktzahl. Im zweiten Board zählen Fragen doppelt.',
   'Eine Person antwortet zuerst; die Moderation deckt die Lösung auf und bewertet die Antwort.',
   'Nach einer falschen Antwort kann eine zweite Person mit dem Buzzer ihr Glück versuchen.',
   'Richtige Antworten bringen Punkte, falsche können Punkte kosten. Die höchste Punktzahl gewinnt.'
  ]
 },
 weak: {
  intro: 'Beantworte Fragen, schütze deine Herzen und bleibe zuletzt übrig.',
  steps: [
   'Jede noch aktive Person bekommt pro Durchgang zwei offene Wissensfragen.',
   'Die Moderation zeigt die Antwort und markiert richtig oder falsch.',
   'Nach dem vollständigen Durchgang wird ausgewählt, wer ein Herz verliert.',
   'Jede Person startet mit drei Herzen. Wer alle verliert, scheidet aus; die letzte verbleibende Person gewinnt.'
  ]
 },
 who: {
  intro: 'Wer oder was bist du? Finde es durch mündliche Ja/Nein-Fragen heraus.',
  steps: [
   'Alle überlegen sich zufällig zugewiesene Identitäten für jeweils eine andere Person.',
   'Die Zugreihenfolge wird einmal ausgelost und bleibt gleich.',
   'Bei Ja darfst du weiterraten, bei Nein kommt die nächste Person dran.',
   'Wer sich richtig errät, ist fertig. Sobald nur noch eine Person übrig ist, endet die Partie.'
  ]
 },
 nobody: {
  intro: 'Erfinde glaubwürdige Antworten auf kuriose Fragen und täusche die anderen.',
  steps: [
   'Eine wechselnde Moderation sucht die Frage aus und darf vorab Fragen überspringen.',
   'Alle anderen schreiben ohne Zeitlimit eine plausible falsche Antwort.',
   'Die Moderation bearbeitet Antworten und entscheidet über ähnliche Einträge; dann wird 60 Sekunden geheim abgestimmt.',
   'Richtige Lösung: +3 Punkte; jede Stimme für deine erfundene Antwort: +2 Punkte.'
  ]
 },
 know: {
  intro: 'Welche Aussage über dich stimmt wirklich?',
  steps: [
   'Die aktuelle Person schreibt oben einen wahren und darunter zwei erfundene Fakten auf.',
   'Die drei Fakten werden den anderen in zufälliger Reihenfolge gezeigt.',
   'Ein richtiger Tipp zählt +2 Punkte; wenn niemand richtig tippt, erhält die erzählende Person +2.',
   'Stimmen alle anderen für besonders kreative Fakten, bekommt die erzählende Person +1 Bonuspunkt.'
  ]
 }
};

// Readiness is scoped to a unique game briefing. Old confirmations never count.
export function briefingStatus(players, token){
 const list=Array.isArray(players)?players:[];
 const ready=token?list.filter(p=>p.online!==false&&p.briefingToken===token).length:0;
 return {ready,total:list.length,canStart:!!token&&list.length>=3&&list.length<=20&&list.every(p=>p.online!==false&&p.briefingToken===token)};
}
