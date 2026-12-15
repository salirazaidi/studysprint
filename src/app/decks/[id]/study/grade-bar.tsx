import { buttonStyles } from "@/app/ui/styles";

type Props = {
  revealed: boolean;
  pending: boolean;
  onReveal: () => void;
  onGrade: (correct: boolean) => void;
};

export function GradeBar({ revealed, pending, onReveal, onGrade }: Props) {
  return (
    <div className="sticky bottom-0 -mx-5 bg-paper/95 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onGrade(false)}
            disabled={pending}
            className={`${buttonStyles("secondary")} min-h-14 text-lg`}
          >
            Missed it
          </button>
          <button
            onClick={() => onGrade(true)}
            disabled={pending}
            className={`${buttonStyles("primary")} min-h-14 text-lg`}
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          onClick={onReveal}
          className={`${buttonStyles("primary")} min-h-14 w-full text-lg`}
        >
          Show answer
        </button>
      )}
    </div>
  );
}
