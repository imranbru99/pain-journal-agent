import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { needsClinician, scoreBand } from "@/lib/pain";

export const metadata = { title: "Score scale" };

const NOTES = [
  "Nothing you would mention.",
  "Present, easy to set aside.",
  "Present, still easy to work around.",
  "Noticeable, and you might change how you sit.",
  "In the way of part of the day.",
  "In the way of several ordinary tasks.",
  "Hard to ignore. The day is organised around it.",
  "Heavy. You would tell someone who already knows you.",
  "Heavy enough that the day narrowed.",
  "The top of this journal’s scale, short of the last mark.",
  "The last mark on this journal’s scale.",
];

export default function ScalePage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Scale"
        title="0 to 10, said in your own words"
        lede="The number is the one you choose. The band is only a name. 9 and 10 add a sentence. They do not add a medicine."
      />
      <Disclaimer />
      <div>
        {NOTES.map((note, score) => (
          <div className="scale-row" key={score}>
            <strong>{score}</strong>
            <span>{scoreBand(score)}</span>
            <span>
              {note}
              {needsClinician(score) ? " Contact your clinician." : ""}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
