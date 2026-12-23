"use client";

import { useState } from "react";
import { Etym } from "@/components/etym";
import { languages } from "@/lib/content";

/**
 * The Languages heading and list. Each language is given Merriam-Webster's definition,
 * translated into the language itself; Translate swaps every line for the English original.
 */
export function LanguageList() {
  const [english, setEnglish] = useState(false);
  // The soft swap only after the first press, so the list doesn't fade in on load.
  const [pressed, setPressed] = useState(false);
  const swap = pressed ? "swap" : undefined;
  return (
    <>
      <div className="ch-head">
        <div className="ch-row">
          <h2 id="languages-h" className="t-title">
            Languages
          </h2>
          <button type="button" className="btn" aria-pressed={english} onClick={() => {
            setPressed(true);
            setEnglish((e) => !e);
          }}>
            {english ? "Original" : "Translate"}
          </button>
        </div>
        <Etym k="languages" />
      </div>
      <ul className="rows">
        {languages.map((l) => (
          <li key={l.name} className="lrow">
            <span key={`n${english}`} className={["row-n", swap].join(" ").trim()} lang={english ? "en" : l.lang}>
              {english ? l.name : l.word}
            </span>
            <span className="row-m">{l.level}</span>
            <p key={`d${english}`} className={["row-d", swap].join(" ").trim()} lang={english ? "en" : l.lang}>
              {english ? l.en : l.def}
            </p>
          </li>
        ))}
      </ul>
      <p className="credits t-small">
        Definitions from <a href="https://www.merriam-webster.com/">Merriam-Webster</a>
        {english ? "." : ", translated."}
      </p>
    </>
  );
}
