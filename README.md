# ClaimCheck Hybrid

**A claim only passes when its proof can be quoted.**

**Live demo:** https://whydiriki700.github.io/claimcheck-hybrid/ (open it in
Chrome and try the three sample claims, or paste your own claim and evidence)

ClaimCheck Hybrid is a fail-closed claim checker for the #BuildHybridAI 2026
hackathon. Paste any claim (a headline, a product promise, a freelancer's
report, an AI agent's "done" message) together with the evidence it is
supposed to rest on. The app breaks the claim into atomic sub-claims, asks a
model to judge each one, and then refuses to trust the model: a deterministic
evidence gate re-verifies every verdict against your evidence text before
anything is allowed to pass.

Built on the author's **ProofGate** pattern: claims must carry quotable
proof, the verifier fails closed, and every outcome, pass or failure, is
written to a public ledger.

## How it uses Firebase AI Logic (hybrid inference)

All AI inference runs through **Firebase AI Logic** (`firebase/ai`). Two
model instances, two jobs:

| Pass | Configuration | Job |
| --- | --- | --- |
| Pass 1 | `InferenceMode.PREFER_ON_DEVICE` | First check. In Chrome the SDK runs **Gemini Nano on-device** when the device supports it (your text may never leave the machine) and falls back to the cloud automatically when it does not. |
| Pass 2 | `InferenceMode.ONLY_IN_CLOUD` with a cloud Gemini model | Independent second look, only for sub-claims the first pass left open. |

App Check is initialized with the Fraud Defense (reCAPTCHA Enterprise) provider when its site key is configured
(`VITE_APPCHECK_SITE_KEY`); for local development a debug token can be
supplied through the git-ignored `.env` (never commit a debug token).

## The evidence gate (no AI involved)

The model proposes sub-claims, verdicts and an exact evidence quote for each
verdict. `src/gate.js` then checks, deterministically:

- a `supported` verdict survives only if its quote is found verbatim
  (whitespace-normalized) inside the evidence;
- a `contradicted` verdict survives only the same way;
- everything else becomes `UNVERIFIED`.

Overall: **CONTRADICTED** if any sub-claim is gate-verified contradicted,
**SUPPORTED** only if every sub-claim is gate-verified supported, otherwise
**UNVERIFIED**. Unparseable model output, missing quotes and empty answers
all fail closed. The model can be wrong; the gate does not care, because the
gate only believes quotes it can find itself.

## Run it

```bash
npm install
cp .env.example .env   # fill in your Firebase web config + App Check key
npm run dev            # http://localhost:5173
npm run build          # production build in dist/
```

Firebase setup: create a project in the Firebase Console, add a Web app,
enable **AI Logic** (Gemini API) for the project, register the app in
**App Check** with Fraud Defense (reCAPTCHA Enterprise), and copy the values into `.env`.

## Project layout

- `index.html` — the single-page interface
- `src/firebase.js` — Firebase + AI Logic wiring (both inference modes, App Check)
- `src/gate.js` — the deterministic fail-closed evidence gate and reply parser
- `src/main.js` — UI flow, two-pass orchestration, the check ledger
- `src/style.css` — styling

## Built during the submission period

This app was designed and written during the #BuildHybridAI submission
period (29-30 November 2026). The ProofGate checking pattern (quotable
proof, fail-closed verification, a public outcome ledger) is the author's
own earlier work from the Atlassian Codegeist 2026 hackathon; the pattern
informed the design, while all code in this repository is new.

## License

MIT, see `LICENSE`.
