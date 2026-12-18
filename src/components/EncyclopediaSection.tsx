import type { EncyclopediaEntry } from "../data/animeEncyclopedia";

/**
 * Factual + critical-analytical reference content — studio, director,
 * source material, setting, reception, and a general reading of themes.
 * Deliberately separate from NotesSystem (personal voice): nothing here
 * is presented as Zakaria's opinion or memory.
 */
export default function EncyclopediaSection({ entry }: { entry: EncyclopediaEntry }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 mb-8 pb-4 border-b border-white/12">
        <span className="label text-cyan">Archive record</span>
        <span className="label text-muted-dark">Factual &amp; critical reference</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
        <Field label="Studio">{entry.production.studio}</Field>
        <Field label="Director">{entry.production.director}</Field>
        <Field label="Source material">{entry.production.source}</Field>
        <Field label="Run">{entry.production.run}</Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 mt-10 pt-10 border-t border-white/12">
        <Field label="World & setting">{entry.worldBuilding}</Field>
        <Field label="Legacy & influence">{entry.legacy}</Field>
      </div>

      {entry.watchOrder && (
        <div className="mt-10 pt-10 border-t border-white/12">
          <Field label="Watch order">{entry.watchOrder}</Field>
        </div>
      )}

      {/* General reading of the work — clearly not personal opinion */}
      <div className="mt-12 pt-10 border-t border-white/12">
        <span className="label text-muted-dark block mb-8">
          Critical context — a general reading, not personal opinion
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          <Field label="Themes">{entry.themes}</Field>
          <Field label="Symbolism">{entry.symbolism}</Field>
          <Field label="Philosophy">{entry.philosophy}</Field>
          <Field label="Character psychology">{entry.characterPsychology}</Field>
          <Field label="Moral conflicts">{entry.moralConflicts}</Field>
          <Field label="Hidden meanings">{entry.hiddenMeanings}</Field>
        </div>
        <div className="mt-8">
          <Field label="Memorable scenes (spoiler-light)">{entry.memorableScenes}</Field>
        </div>
      </div>

      <div className="mt-12 pt-10 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
        <div>
          <span className="label text-amber block mb-3">Fun facts</span>
          <ul role="list" className="space-y-2.5">
            {entry.funFacts.map((fact, i) => (
              <li key={i} className="text-[15px] leading-relaxed text-body-dark flex gap-2.5">
                <span className="text-amber shrink-0" aria-hidden="true">
                  ·
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="label text-violet block mb-3">References &amp; influences</span>
          <ul role="list" className="space-y-2.5">
            {entry.references.map((ref, i) => (
              <li key={i} className="text-[15px] leading-relaxed text-body-dark flex gap-2.5">
                <span className="text-violet shrink-0" aria-hidden="true">
                  ·
                </span>
                {ref}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <span className="block label text-muted-dark mb-2">{label}</span>
      <p className="text-[15px] leading-relaxed text-body-dark">{children}</p>
    </div>
  );
}
