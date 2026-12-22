"use client";

import { useState } from "react";
import { Etym } from "@/components/etym";
import { languages } from "@/lib/content";

/**
 * The Languages heading and list. Each language is defined in itself, as its own
 * dictionary would; Translate swaps every line for its English version.
 */
export function LanguageList() {
  const [english, setEnglish] = useState(false);
  return (
    <>
      <div className="ch-head reveal">
        <div className="ch-row">
          <h2 id="languages-h" className="t-h2">
            Languages
          </h2>
          <button type="button" className="btn" aria-pressed={english} onClick={() => setEnglish((e) => !e)}>
            {english ? "Original" : "Translate"}
          </button>
        </div>
        <Etym k="languages" />
      </div>
      <ul className="rows">
        {languages.map((l) => (
          <li key={l.name} className="lrow reveal">
            <span className="row-n" lang={english ? "en" : l.lang}>
              {english ? l.name : l.word}
            </span>
            <span className="row-m">{l.level}</span>
            <p className="row-d" lang={english ? "en" : l.lang}>
              {english ? l.en : l.def}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
