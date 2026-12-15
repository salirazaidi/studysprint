import { BoxPips } from "@/app/ui/box-pips";

type Props = {
  front: string;
  back: string;
  box: number;
  flipped: boolean;
  onFlip: () => void;
};

const face =
  "flip-face flex min-h-80 flex-col rounded-3xl border border-line bg-card p-6 shadow-[0_10px_30px_-12px_rgba(31,36,48,0.25)]";
const text = "font-serif text-3xl leading-snug break-words";

export function StudyCard({ front, back, box, flipped, onFlip }: Props) {
  return (
    // Tapping the card is a convenience; the "Show answer" button is the
    // keyboard and screen-reader route to the same action.
    <div className="flip" onClick={flipped ? undefined : onFlip}>
      <div className="flip-inner" data-flipped={flipped}>
        <div className={`${face} flip-face-front`} aria-hidden={flipped}>
          <BoxPips box={box} />
          <p className={`${text} m-auto text-center`}>{front}</p>
          <p className="text-center text-sm text-muted">Tap the card to see the answer</p>
        </div>
        <div className={`${face} flip-face-back`} aria-hidden={!flipped}>
          <BoxPips box={box} />
          <p className={`${text} m-auto text-center text-accent`}>{back}</p>
          <p className="text-center text-sm text-muted">{front}</p>
        </div>
      </div>
    </div>
  );
}
