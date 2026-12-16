import type { ProjectId } from "@/content/portfolio";
import { CosmicField } from "@/components/CosmicField";

export function OrbitArtwork() {
  return <div className="orbit-art">
    <div className="orbit-illustration"><CosmicField /></div>
    <details className="verse-disclosure">
      <summary>THE VERSE BEHIND THE COSMOS +</summary>
      <div className="verse-content">
        <p lang="sa">कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।<br />मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥</p>
        <p>Focus on the work, not on owning its fruits. Do not make the result your motive, nor become attached to inaction.</p>
        <p>A personal rendering of Krishna’s words to Arjuna. Bhagavad Gita 2.47, within the Mahabharata.</p>
        <a href="https://www.holy-bhagavad-gita.org/chapter/2/verse/47" target="_blank" rel="noopener noreferrer">Read verse and commentary ↗</a>
      </div>
    </details>
  </div>;
}

export function ProjectArtwork({ id }: { id: ProjectId }) {
  return <div className={`project-art project-art-${id}`} aria-hidden="true">
    {id === "provn" ? <><div className="proof-path"><span /><i /><span /><i /><span /></div><div className="proof-document"><div className="artifact-label">PROVN / EVIDENCE RECEIPT</div><div className="proof-digest">0x7f3a...e291</div><div className="proof-rule" /><div className="proof-detail"><span>Ed25519 signature</span><b>VERIFIED ↗</b></div></div><span className="art-index">IMMUTABLE BY DESIGN</span></>
    : id === "sentinel" ? <><div className="guard-boundary"><span className="boundary-label">POLICY BOUNDARY</span><svg width="48" height="54" viewBox="0 0 48 54" fill="none"><path d="M24 3L43 11V26C43 37 34 45 24 50C14 45 5 37 5 26V11L24 3Z" stroke="currentColor" strokeWidth="1.3" /><path d="M16 26L22 32L33 20" stroke="currentColor" strokeWidth="1.5" /></svg><span className="guard-state">INVARIANTS HOLD</span></div><span className="guard-input">AGENT →</span><span className="guard-output">→ VAULT</span><span className="art-index">TRUST THE BOUNDARY, NOT THE PROMPT</span></>
    : id === "forge" ? <><div className="forge-diagram"><svg viewBox="0 0 300 130" fill="none"><path d="M49 65C49 9 249 9 249 65C249 121 49 121 49 65Z" stroke="currentColor" strokeOpacity=".35" strokeDasharray="3 5" /><path d="M144 23L155 24L149 32M155 107L144 106L150 98" stroke="currentColor" /><circle cx="49" cy="65" r="24" fill="var(--art-bg)" stroke="currentColor" strokeOpacity=".5" /><circle cx="249" cy="65" r="24" fill="var(--art-bg)" stroke="currentColor" strokeOpacity=".5" /><path d="M42 65H56M49 58V72M241 66L247 72L258 60" stroke="currentColor" /></svg><span className="forge-word">evolve.</span></div><span className="art-index">FAILURE IS A LEARNING SIGNAL</span></>
    : <><div className="invoice"><div className="invoice-top"><span>shiftproof</span><span>↗</span></div><div className="invoice-label">WORK. SIGN. GET PAID.</div><div className="invoice-line" /><div className="invoice-bottom"><span className="invoice-wave">▂ ▅ ▃ ▆ ▄ ▇ ▃ ▅</span><span>SIGNED<br />WITH SOLANA</span></div></div><span className="art-index">YOUR WORK, WITH A RECEIPT</span></>}
  </div>;
}
