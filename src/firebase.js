// Firebase AI Logic integration.
//
// Every AI call in this app goes through Firebase AI Logic (the firebase/ai
// SDK). Two model instances are used:
//
//   hybridModel  InferenceMode.PREFER_ON_DEVICE
//                The SDK runs Gemini Nano on-device in Chrome when the
//                device supports it and falls back to the cloud model
//                automatically when it does not. Sensitive claim text gets
//                a chance to never leave the machine.
//
//   cloudModel   InferenceMode.ONLY_IN_CLOUD
//                A second, independent look for claims the first pass could
//                not settle. Cloud only, always.
//
// App Check is initialized when a Fraud Defense (reCAPTCHA Enterprise)
// site key is configured; a debug provider is used for local development
// when a debug token is supplied through the (git-ignored) .env file.

import { initializeApp } from 'firebase/app';
import { getAI, getGenerativeModel, InferenceMode } from 'firebase/ai';
import { initializeAppCheck, ReCaptchaEnterpriseProvider, CustomProvider } from 'firebase/app-check';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export function isConfigured() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

let hybridModel = null;
let cloudModel = null;

export function initFirebase() {
  if (!isConfigured()) return false;
  const app = initializeApp(firebaseConfig);

  const siteKey = import.meta.env.VITE_APPCHECK_SITE_KEY;
  const debugToken = import.meta.env.VITE_APPCHECK_DEBUG_TOKEN;
  try {
    if (debugToken) {
      self.FIREBASE_APPCHECK_DEBUG_TOKEN = debugToken;
      initializeAppCheck(app, {
        provider: new CustomProvider({
          getToken: () =>
            Promise.resolve({
              token: debugToken,
              expireTimeMillis: Date.now() + 60 * 60 * 1000,
            }),
        }),
        isTokenAutoRefreshEnabled: true,
      });
    } else if (siteKey) {
      initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(siteKey),
        isTokenAutoRefreshEnabled: true,
      });
    }
  } catch (err) {
    console.warn('App Check initialization skipped:', err);
  }

  const ai = getAI(app);
  // Hybrid mode names its cloud fallback through inCloudParams (the SDK's
  // built-in default is still the retired gemini-2.5-flash-lite, which the
  // backend refuses for new projects; gemini-3.5-flash-lite is its named
  // successor). The cloud-only pass uses the full current model.
  hybridModel = getGenerativeModel(ai, {
    mode: InferenceMode.PREFER_ON_DEVICE,
    inCloudParams: { model: 'gemini-3.5-flash-lite' },
  });
  cloudModel = getGenerativeModel(ai, {
    mode: InferenceMode.ONLY_IN_CLOUD,
    inCloudParams: { model: 'gemini-3.5-flash' },
  });
  return true;
}

export function buildPrompt(claim, evidence) {
  return [
    'You are a strict fact-checking engine. You receive a CLAIM and an EVIDENCE text.',
    'Break the claim into its smallest atomic sub-claims. For each sub-claim decide:',
    '- "supported": the evidence directly states or proves it.',
    '- "contradicted": the evidence states a fact that cannot be true at the same time',
    '  as the sub-claim (it explicitly states the opposite).',
    '- "insufficient": the evidence does not settle it.',
    'Silence is never a contradiction: if the evidence does not mention the sub-claim,',
    'or says it was not measured, recorded, or run, that is "insufficient", never',
    '"contradicted". A part of the claim the evidence never talks about is unproven,',
    'not disproven.',
    'For supported and contradicted sub-claims, copy an EXACT quote from the evidence',
    '(character-for-character, at most 200 characters) that proves your verdict.',
    'For insufficient sub-claims, set quote to an empty string.',
    'Never invent evidence. Never use knowledge outside the evidence text.',
    'Answer with ONLY a JSON object, no markdown, in exactly this shape:',
    '{"subclaims":[{"text":"...","verdict":"supported|contradicted|insufficient","quote":"..."}]}',
    '',
    'CLAIM:',
    claim,
    '',
    'EVIDENCE:',
    evidence,
  ].join('\n');
}

async function runModel(model, claim, evidence) {
  const result = await model.generateContent(buildPrompt(claim, evidence));
  return result.response.text();
}

// First pass: device-preferred hybrid inference through Firebase AI Logic.
export function runHybridPass(claim, evidence) {
  if (!hybridModel) throw new Error('Firebase AI Logic is not configured.');
  return runModel(hybridModel, claim, evidence);
}

// Second pass: cloud-only inference for claims the first pass left open.
export function runCloudPass(claim, evidence) {
  if (!cloudModel) throw new Error('Firebase AI Logic is not configured.');
  return runModel(cloudModel, claim, evidence);
}
