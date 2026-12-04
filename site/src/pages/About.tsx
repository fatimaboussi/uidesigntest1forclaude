import { useTitle } from '../useTitle'
export function About() {
  useTitle('About')
  return (
    <article className="mx-auto max-w-[44rem] px-4 pt-8 sm:px-6 sm:pt-12">
      <h1 className="text-[clamp(1.75rem,4vw,2.25rem)] font-bold leading-tight tracking-[-0.02em]">About Clearwater Lab</h1>
      <div className="mt-4 space-y-5 font-read text-[1.0625rem] leading-relaxed">
        <p>Clearwater Lab is a design demo. It shows how blood test results could be explained in plain language, one line at a time. It is not a real lab, and it is not a medical service.</p>

        <h2 className="pt-2 font-ui text-xl font-bold">What it can and cannot do</h2>
        <ul className="list-disc space-y-1.5 ps-5 marker:text-ink-muted">
          <li>It explains what 14 common blood tests measure, in general terms.</li>
          <li>It cannot tell you what your own results mean. Only a doctor who knows you can do that.</li>
          <li>The three sample patients are invented. Their results do not describe any real person.</li>
          <li>It does not give a diagnosis, treatment or doses.</li>
        </ul>

        <h2 className="pt-2 font-ui text-xl font-bold">Where the information comes from</h2>
        <p>
          Explanations are written in our own words from MedlinePlus, a service of the U.S. National Library of Medicine.
          Example ranges come from the MedlinePlus Medical Encyclopedia. Every test page links to its sources and shows when they were last reviewed.
          Labs use slightly different ranges, so the range on your own report is the one that applies.
        </p>

        <h2 className="pt-2 font-ui text-xl font-bold">Privacy</h2>
        <p>This site stores one thing: your design choice (colour, font and text size), kept in your own browser so it is there next time. It sends nothing to a server, uses no cookies and no analytics.</p>
      </div>
    </article>
  )
}
