(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xt=()=>{};var je={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bt=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let r=t.charCodeAt(s);r<128?e[n++]=r:r<2048?(e[n++]=r>>6|192,e[n++]=r&63|128):(r&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=r>>18|240,e[n++]=r>>12&63|128,e[n++]=r>>6&63|128,e[n++]=r&63|128):(e[n++]=r>>12|224,e[n++]=r>>6&63|128,e[n++]=r&63|128)}return e},Qt=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const r=t[n++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const o=t[n++];e[s++]=String.fromCharCode((r&31)<<6|o&63)}else if(r>239&&r<365){const o=t[n++],i=t[n++],a=t[n++],l=((r&7)<<18|(o&63)<<12|(i&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const o=t[n++],i=t[n++];e[s++]=String.fromCharCode((r&15)<<12|(o&63)<<6|i&63)}}return e.join("")},Te={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<t.length;r+=3){const o=t[r],i=r+1<t.length,a=i?t[r+1]:0,l=r+2<t.length,c=l?t[r+2]:0,f=o>>2,h=(o&3)<<4|a>>4;let m=(a&15)<<2|c>>6,p=c&63;l||(p=64,i||(m=64)),s.push(n[f],n[h],n[m],n[p])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(bt(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Qt(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<t.length;){const o=n[t.charAt(r++)],a=r<t.length?n[t.charAt(r)]:0;++r;const c=r<t.length?n[t.charAt(r)]:64;++r;const h=r<t.length?n[t.charAt(r)]:64;if(++r,o==null||a==null||c==null||h==null)throw new Zt;const m=o<<2|a>>4;if(s.push(m),c!==64){const p=a<<4&240|c>>2;if(s.push(p),h!==64){const y=c<<6&192|h;s.push(y)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Zt extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const en=function(t){const e=bt(t);return Te.encodeByteArray(e,!0)},yt=function(t){return en(t).replace(/\./g,"")},tn=function(t){try{return Te.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ae(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nn=()=>Ae().__FIREBASE_DEFAULTS__,sn=()=>{if(typeof process>"u"||typeof je>"u")return;const t=je.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},rn=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&tn(t[1]);return e&&JSON.parse(e)},on=()=>{try{return Xt()||nn()||sn()||rn()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},_t=()=>{var t;return(t=on())==null?void 0:t.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}function Ce(){try{return typeof indexedDB=="object"}catch{return!1}}function an(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},r.onupgradeneeded=()=>{n=!1},r.onerror=()=>{var o;e(((o=r.error)==null?void 0:o.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cn="FirebaseError";class G extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=cn,Object.setPrototypeOf(this,G.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Oe.prototype.create)}}class Oe{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},r=`${this.service}/${e}`,o=this.errors[e],i=o?ln(o,s):"Error",a=`${this.serviceName}: ${i} (${r}).`;return new G(r,a,s)}}function ln(t,e){try{let n=0,s="";for(;n<t.length;){const r=t.indexOf("{$",n);if(r===-1){s+=t.substring(n);break}const o=t.indexOf("}",r+2);if(o===-1){s+=t.substring(n);break}const i=t.substring(r+2,o),a=e[i];s+=t.substring(n,r)+(a!=null?String(a):`<${i}?>`),n=o+1}return s}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ue(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const r of n){if(!s.includes(r))return!1;const o=t[r],i=e[r];if(qe(o)&&qe(i)){if(!ue(o,i))return!1}else if(o!==i)return!1}for(const r of s)if(!n.includes(r))return!1;return!0}function qe(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dn=1e3,un=2,hn=14400*1e3,fn=.5;function pn(t,e=dn,n=un){const s=e*Math.pow(n,t),r=Math.round(fn*s*(Math.random()-.5)*2);return Math.min(hn,s+r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wt(t){return t&&t._delegate?t._delegate:t}class x{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const P="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gn{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new q;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:n});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(r){if(s)return null;throw r}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(En(e))try{this.getOrInitializeService({instanceIdentifier:P})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(n);try{const o=this.getOrInitializeService({instanceIdentifier:r});s.resolve(o)}catch{}}}}clearInstance(e=P){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=P){return this.instances.has(e)}getOptions(e=P){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[o,i]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(o);s===a&&i.resolve(r)}return r}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),r=this.onInitCallbacks.get(s)??new Set;r.add(e),this.onInitCallbacks.set(s,r);const o=this.instances.get(s);return o&&e(o,s),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const r of s)try{r(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:mn(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=P){return this.component?this.component.multipleInstances?e:P:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function mn(t){return t===P?void 0:t}function En(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new gn(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var g;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(g||(g={}));const yn={debug:g.DEBUG,verbose:g.VERBOSE,info:g.INFO,warn:g.WARN,error:g.ERROR,silent:g.SILENT},_n=g.INFO,wn={[g.DEBUG]:"log",[g.VERBOSE]:"log",[g.INFO]:"info",[g.WARN]:"warn",[g.ERROR]:"error"},In=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),r=wn[e];if(r)console[r](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Se{constructor(e){this.name=e,this._logLevel=_n,this._logHandler=In,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in g))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?yn[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,g.DEBUG,...e),this._logHandler(this,g.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,g.VERBOSE,...e),this._logHandler(this,g.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,g.INFO,...e),this._logHandler(this,g.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,g.WARN,...e),this._logHandler(this,g.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,g.ERROR,...e),this._logHandler(this,g.ERROR,...e)}}const Tn=(t,e)=>e.some(n=>t instanceof n);let ze,Ke;function An(){return ze||(ze=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Cn(){return Ke||(Ke=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const It=new WeakMap,he=new WeakMap,Tt=new WeakMap,te=new WeakMap,ve=new WeakMap;function On(t){const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("success",o),t.removeEventListener("error",i)},o=()=>{n(k(t.result)),r()},i=()=>{s(t.error),r()};t.addEventListener("success",o),t.addEventListener("error",i)});return e.then(n=>{n instanceof IDBCursor&&It.set(n,t)}).catch(()=>{}),ve.set(e,t),e}function Sn(t){if(he.has(t))return;const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("complete",o),t.removeEventListener("error",i),t.removeEventListener("abort",i)},o=()=>{n(),r()},i=()=>{s(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",o),t.addEventListener("error",i),t.addEventListener("abort",i)});he.set(t,e)}let fe={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return he.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Tt.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return k(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function vn(t){fe=t(fe)}function Rn(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(ne(this),e,...n);return Tt.set(s,e.sort?e.sort():[e]),k(s)}:Cn().includes(t)?function(...e){return t.apply(ne(this),e),k(It.get(this))}:function(...e){return k(t.apply(ne(this),e))}}function Dn(t){return typeof t=="function"?Rn(t):(t instanceof IDBTransaction&&Sn(t),Tn(t,An())?new Proxy(t,fe):t)}function k(t){if(t instanceof IDBRequest)return On(t);if(te.has(t))return te.get(t);const e=Dn(t);return e!==t&&(te.set(t,e),ve.set(e,t)),e}const ne=t=>ve.get(t);function kn(t,e,{blocked:n,upgrade:s,blocking:r,terminated:o}={}){const i=indexedDB.open(t,e),a=k(i);return s&&i.addEventListener("upgradeneeded",l=>{s(k(i.result),l.oldVersion,l.newVersion,k(i.transaction),l)}),n&&i.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{o&&l.addEventListener("close",()=>o()),r&&l.addEventListener("versionchange",c=>r(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const Nn=["get","getKey","getAll","getAllKeys","count"],Pn=["put","add","delete","clear"],se=new Map;function We(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(se.get(e))return se.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,r=Pn.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Nn.includes(n)))return;const o=async function(i,...a){const l=this.transaction(i,r?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),r&&l.done]))[0]};return se.set(e,o),o}vn(t=>({...t,get:(e,n,s)=>We(e,n)||t.get(e,n,s),has:(e,n)=>!!We(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mn{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Ln(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Ln(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const pe="@firebase/app",Ye="0.16.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const v=new Se("@firebase/app"),$n="@firebase/app-compat",xn="@firebase/analytics-compat",Fn="@firebase/analytics",Bn="@firebase/app-check-compat",Un="@firebase/app-check",Hn="@firebase/auth",Gn="@firebase/auth-compat",Vn="@firebase/database",jn="@firebase/data-connect",qn="@firebase/database-compat",zn="@firebase/functions",Kn="@firebase/functions-compat",Wn="@firebase/installations",Yn="@firebase/installations-compat",Jn="@firebase/messaging",Xn="@firebase/messaging-compat",Qn="@firebase/performance",Zn="@firebase/performance-compat",es="@firebase/remote-config",ts="@firebase/remote-config-compat",ns="@firebase/storage",ss="@firebase/storage-compat",rs="@firebase/firestore",os="@firebase/ai",is="@firebase/firestore-compat",as="firebase";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ge="[DEFAULT]",cs={[pe]:"fire-core",[$n]:"fire-core-compat",[Fn]:"fire-analytics",[xn]:"fire-analytics-compat",[Un]:"fire-app-check",[Bn]:"fire-app-check-compat",[Hn]:"fire-auth",[Gn]:"fire-auth-compat",[Vn]:"fire-rtdb",[jn]:"fire-data-connect",[qn]:"fire-rtdb-compat",[zn]:"fire-fn",[Kn]:"fire-fn-compat",[Wn]:"fire-iid",[Yn]:"fire-iid-compat",[Jn]:"fire-fcm",[Xn]:"fire-fcm-compat",[Qn]:"fire-perf",[Zn]:"fire-perf-compat",[es]:"fire-rc",[ts]:"fire-rc-compat",[ns]:"fire-gcs",[ss]:"fire-gcs-compat",[rs]:"fire-fst",[is]:"fire-fst-compat",[os]:"fire-vertex","fire-js":"fire-js",[as]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Q=new Map,ls=new Map,me=new Map;function Je(t,e){try{t.container.addComponent(e)}catch(n){v.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function U(t){const e=t.name;if(me.has(e))return v.debug(`There were multiple attempts to register component ${e}.`),!1;me.set(e,t);for(const n of Q.values())Je(n,t);for(const n of ls.values())Je(n,t);return!0}function Re(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function ds(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const us={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},S=new Oe("app","Firebase",us);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new x("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw S.create("app-deleted",{appName:this._name})}}function At(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:ge,automaticDataCollectionEnabled:!0,...e},r=s.name;if(typeof r!="string"||!r)throw S.create("bad-app-name",{appName:String(r)});if(n||(n=_t()),!n)throw S.create("no-options");const o=Q.get(r);if(o)if(ue(n,o.options)){if(ue(s,o.config))return o;throw S.create("duplicate-app",{appName:r,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(s)})}else throw S.create("duplicate-app",{appName:r,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(n)});const i=new bn(r);for(const l of me.values())i.addComponent(l);const a=new hs(n,s,i);return Q.set(r,a),a}function Ct(t=ge){const e=Q.get(t);if(!e&&t===ge&&_t())return At();if(!e)throw S.create("no-app",{appName:t});return e}function L(t,e,n){let s=cs[t]??t;n&&(s+=`-${n}`);const r=s.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const i=[`Unable to register library "${s}" with version "${e}":`];r&&i.push(`library name "${s}" contains illegal characters (whitespace or "/")`),r&&o&&i.push("and"),o&&i.push(`version name "${e}" contains illegal characters (whitespace or "/")`),v.warn(i.join(" "));return}U(new x(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fs="firebase-heartbeat-database",ps=1,z="firebase-heartbeat-store";let re=null;function Ot(){return re||(re=kn(fs,ps,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(z)}catch(n){console.warn(n)}}}}).catch(t=>{throw S.create("idb-open",{originalErrorMessage:t.message})})),re}async function gs(t){try{const n=(await Ot()).transaction(z),s=await n.objectStore(z).get(St(t));return await n.done,s}catch(e){if(e instanceof G)v.warn(e.message);else{const n=S.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});v.warn(n.message)}}}async function Xe(t,e){try{const s=(await Ot()).transaction(z,"readwrite");await s.objectStore(z).put(e,St(t)),await s.done}catch(n){if(n instanceof G)v.warn(n.message);else{const s=S.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});v.warn(s.message)}}}function St(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ms=1024,Es=30;class bs{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new _s(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=Qe();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(i=>i.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:r}),this._heartbeatsCache.heartbeats.length>Es){const i=ws(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){v.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Qe(),{heartbeatsToSend:s,unsentEntries:r}=ys(this._heartbeatsCache.heartbeats),o=yt(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(n){return v.warn(n),""}}}function Qe(){return new Date().toISOString().substring(0,10)}function ys(t,e=ms){const n=[];let s=t.slice();for(const r of t){const o=n.find(i=>i.agent===r.agent);if(o){if(o.dates.push(r.date),Ze(n)>e){o.dates.pop();break}}else if(n.push({agent:r.agent,dates:[r.date]}),Ze(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class _s{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ce()?an().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await gs(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Xe(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Xe(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Ze(t){return yt(JSON.stringify({version:2,heartbeats:t})).length}function ws(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Is(t){U(new x("platform-logger",e=>new Mn(e),"PRIVATE")),U(new x("heartbeat",e=>new bs(e),"PRIVATE")),L(pe,Ye,t),L(pe,Ye,"esm2020"),L("fire-js","")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Is("");var Ts="firebase",As="12.19.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */L(Ts,As,"app");var et="@firebase/ai",Ee="2.16.0";/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $="AI",Cs="us-central1",Os="global",Ss="firebasevertexai.googleapis.com",H="v1beta",tt=Ee,vs="gl-js",Rs="hybrid",Ds=180*1e3,ks="gemini-2.5-flash-lite";/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u extends G{constructor(e,n,s){const r=$,o=`${r}/${e}`,i=`${r}: ${n} (${o})`;super(e,i),this.code=e,this.customErrorData=s,Error.captureStackTrace&&Error.captureStackTrace(this,u),Object.setPrototypeOf(this,u.prototype),this.toString=()=>i}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nt=["user","model","function","system"],vt={HARM_SEVERITY_UNSUPPORTED:"HARM_SEVERITY_UNSUPPORTED"},_={SAFETY:"SAFETY",RECITATION:"RECITATION",BLOCKLIST:"BLOCKLIST",PROHIBITED_CONTENT:"PROHIBITED_CONTENT",SPII:"SPII",MALFORMED_FUNCTION_CALL:"MALFORMED_FUNCTION_CALL",IMAGE_SAFETY:"IMAGE_SAFETY",IMAGE_PROHIBITED_CONTENT:"IMAGE_PROHIBITED_CONTENT",IMAGE_OTHER:"IMAGE_OTHER",NO_IMAGE:"NO_IMAGE",IMAGE_RECITATION:"IMAGE_RECITATION",LANGUAGE:"LANGUAGE",UNEXPECTED_TOOL_CALL:"UNEXPECTED_TOOL_CALL",TOO_MANY_TOOL_CALLS:"TOO_MANY_TOOL_CALLS",MISSING_THOUGHT_SIGNATURE:"MISSING_THOUGHT_SIGNATURE",MALFORMED_RESPONSE:"MALFORMED_RESPONSE"},T={PREFER_ON_DEVICE:"prefer_on_device",ONLY_ON_DEVICE:"only_on_device",ONLY_IN_CLOUD:"only_in_cloud",PREFER_IN_CLOUD:"prefer_in_cloud"},R={ON_DEVICE:"on_device",IN_CLOUD:"in_cloud"};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d={ERROR:"error",REQUEST_ERROR:"request-error",RESPONSE_ERROR:"response-error",FETCH_ERROR:"fetch-error",SESSION_CLOSED:"session-closed",INVALID_CONTENT:"invalid-content",API_NOT_ENABLED:"api-not-enabled",INVALID_SCHEMA:"invalid-schema",NO_API_KEY:"no-api-key",NO_APP_ID:"no-app-id",NO_MODEL:"no-model",NO_PROJECT_ID:"no-project-id",PARSE_FAILED:"parse-failed",UNSUPPORTED:"unsupported"};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C={AGENT_PLATFORM:"AGENT_PLATFORM",VERTEX_AI:"VERTEX_AI",GOOGLE_AI:"GOOGLE_AI"};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(e){this.backendType=e}}class ke extends De{constructor(){super(C.GOOGLE_AI)}_getModelPath(e,n){return`/${H}/projects/${e}/${n}`}_getTemplatePath(e,n){return`/${H}/projects/${e}/templates/${n}`}}class Ne extends De{constructor(e){super(C.VERTEX_AI),this.location=Cs,e&&(this.location=e)}_getModelPath(e,n){return`/${H}/projects/${e}/locations/${this.location}/${n}`}_getTemplatePath(e,n){return`/${H}/projects/${e}/locations/${this.location}/templates/${n}`}}class Pe extends De{constructor(e){super(C.AGENT_PLATFORM),this.location=Os,e&&(this.location=e)}_getModelPath(e,n){return`/${H}/projects/${e}/locations/${this.location}/${n}`}_getTemplatePath(e,n){return`/${H}/projects/${e}/locations/${this.location}/templates/${n}`}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ns(t){if(t instanceof ke)return`${$}/googleai`;if(t instanceof Ne)return`${$}/vertexai/${t.location}`;if(t instanceof Pe)return`${$}/agentplatform/${t.location}`;throw new u(d.ERROR,`Invalid backend: ${JSON.stringify(t.backendType)}`)}function Ps(t){const e=t.split("/");if(e[0]!==$)throw new u(d.ERROR,`Invalid instance identifier, unknown prefix '${e[0]}'`);switch(e[1]){case"vertexai":const s=e[2];if(!s)throw new u(d.ERROR,`Invalid instance identifier, unknown location '${t}'`);return new Ne(s);case"agentplatform":const r=e[2];if(!r)throw new u(d.ERROR,`Invalid instance identifier, unknown location '${t}'`);return new Pe(r);case"googleai":return new ke;default:throw new u(d.ERROR,`Invalid instance identifier string: '${t}'`)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E=new Se("@firebase/vertexai");var O;(function(t){t.UNAVAILABLE="unavailable",t.DOWNLOADABLE="downloadable",t.DOWNLOADING="downloading",t.AVAILABLE="available"})(O||(O={}));/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rt={type:"text",languages:["en"]},oe=[Rt,{type:"image"}],ie=[Rt];class A{constructor(e,n,s){this.languageModelProvider=e,this.mode=n,this.downloadPromise=null,this.onDeviceParams={createOptions:{expectedInputs:oe,expectedOutputs:ie}},s&&(this.onDeviceParams=s,this.onDeviceParams.createOptions?(this.onDeviceParams.createOptions.expectedInputs||(this.onDeviceParams.createOptions.expectedInputs=oe),this.onDeviceParams.createOptions.expectedOutputs||(this.onDeviceParams.createOptions.expectedOutputs=ie)):this.onDeviceParams.createOptions={expectedInputs:oe,expectedOutputs:ie})}async isAvailable(e){var s;if(!this.mode)return E.debug("On-device inference unavailable because mode is undefined."),!1;if(this.mode===T.ONLY_IN_CLOUD)return E.debug('On-device inference unavailable because mode is "only_in_cloud".'),!1;const n=await((s=this.languageModelProvider)==null?void 0:s.availability(this.onDeviceParams.createOptions));if(this.mode===T.ONLY_ON_DEVICE){if(n===O.UNAVAILABLE)throw new u(d.API_NOT_ENABLED,"Local LanguageModel API not available in this environment.");if(n===O.DOWNLOADABLE||n===O.DOWNLOADING){E.debug("Waiting for download of LanguageModel to complete.");try{await this.downloadPromise}catch(r){throw new u(d.ERROR,r.message)}return!0}return!0}return n!==O.AVAILABLE?(E.debug(`On-device inference unavailable because availability is "${n}".`),!1):A.isOnDeviceRequest(e)?!0:(E.debug("On-device inference unavailable because request is incompatible."),!1)}async generateContent(e){const n=await this.createSession(),s=await Promise.all(e.contents.map(A.toLanguageModelMessage)),r=await n.prompt(s,this.onDeviceParams.promptOptions);return A.toResponse(r)}async generateContentStream(e){const n=await this.createSession(),s=await Promise.all(e.contents.map(A.toLanguageModelMessage)),r=n.promptStreaming(s,this.onDeviceParams.promptOptions);return A.toStreamResponse(r)}async countTokens(e){throw new u(d.REQUEST_ERROR,"Count Tokens is not yet available for on-device model.")}static isOnDeviceRequest(e){if(e.contents.length===0)return E.debug("Empty prompt rejected for on-device inference."),!1;for(const n of e.contents){if(n.parts.some(s=>"functionResponse"in s))return E.debug("Content with a function response part rejected for on-device inference."),!1;for(const s of n.parts)if(s.inlineData&&A.SUPPORTED_MIME_TYPES.indexOf(s.inlineData.mimeType)===-1)return E.debug(`Unsupported mime type "${s.inlineData.mimeType}" rejected for on-device inference.`),!1}return!0}async downloadIfAvailable(e){var s;const n=await((s=this.languageModelProvider)==null?void 0:s.availability(this.onDeviceParams.createOptions));return(n===O.DOWNLOADABLE||n===O.DOWNLOADING)&&this.download(e),n}download(e){var s;if(this.downloadPromise)return;const n={...this.onDeviceParams.createOptions};n&&!n.monitor&&e&&(n.monitor=r=>{r.addEventListener("downloadprogress",o=>{e(o.loaded)})}),this.downloadPromise=(s=this.languageModelProvider)==null?void 0:s.create(n).finally(()=>{this.downloadPromise=null})}static async toLanguageModelMessage(e){const n=await Promise.all(e.parts.map(A.toLanguageModelMessageContent));return{role:A.toLanguageModelMessageRole(e.role),content:n}}static async toLanguageModelMessageContent(e){if(e.text)return{type:"text",value:e.text};if(e.inlineData){const s=await(await fetch(`data:${e.inlineData.mimeType};base64,${e.inlineData.data}`)).blob();return{type:"image",value:await createImageBitmap(s)}}throw new u(d.REQUEST_ERROR,"Processing of this Part type is not currently supported.")}static toLanguageModelMessageRole(e){return e==="model"?"assistant":"user"}async createSession(){if(!this.languageModelProvider)throw new u(d.UNSUPPORTED,"Chrome AI requested for unsupported browser version.");const e=await this.languageModelProvider.create(this.onDeviceParams.createOptions);return this.oldSession&&this.oldSession.destroy(),this.oldSession=e,e}static toResponse(e){return{json:async()=>({candidates:[{content:{parts:[{text:e}]}}]})}}static toStreamResponse(e){const n=new TextEncoder;return{body:e.pipeThrough(new TransformStream({transform(s,r){const o=JSON.stringify({candidates:[{content:{role:"model",parts:[{text:s}]}}]});r.enqueue(n.encode(`data: ${o}

`))}}))}}}A.SUPPORTED_MIME_TYPES=["image/jpeg","image/png"];function Ms(t,e,n){const r=(e||Ae()).LanguageModel;if(r&&t)return new A(r,t,n)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ls{constructor(e,n,s,r,o){this.app=e,this.backend=n,this.chromeAdapterFactory=o;const i=r==null?void 0:r.getImmediate({optional:!0}),a=s==null?void 0:s.getImmediate({optional:!0});this.auth=a||null,this.appCheck=i||null,n instanceof Ne||n instanceof Pe?this.location=n.location:this.location=""}_delete(){return Promise.resolve()}set options(e){this._options=e}get options(){return this._options}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $s(t,{instanceIdentifier:e}){if(!e)throw new u(d.ERROR,"AIService instance identifier is undefined.");const n=Ps(e),s=t.getProvider("app").getImmediate(),r=t.getProvider("auth-internal"),o=t.getProvider("app-check-internal");return new Ls(s,n,r,o,Ms)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xs(t){var n,s,r,o,i,a,l;if((s=(n=t.app)==null?void 0:n.options)!=null&&s.apiKey)if((o=(r=t.app)==null?void 0:r.options)!=null&&o.projectId){if(!((a=(i=t.app)==null?void 0:i.options)!=null&&a.appId))throw new u(d.NO_APP_ID,'The "appId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid app ID.')}else throw new u(d.NO_PROJECT_ID,'The "projectId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid project ID.');else throw new u(d.NO_API_KEY,'The "apiKey" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid API key.');const e={apiKey:t.app.options.apiKey,project:t.app.options.projectId,appId:t.app.options.appId,automaticDataCollectionEnabled:t.app.automaticDataCollectionEnabled,location:t.location,backend:t.backend};if(ds(t.app)&&t.app.settings.appCheckToken){const c=t.app.settings.appCheckToken;e.getAppCheckToken=()=>Promise.resolve({token:c})}else t.appCheck&&((l=t.options)!=null&&l.useLimitedUseAppCheckTokens?e.getAppCheckToken=()=>t.appCheck.getLimitedUseToken():e.getAppCheckToken=()=>t.appCheck.getToken());return t.auth&&(e.getAuthToken=()=>t.auth.getToken()),e}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j{constructor(e,n){this._apiSettings=xs(e),this.model=j.normalizeModelName(n,this._apiSettings.backend.backendType)}static normalizeModelName(e,n){return n===C.GOOGLE_AI?j.normalizeGoogleAIModelName(e):j.normalizeVertexAIModelName(e)}static normalizeGoogleAIModelName(e){return`models/${e}`}static normalizeVertexAIModelName(e){let n;return e.includes("/")?e.startsWith("models/")?n=`publishers/google/${e}`:n=e:n=`publishers/google/models/${e}`,n}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fs="Timeout has expired.",ae="AbortError";class Bs{constructor(e){this.params=e}toString(){const e=new URL(this.baseUrl);return e.pathname=this.pathname,e.search=this.queryParams.toString(),e.toString()}get pathname(){return this.params.templateId?`${this.params.apiSettings.backend._getTemplatePath(this.params.apiSettings.project,this.params.templateId)}:${this.params.task}`:`${this.params.apiSettings.backend._getModelPath(this.params.apiSettings.project,this.params.model)}:${this.params.task}`}get baseUrl(){var e;return((e=this.params.singleRequestOptions)==null?void 0:e.baseUrl)??`https://${Ss}`}get queryParams(){const e=new URLSearchParams;return this.params.stream&&e.set("alt","sse"),e}}function Us(t){const e=[];return e.push(`${vs}/${tt}`),e.push(`fire/${tt}`),(t.params.apiSettings.inferenceMode===T.PREFER_ON_DEVICE||t.params.apiSettings.inferenceMode===T.PREFER_IN_CLOUD)&&e.push(Rs),e.join(" ")}async function Hs(t){const e=new Headers;if(e.append("Content-Type","application/json"),e.append("x-goog-api-client",Us(t)),e.append("x-goog-api-key",t.params.apiSettings.apiKey),t.params.apiSettings.automaticDataCollectionEnabled&&e.append("X-Firebase-Appid",t.params.apiSettings.appId),t.params.apiSettings.getAppCheckToken){const n=await t.params.apiSettings.getAppCheckToken();n&&(e.append("X-Firebase-AppCheck",n.token),n.error&&E.warn(`Unable to obtain a valid App Check token: ${n.error.message}`))}if(t.params.apiSettings.getAuthToken){const n=await t.params.apiSettings.getAuthToken();n&&e.append("Authorization",`Firebase ${n.accessToken}`)}return e}async function Me(t,e){var c,f;const n=new Bs(t);let s;const r=(c=t.singleRequestOptions)==null?void 0:c.signal,o=((f=t.singleRequestOptions)==null?void 0:f.timeout)!=null&&t.singleRequestOptions.timeout>=0?t.singleRequestOptions.timeout:Ds,i=new AbortController,a=setTimeout(()=>{i.abort(new DOMException(Fs,ae)),E.debug(`Aborting request to ${n} due to timeout (${o}ms)`)},o),l=AbortSignal.any(r?[r,i.signal]:[i.signal]);if(r&&r.aborted)throw clearTimeout(a),new DOMException(r.reason??"Aborted externally before fetch",ae);try{const h={method:"POST",headers:await Hs(n),signal:l,body:e};if(s=await fetch(n.toString(),h),!s.ok){let m="",p;try{const y=await s.json();m=y.error.message,y.error.details&&(m+=` ${JSON.stringify(y.error.details)}`,p=y.error.details)}catch{}throw s.status===403&&p&&p.some(y=>y.reason==="SERVICE_DISABLED")&&p.some(y=>{var Ge,Ve;return(Ve=(Ge=y.links)==null?void 0:Ge[0])==null?void 0:Ve.description.includes("Google developers console API activation")})?new u(d.API_NOT_ENABLED,`The Firebase AI SDK requires the Firebase AI API ('firebasevertexai.googleapis.com') to be enabled in your Firebase project. Enable this API by visiting the Firebase Console at https://console.firebase.google.com/project/${n.params.apiSettings.project}/ailogic/ and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.`,{status:s.status,statusText:s.statusText,errorDetails:p}):new u(d.FETCH_ERROR,`Error fetching from ${n}: [${s.status} ${s.statusText}] ${m}`,{status:s.status,statusText:s.statusText,errorDetails:p})}}catch(h){let m=h;throw h.code!==d.FETCH_ERROR&&h.code!==d.API_NOT_ENABLED&&h instanceof Error&&h.name!==ae&&(m=new u(d.ERROR,`Error fetching from ${n.toString()}: ${h.message}`),m.stack=h.stack),m}finally{clearTimeout(a)}return s}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function W(t){if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&E.warn(`This response had ${t.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),kt(t.candidates[0]))throw new u(d.RESPONSE_ERROR,`Response error: ${M(t)}. Response body stored in error.response`,{response:t});return!0}else return!1}function Z(t,e=R.IN_CLOUD){t.candidates&&!t.candidates[0].hasOwnProperty("index")&&(t.candidates[0].index=0);const n=Gs(t);return n.inferenceSource=e,n}function Gs(t){return t.text=()=>{if(W(t))return st(t,e=>!e.thought);if(t.promptFeedback)throw new u(d.RESPONSE_ERROR,`Text not available. ${M(t)}`,{response:t});return""},t.thoughtSummary=()=>{if(W(t)){const e=st(t,n=>!!n.thought);return e===""?void 0:e}else if(t.promptFeedback)throw new u(d.RESPONSE_ERROR,`Thought summary not available. ${M(t)}`,{response:t})},t.inlineDataParts=()=>{if(W(t))return Vs(t);if(t.promptFeedback)throw new u(d.RESPONSE_ERROR,`Data not available. ${M(t)}`,{response:t})},t.functionCalls=()=>{if(W(t))return Dt(t);if(t.promptFeedback)throw new u(d.RESPONSE_ERROR,`Function call not available. ${M(t)}`,{response:t})},t}function st(t,e){var s,r,o,i;const n=[];if((r=(s=t.candidates)==null?void 0:s[0].content)!=null&&r.parts)for(const a of(i=(o=t.candidates)==null?void 0:o[0].content)==null?void 0:i.parts)a.text&&e(a)&&n.push(a.text);return n.length>0?n.join(""):""}function Dt(t){var n,s,r,o;if(!t)return;const e=[];if((s=(n=t.candidates)==null?void 0:n[0].content)!=null&&s.parts)for(const i of(o=(r=t.candidates)==null?void 0:r[0].content)==null?void 0:o.parts)i.functionCall&&e.push(i.functionCall);if(e.length>0)return e}function Vs(t){var n,s,r,o;const e=[];if((s=(n=t.candidates)==null?void 0:n[0].content)!=null&&s.parts)for(const i of(o=(r=t.candidates)==null?void 0:r[0].content)==null?void 0:o.parts)i.inlineData&&e.push(i);if(e.length>0)return e}const js=[_.RECITATION,_.SAFETY,_.BLOCKLIST,_.PROHIBITED_CONTENT,_.SPII,_.MALFORMED_FUNCTION_CALL,_.IMAGE_SAFETY,_.IMAGE_PROHIBITED_CONTENT,_.IMAGE_OTHER,_.NO_IMAGE,_.IMAGE_RECITATION,_.LANGUAGE,_.UNEXPECTED_TOOL_CALL,_.TOO_MANY_TOOL_CALLS,_.MISSING_THOUGHT_SIGNATURE,_.MALFORMED_RESPONSE];function kt(t){return!!t.finishReason&&js.some(e=>e===t.finishReason)}function M(t){var n,s,r;let e="";if((!t.candidates||t.candidates.length===0)&&t.promptFeedback)e+="Response was blocked",(n=t.promptFeedback)!=null&&n.blockReason&&(e+=` due to ${t.promptFeedback.blockReason}`),(s=t.promptFeedback)!=null&&s.blockReasonMessage&&(e+=`: ${t.promptFeedback.blockReasonMessage}`);else if((r=t.candidates)!=null&&r[0]){const o=t.candidates[0];kt(o)&&(e+=`Candidate was blocked due to ${o.finishReason}`,o.finishMessage&&(e+=`: ${o.finishMessage}`))}return e}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nt(t){var e,n;if((e=t.safetySettings)==null||e.forEach(s=>{if(s.method)throw new u(d.UNSUPPORTED,"SafetySetting.method is not supported in the the Gemini Developer API. Please remove this property.")}),(n=t.generationConfig)!=null&&n.topK){const s=Math.round(t.generationConfig.topK);s!==t.generationConfig.topK&&(E.warn("topK in GenerationConfig has been rounded to the nearest integer to match the format for requests to the Gemini Developer API."),t.generationConfig.topK=s)}return t}function Le(t){return{candidates:t.candidates?zs(t.candidates):void 0,prompt:t.promptFeedback?Ks(t.promptFeedback):void 0,usageMetadata:t.usageMetadata}}function qs(t,e){return{generateContentRequest:{model:e,...t}}}function zs(t){const e=[];let n;return e&&t.forEach(s=>{var i,a;let r;if(s.citationMetadata&&(r={citations:s.citationMetadata.citationSources}),s.safetyRatings&&(n=s.safetyRatings.map(l=>({...l,severity:l.severity??vt.HARM_SEVERITY_UNSUPPORTED,probabilityScore:l.probabilityScore??0,severityScore:l.severityScore??0}))),(a=(i=s.content)==null?void 0:i.parts)!=null&&a.some(l=>l==null?void 0:l.videoMetadata))throw new u(d.UNSUPPORTED,"Part.videoMetadata is not supported in the Gemini Developer API. Please remove this property.");const o={index:s.index,content:s.content,finishReason:s.finishReason,finishMessage:s.finishMessage,safetyRatings:n,citationMetadata:r,groundingMetadata:s.groundingMetadata,urlContextMetadata:s.urlContextMetadata};e.push(o)}),e}function Ks(t){const e=[];return t.safetyRatings.forEach(s=>{e.push({category:s.category,probability:s.probability,severity:s.severity??vt.HARM_SEVERITY_UNSUPPORTED,probabilityScore:s.probabilityScore??0,severityScore:s.severityScore??0,blocked:s.blocked})}),{blockReason:t.blockReason,safetyRatings:e,blockReasonMessage:t.blockReasonMessage}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rt=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;async function Ws(t,e,n){const s=t.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),r=Qs(s),[o,i]=r.tee(),{response:a,firstValue:l}=await Ys(i,e,n);return{stream:Xs(o,e,n),response:a,firstValue:l}}async function Ys(t,e,n){const[s,r]=t.tee(),o=s.getReader(),{value:i}=await o.read();return{firstValue:i,response:Js(r,e,n)}}async function Js(t,e,n){const s=[],r=t.getReader();for(;;){const{done:o,value:i}=await r.read();if(o){let a=Zs(s);return e.backend.backendType===C.GOOGLE_AI&&(a=Le(a)),Z(a,n)}s.push(i)}}async function*Xs(t,e,n){var r,o;const s=t.getReader();for(;;){const{value:i,done:a}=await s.read();if(a)break;let l;e.backend.backendType===C.GOOGLE_AI?l=Z(Le(i),n):l=Z(i,n);const c=(r=l.candidates)==null?void 0:r[0];!((o=c==null?void 0:c.content)!=null&&o.parts)&&!(c!=null&&c.finishReason)&&!(c!=null&&c.citationMetadata)&&!(c!=null&&c.urlContextMetadata)||(yield l)}}function Qs(t){const e=t.getReader();return new ReadableStream({start(s){let r="";return o();function o(){return e.read().then(({value:i,done:a})=>{if(a){if(r.trim()){s.error(new u(d.PARSE_FAILED,"Failed to parse stream"));return}s.close();return}r+=i;let l=r.match(rt),c;for(;l;){try{c=JSON.parse(l[1])}catch{s.error(new u(d.PARSE_FAILED,`Error parsing JSON response: "${l[1]}`));return}s.enqueue(c),r=r.substring(l[0].length),l=r.match(rt)}return o()})}}})}function Zs(t){const e=t[t.length-1],n={promptFeedback:e==null?void 0:e.promptFeedback};for(const s of t)if(s.candidates)for(const r of s.candidates){const o=r.index||0;n.candidates||(n.candidates=[]),n.candidates[o]||(n.candidates[o]={index:r.index}),n.candidates[o].citationMetadata=r.citationMetadata,n.candidates[o].finishReason=r.finishReason,n.candidates[o].finishMessage=r.finishMessage,n.candidates[o].safetyRatings=r.safetyRatings,n.candidates[o].groundingMetadata=r.groundingMetadata;const i=r.urlContextMetadata;if(typeof i=="object"&&i!==null&&Object.keys(i).length>0&&(n.candidates[o].urlContextMetadata=i),r.content){if(!r.content.parts)continue;n.candidates[o].content||(n.candidates[o].content={role:r.content.role||"user",parts:[]});for(const a of r.content.parts){const l={...a};a.text!==""&&Object.keys(l).length>0&&n.candidates[o].content.parts.push(l)}}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er=[d.FETCH_ERROR,d.ERROR,d.API_NOT_ENABLED];async function Pt(t,e,n,s){if(!e)return{response:await s(),inferenceSource:R.IN_CLOUD};switch(e.mode){case T.ONLY_ON_DEVICE:if(await e.isAvailable(t))return{response:await n(),inferenceSource:R.ON_DEVICE};throw new u(d.UNSUPPORTED,"Inference mode is ONLY_ON_DEVICE, but an on-device model is not available.");case T.ONLY_IN_CLOUD:return{response:await s(),inferenceSource:R.IN_CLOUD};case T.PREFER_IN_CLOUD:try{return{response:await s(),inferenceSource:R.IN_CLOUD}}catch(r){if(r instanceof u&&er.includes(r.code)&&await e.isAvailable(t))return{response:await n(),inferenceSource:R.ON_DEVICE};throw r}case T.PREFER_ON_DEVICE:return await e.isAvailable(t)?{response:await n(),inferenceSource:R.ON_DEVICE}:{response:await s(),inferenceSource:R.IN_CLOUD};default:throw new u(d.ERROR,`Unexpected infererence mode: ${e.mode}`)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tr(t,e,n,s){return t.backend.backendType===C.GOOGLE_AI&&(n=Nt(n)),Me({task:"streamGenerateContent",model:e,apiSettings:t,stream:!0,singleRequestOptions:s},JSON.stringify(n))}async function Mt(t,e,n,s,r){const o=await Pt(n,s,()=>s.generateContentStream(n),()=>tr(t,e,n,r));return Ws(o.response,t,o.inferenceSource)}async function nr(t,e,n,s){return t.backend.backendType===C.GOOGLE_AI&&(n=Nt(n)),Me({model:e,task:"generateContent",apiSettings:t,stream:!1,singleRequestOptions:s},JSON.stringify(n))}async function Lt(t,e,n,s,r){const o=await Pt(n,s,()=>s.generateContent(n),()=>nr(t,e,n,r)),i=await sr(o.response,t);return{response:Z(i,o.inferenceSource)}}async function sr(t,e){const n=await t.json();return e.backend.backendType===C.GOOGLE_AI?Le(n):n}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $e(t){if(t!=null){if(typeof t=="string")return{role:"system",parts:[{text:t}]};if(t.text)return{role:"system",parts:[t]};if(t.parts)return t.role?t:{role:"system",parts:t.parts}}}function V(t){let e=[];if(typeof t=="string")e=[{text:t}];else for(const n of t)typeof n=="string"?e.push({text:n}):e.push(n);return rr(e)}function rr(t){const e={role:"user",parts:[]};let n=!1,s=!1;for(const r of t)"functionResponse"in r?s=!0:n=!0,e.parts.push(r);if(n&&s)throw new u(d.INVALID_CONTENT,"Within a single message, FunctionResponse cannot be mixed with other type of Part in the request for sending chat message.");if(!n&&!s)throw new u(d.INVALID_CONTENT,"No Content is provided for sending chat message.");return e}function ce(t){let e;return t.contents?e=t:e={contents:[V(t)]},t.systemInstruction&&(e.systemInstruction=$e(t.systemInstruction)),e}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ot="SILENT_ERROR",it=10;class or{constructor(e,n,s){this.params=n,this.requestOptions=s,this._history=[],this._sendPromise=Promise.resolve(),this._apiSettings=e}async getHistory(){return await this._sendPromise,this._history}async _sendMessage(e,n){let s={};await this._sendPromise;const r=[];return this._sendPromise=this._sendPromise.then(async()=>{var l,c,f;let o,i=0;const a=((l=this.requestOptions)==null?void 0:l.maxSequentialFunctionCalls)??it;do{let h;if(o){i++;const y=await this._callFunctionsAsNeeded(o);h=V(y)}else h=V(e);const m=this._formatRequest(h,[...r]);r.push(h);const p=await this._callGenerateContent(m,n);if(p)if(s=p,o=this._getCallableFunctionCalls(p.response),p.response.candidates&&p.response.candidates.length>0){const y={parts:((c=p.response.candidates)==null?void 0:c[0].content.parts)||[],role:((f=p.response.candidates)==null?void 0:f[0].content.role)||"model"};r.push(y)}else{const y=M(p.response);y&&E.warn(`sendMessage() was unsuccessful. ${y}. Inspect response object for details.`)}else o=void 0}while(o&&i<a);o&&i>=a&&E.warn(`Automatic function calling exceeded the limit of ${a} function calls. Returning last model response.`)}),await this._sendPromise,this._history=this._history.concat(r),s}async _sendMessageStream(e,n){await this._sendPromise;const s=[],o=(async()=>{var f;let i,a=0;const l=((f=this.requestOptions)==null?void 0:f.maxSequentialFunctionCalls)??it;let c;do{let h;if(i){a++;const p=await this._callFunctionsAsNeeded(i);h=V(p)}else h=V(e);const m=this._formatRequest(h,[...s]);if(s.push(h),c=await this._callGenerateContentStream(m,n),i=this._getCallableFunctionCalls(c.firstValue),i&&c.firstValue&&c.firstValue.candidates&&c.firstValue.candidates.length>0){const p={...c.firstValue.candidates[0].content};p.role||(p.role="model"),s.push(p)}}while(i&&a<l);return i&&a>=l&&E.warn(`Automatic function calling exceeded the limit of ${l} function calls. Returning last model response.`),{stream:c.stream,response:c.response}})();return this._sendPromise=this._sendPromise.then(async()=>o).catch(i=>{throw new Error(ot)}).then(i=>i.response).then(i=>{if(i.candidates&&i.candidates.length>0){this._history=this._history.concat(s);const a={...i.candidates[0].content};a.role||(a.role="model"),this._history.push(a)}else{const a=M(i);a&&E.warn(`sendMessageStream() was unsuccessful. ${a}. Inspect response object for details.`)}}).catch(i=>{i.message!==ot&&i.name!=="AbortError"&&E.error(i)}),o}_getCallableFunctionCalls(e){var r,o,i;const n=(o=(r=this.params)==null?void 0:r.tools)==null?void 0:o.find(a=>a.functionDeclarations);if(!(n!=null&&n.functionDeclarations))return;const s=Dt(e);if(s){for(const a of s)if(!((i=n.functionDeclarations)==null?void 0:i.some(c=>c.name===a.name&&typeof c.functionReference=="function")))return;return s}}async _callFunctionsAsNeeded(e){var o,i;const n=[],s=[],r=(i=(o=this.params)==null?void 0:o.tools)==null?void 0:i.find(a=>a.functionDeclarations);if(r&&r.functionDeclarations){for(const l of e){const c=r.functionDeclarations.find(f=>f.name===l.name);if(c!=null&&c.functionReference){const f=Promise.resolve(c.functionReference(l.args)).catch(h=>{const m=new u(d.ERROR,`Error in user-defined function "${c.name}": ${h.message}`);throw m.stack=h.stack,m});n.push({name:l.name,id:l.id,results:f}),s.push(f)}}await Promise.all(s);const a=[];for(const{name:l,id:c,results:f}of n){const h={name:l,response:await f};c&&(h.id=c),a.push({functionResponse:h})}return a}else throw new u(d.REQUEST_ERROR,'No function declarations were provided in "tools".')}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const at=["text","inlineData","functionCall","functionResponse","thought","thoughtSignature"],ir={user:["text","inlineData","functionResponse"],function:["functionResponse"],model:["text","functionCall","thought","thoughtSignature"],system:["text"]},ct={user:["model"],function:["model"],model:["user","function"],system:[]};function ar(t){let e=null;for(const n of t){const{role:s,parts:r}=n;if(!e&&s!=="user")throw new u(d.INVALID_CONTENT,`First Content should be with role 'user', got ${s}`);if(!nt.includes(s))throw new u(d.INVALID_CONTENT,`Each item should include role field. Got ${s} but valid roles are: ${JSON.stringify(nt)}`);if(!Array.isArray(r))throw new u(d.INVALID_CONTENT,"Content should have 'parts' property with an array of Parts");if(r.length===0)throw new u(d.INVALID_CONTENT,"Each Content should have at least one part");const o={text:0,inlineData:0,functionCall:0,functionResponse:0,thought:0,thoughtSignature:0,executableCode:0,codeExecutionResult:0};for(const a of r)for(const l of at)l in a&&(o[l]+=1);const i=ir[s];for(const a of at)if(!i.includes(a)&&o[a]>0)throw new u(d.INVALID_CONTENT,`Content with role '${s}' can't contain '${a}' part`);if(e&&!ct[s].includes(e.role))throw new u(d.INVALID_CONTENT,`Content with role '${s}' can't follow '${e.role}'. Valid previous roles: ${JSON.stringify(ct)}`);e=n}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cr extends or{constructor(e,n,s,r,o){var i;super(e,r,o),this.model=n,this.chromeAdapter=s,this.params=r,this.requestOptions=o,r!=null&&r.history&&(ar(r.history),this._history=r.history),((i=this.params)==null?void 0:i.systemInstruction)!=null&&(this.params={...this.params,systemInstruction:$e(this.params.systemInstruction)})}_formatRequest(e,n){var s,r,o,i,a;return{safetySettings:(s=this.params)==null?void 0:s.safetySettings,generationConfig:(r=this.params)==null?void 0:r.generationConfig,tools:(o=this.params)==null?void 0:o.tools,toolConfig:(i=this.params)==null?void 0:i.toolConfig,systemInstruction:(a=this.params)==null?void 0:a.systemInstruction,contents:[...this._history,...n,e]}}_callGenerateContent(e,n){return Lt(this._apiSettings,this.model,e,this.chromeAdapter,{...this.requestOptions,...n})}_callGenerateContentStream(e,n){return Mt(this._apiSettings,this.model,e,this.chromeAdapter,{...this.requestOptions,...n})}async sendMessage(e,n){return this._sendMessage(e,n)}async sendMessageStream(e,n){return this._sendMessageStream(e,n)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lr(t,e,n,s){let r="";if(t.backend.backendType===C.GOOGLE_AI){const i=qs(n,e);r=JSON.stringify(i)}else r=JSON.stringify(n);return(await Me({model:e,task:"countTokens",apiSettings:t,stream:!1,singleRequestOptions:s},r)).json()}async function dr(t,e,n,s,r){if((s==null?void 0:s.mode)===T.ONLY_ON_DEVICE)throw new u(d.UNSUPPORTED,"countTokens() is not supported for on-device models.");return lr(t,e,n,r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ur extends j{constructor(e,n,s,r){super(e,n.model),this.chromeAdapter=r,this.generationConfig=n.generationConfig||{},hr(this.generationConfig),this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=$e(n.systemInstruction),this.requestOptions=s||{}}async initializeDeviceModel(e){if(!this.chromeAdapter||this.chromeAdapter.mode===T.ONLY_IN_CLOUD)return;if(await this.chromeAdapter.downloadIfAvailable(e)===O.UNAVAILABLE){const s=new u(d.API_NOT_ENABLED,"Local LanguageModel API not available in this environment.");if(this.chromeAdapter.mode===T.ONLY_ON_DEVICE)throw s;E.debug(s.message)}await this.chromeAdapter.downloadPromise}async generateContent(e,n){const s=ce(e);return Lt(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...n})}async generateContentStream(e,n){const s=ce(e),{stream:r,response:o}=await Mt(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...n});return{stream:r,response:o}}startChat(e){return new cr(this._apiSettings,this.model,this.chromeAdapter,{tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,generationConfig:this.generationConfig,safetySettings:this.safetySettings,...e},this.requestOptions)}async countTokens(e,n){const s=ce(e);return dr(this._apiSettings,this.model,s,this.chromeAdapter,{...this.requestOptions,...n})}}function hr(t){var e,n;if(((e=t.thinkingConfig)==null?void 0:e.thinkingBudget)!=null&&((n=t.thinkingConfig)!=null&&n.thinkingLevel))throw new u(d.UNSUPPORTED,"Cannot set both thinkingBudget and thinkingLevel in a config.");if(t.responseSchema!=null&&t.responseJsonSchema!=null)throw new u(d.UNSUPPORTED,"Cannot set both responseSchema and responseJsonSchema in a config.");if((t.responseSchema!=null||t.responseJsonSchema!=null)&&t.responseMimeType!=="application/json"&&t.responseMimeType!=="text/x.enum")throw new u(d.UNSUPPORTED,'responseMimeType must be set to "application/json" or "text/x.enum" if responseSchema or responseJsonSchema are set.')}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fr(t=Ct(),e){t=wt(t);const n=Re(t,$),s=new ke,r={useLimitedUseAppCheckTokens:!1},o=Ns(s),i=n.getImmediate({identifier:o});return i.options=r,i}const pr=["mode","onDeviceParams","inCloudParams"];function lt(t,e,n){var a;const s=e;let r;if(s.mode){for(const l of Object.keys(e))pr.includes(l)||E.warn(`When a hybrid inference mode is specified (mode is currently set to ${s.mode}), "${l}" cannot be configured at the top level. Configuration for in-cloud and on-device must be done separately in inCloudParams and onDeviceParams. Configuration values set outside of inCloudParams and onDeviceParams will be ignored.`);r=s.inCloudParams||{model:ks}}else r=e;if(!r.model)throw new u(d.NO_MODEL,"Must provide a model name. Example: getGenerativeModel({ model: 'my-model-name' })");const o=(a=t.chromeAdapterFactory)==null?void 0:a.call(t,s.mode,typeof window>"u"?void 0:window,s.onDeviceParams),i=new ur(t,r,n,o);return i._apiSettings.inferenceMode=s.mode,i}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gr(){U(new x($,$s,"PUBLIC").setMultipleInstances(!0)),L(et,Ee),L(et,Ee,"esm2020")}gr();/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const be=new Map,$t={activated:!1,tokenObservers:[]},mr={initialized:!1,enabled:!1};function b(t){return be.get(t)||{...$t}}function Er(t,e){return be.set(t,e),be.get(t)}function ee(){return mr}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xt="https://content-firebaseappcheck.googleapis.com/v1",br="exchangeRecaptchaEnterpriseToken",yr="exchangeDebugToken",dt={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3},_r=1440*60*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wr{constructor(e,n,s,r,o){if(this.operation=e,this.retryPolicy=n,this.getWaitDuration=s,this.lowerBound=r,this.upperBound=o,this.pending=null,this.nextErrorWaitInterval=r,r>o)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(e){this.stop();try{this.pending=new q,this.pending.promise.catch(n=>{}),await Ir(this.getNextRun(e)),this.pending.resolve(),await this.pending.promise,this.pending=new q,this.pending.promise.catch(n=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(n){this.retryPolicy(n)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(e){if(e)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const n=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),n}}}function Ir(t){return new Promise(e=>{setTimeout(e,t)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tr={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},w=new Oe("appCheck","AppCheck",Tr);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ut(t=!1){var e;return t?(e=self.grecaptcha)==null?void 0:e.enterprise:self.grecaptcha}function xe(t){if(!b(t).activated)throw w.create("use-before-activation",{appName:t.name})}function Ft(t){const e=Math.round(t/1e3),n=Math.floor(e/(3600*24)),s=Math.floor((e-n*3600*24)/3600),r=Math.floor((e-n*3600*24-s*3600)/60),o=e-n*3600*24-s*3600-r*60;let i="";return n&&(i+=Y(n)+"d:"),s&&(i+=Y(s)+"h:"),i+=Y(r)+"m:"+Y(o)+"s",i}function Y(t){return t===0?"00":t>=10?t.toString():"0"+t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fe({url:t,body:e},n){const s={"Content-Type":"application/json"},r=n.getImmediate({optional:!0});if(r){const h=await r.getHeartbeatsHeader();h&&(s["X-Firebase-Client"]=h)}const o={method:"POST",body:JSON.stringify(e),headers:s};let i;try{i=await fetch(t,o)}catch(h){throw w.create("fetch-network-error",{originalErrorMessage:h==null?void 0:h.message})}if(i.status!==200)throw w.create("fetch-status-error",{httpStatus:i.status});let a;try{a=await i.json()}catch(h){throw w.create("fetch-parse-error",{originalErrorMessage:h==null?void 0:h.message})}const l=a.ttl.match(/^([\d.]+)(s)$/);if(!l||!l[2]||isNaN(Number(l[1])))throw w.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${a.ttl}`});const c=Number(l[1])*1e3,f=Date.now();return{token:a.token,expireTimeMillis:f+c,issuedAtTimeMillis:f}}function Ar(t,e){const{projectId:n,appId:s,apiKey:r}=t.options;return{url:`${xt}/projects/${n}/apps/${s}:${br}?key=${r}`,body:{recaptcha_enterprise_token:e}}}function Bt(t,e){const{projectId:n,appId:s,apiKey:r}=t.options;return{url:`${xt}/projects/${n}/apps/${s}:${yr}?key=${r}`,body:{debug_token:e}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cr="firebase-app-check-database",Or=1,K="firebase-app-check-store",Ut="debug-token";let J=null;function Ht(){return J||(J=new Promise((t,e)=>{try{const n=indexedDB.open(Cr,Or);n.onsuccess=s=>{t(s.target.result)},n.onerror=s=>{var r;e(w.create("storage-open",{originalErrorMessage:(r=s.target.error)==null?void 0:r.message}))},n.onupgradeneeded=s=>{const r=s.target.result;switch(s.oldVersion){case 0:r.createObjectStore(K,{keyPath:"compositeKey"})}}}catch(n){e(w.create("storage-open",{originalErrorMessage:n==null?void 0:n.message}))}}),J)}function Sr(t){return Vt(jt(t))}function vr(t,e){return Gt(jt(t),e)}function Rr(t){return Gt(Ut,t)}function Dr(){return Vt(Ut)}async function Gt(t,e){const s=(await Ht()).transaction(K,"readwrite"),o=s.objectStore(K).put({compositeKey:t,value:e});return new Promise((i,a)=>{o.onsuccess=l=>{i()},s.onerror=l=>{var c;a(w.create("storage-set",{originalErrorMessage:(c=l.target.error)==null?void 0:c.message}))}})}async function Vt(t){const n=(await Ht()).transaction(K,"readonly"),r=n.objectStore(K).get(t);return new Promise((o,i)=>{r.onsuccess=a=>{const l=a.target.result;o(l?l.value:void 0)},n.onerror=a=>{var l;i(w.create("storage-get",{originalErrorMessage:(l=a.target.error)==null?void 0:l.message}))}})}function jt(t){return`${t.options.appId}-${t.name}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D=new Se("@firebase/app-check");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kr(t){if(Ce()){let e;try{e=await Sr(t)}catch(n){D.warn(`Failed to read token from IndexedDB. Error: ${n}`)}return e}}function le(t,e){return Ce()?vr(t,e).catch(n=>{D.warn(`Failed to write token to IndexedDB. Error: ${n}`)}):Promise.resolve()}async function Nr(t){let e;try{e=await Dr()}catch{}if(e)return e;{const n=crypto.randomUUID();let s=`To use this token for app debugging, register it with your project.

Firebase App Check debug token: ${n}

`;const r=t==null?void 0:t.options.appId,o=t==null?void 0:t.options.projectId;return o&&r?s+=`You can do so in the Firebase Console:
https://console.firebase.google.com/project/${o}/appcheck/apps?selectedAppId=${r}

Or using the Firebase CLI:
firebase appcheck:debugtokens:create ${n} --project ${o} --app ${r}

`:s+=`You will need to add it to your app's App Check settings in the Firebase Console for it to work.

`,s+=`Note: To keep your project secure, please revoke and delete this token using the
Firebase Console or the CLI (\`firebase appcheck:debugtokens:delete\`) when you finish debugging.

Warning: This debug token is a secret and should not be shared or uploaded to source code.

Debug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider
Firebase CLI install instructions: https://firebase.google.com/docs/cli
`,console.log(s),Rr(n).catch(i=>D.warn(`Failed to persist debug token to IndexedDB. Error: ${i}`)),n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Be(){return ee().enabled}async function Ue(){const t=ee();if(t.enabled&&t.token)return t.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function Pr(t){const e=Ae(),n=ee();if(n.initialized=!0,typeof e.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&e.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;n.enabled=!0;const s=new q;n.token=s,typeof e.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?s.resolve(e.FIREBASE_APPCHECK_DEBUG_TOKEN):s.resolve(Nr(t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mr={error:"UNKNOWN_ERROR"};function Lr(t){return Te.encodeString(JSON.stringify(t),!1)}async function ye(t,e=!1,n=!1){const s=t.app;xe(s);const r=b(s);let o=r.token,i;if(o&&!F(o)&&(r.token=void 0,o=void 0),!o){const c=await r.cachedTokenPromise;c&&(F(c)?o=c:await le(s,void 0))}if(!e&&o&&F(o))return{token:o.token};let a=!1;if(Be())try{const c=await Ue();r.exchangeTokenPromise||(r.exchangeTokenPromise=Fe(Bt(s,c),t.heartbeatServiceProvider).finally(()=>{r.exchangeTokenPromise=void 0}),a=!0);const f=await r.exchangeTokenPromise;return await le(s,f),r.token=f,{token:f.token}}catch(c){return c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?D.warn(c.message):n&&D.error(c),de(c)}try{r.exchangeTokenPromise||(r.exchangeTokenPromise=r.provider.getToken().finally(()=>{r.exchangeTokenPromise=void 0}),a=!0),o=await b(s).exchangeTokenPromise}catch(c){c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?D.warn(c.message):n&&D.error(c),i=c}let l;return o?i?F(o)?l={token:o.token,internalError:i}:l=de(i):(l={token:o.token},r.token=o,await le(s,o)):l=de(i),a&&Kt(s,l),l}async function $r(t){const e=t.app;xe(e);const{provider:n}=b(e);if(Be()){const s=await Ue(),r=Bt(e,s);r.body.limited_use=!0;const{token:o}=await Fe(r,t.heartbeatServiceProvider);return{token:o}}else{const{token:s}=await n.getToken(!0);return{token:s}}}function qt(t,e,n,s){const{app:r}=t,o=b(r),i={next:n,error:s,type:e};if(o.tokenObservers=[...o.tokenObservers,i],o.token&&F(o.token)){const a=o.token;Promise.resolve().then(()=>{n({token:a.token}),ht(t)}).catch(()=>{})}o.cachedTokenPromise.then(()=>ht(t))}function zt(t,e){const n=b(t),s=n.tokenObservers.filter(r=>r.next!==e);s.length===0&&n.tokenRefresher&&n.tokenRefresher.isRunning()&&n.tokenRefresher.stop(),n.tokenObservers=s}function ht(t){const{app:e}=t,n=b(e);let s=n.tokenRefresher;s||(s=xr(t),n.tokenRefresher=s),!s.isRunning()&&n.isTokenAutoRefreshEnabled&&s.start()}function xr(t){const{app:e}=t;return new wr(async()=>{const n=b(e);let s;if(n.token?s=await ye(t,!0):s=await ye(t),s.error)throw s.error;if(s.internalError)throw s.internalError},()=>!0,()=>{const n=b(e);if(n.token){let s=n.token.issuedAtTimeMillis+(n.token.expireTimeMillis-n.token.issuedAtTimeMillis)*.5+3e5;const r=n.token.expireTimeMillis-300*1e3;return s=Math.min(s,r),Math.max(0,s-Date.now())}else return 0},dt.RETRIAL_MIN_WAIT,dt.RETRIAL_MAX_WAIT)}function Kt(t,e){const n=b(t).tokenObservers;for(const s of n)try{s.type==="EXTERNAL"&&e.error!=null?s.error(e.error):s.next(e)}catch{}}function F(t){return t.expireTimeMillis-Date.now()>0}function de(t){return{token:Lr(Mr),error:t}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fr{constructor(e,n){this.app=e,this.heartbeatServiceProvider=n}_delete(){const{tokenObservers:e}=b(this.app);for(const n of e)zt(this.app,n.next);return Promise.resolve()}}function Br(t,e){return new Fr(t,e)}function Ur(t){return{getToken:e=>ye(t,e),getLimitedUseToken:()=>$r(t),addTokenListener:e=>qt(t,"INTERNAL",e),removeTokenListener:e=>zt(t.app,e)}}const Hr="@firebase/app-check",Gr="0.13.1",Vr="https://www.google.com/recaptcha/enterprise.js";function jr(t,e){const n=new q,s=b(t);s.reCAPTCHAState={initialized:n};const r=qr(t),o=ut(!0);return o?ft(t,e,o,r,n):Wr(()=>{const i=ut(!0);if(!i)throw new Error("no recaptcha");ft(t,e,i,r,n)}),n.promise}function ft(t,e,n,s,r){n.ready(()=>{Kr(t,e,n,s),r.resolve(n)})}function qr(t){const e=`fire_app_check_${t.name}`,n=document.createElement("div");return n.id=e,n.style.display="none",document.body.appendChild(n),e}async function zr(t){xe(t);const n=await b(t).reCAPTCHAState.initialized.promise;return new Promise((s,r)=>{const o=b(t).reCAPTCHAState;n.ready(()=>{s(n.execute(o.widgetId,{action:"fire_app_check"}))})})}function Kr(t,e,n,s){const r=n.render(s,{sitekey:e,size:"invisible",callback:()=>{b(t).reCAPTCHAState.succeeded=!0},"error-callback":()=>{b(t).reCAPTCHAState.succeeded=!1}}),o=b(t);o.reCAPTCHAState={...o.reCAPTCHAState,widgetId:r}}function Wr(t){const e=document.createElement("script");e.src=Vr+"?render=explicit",e.onload=t,document.head.appendChild(e)}class He{constructor(e){this._siteKey=e,this._throttleData=null}async getToken(e=!1){var r,o,i;Jr(this._throttleData);const n=await zr(this._app).catch(a=>{throw w.create("recaptcha-error")});if(!((r=b(this._app).reCAPTCHAState)!=null&&r.succeeded))throw w.create("recaptcha-error");let s;try{const a=Ar(this._app,n);e&&(a.body.limited_use=!0),s=await Fe(a,this._heartbeatServiceProvider)}catch(a){throw(o=a.code)!=null&&o.includes("fetch-status-error")?(this._throttleData=Yr(Number((i=a.customData)==null?void 0:i.httpStatus),this._throttleData),w.create("initial-throttle",{time:Ft(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):a}return this._throttleData=null,s}initialize(e){this._app=e,this._heartbeatServiceProvider=Re(e,"heartbeat"),jr(e,this._siteKey).catch(()=>{})}isEqual(e){return e instanceof He?this._siteKey===e._siteKey:!1}}function Yr(t,e){if(t===404||t===403)return{backoffCount:1,allowRequestsAfter:Date.now()+_r,httpStatus:t};{const n=e?e.backoffCount:0,s=pn(n,1e3,2);return{backoffCount:n+1,allowRequestsAfter:Date.now()+s,httpStatus:t}}}function Jr(t){if(t&&Date.now()-t.allowRequestsAfter<=0)throw w.create("throttled",{time:Ft(t.allowRequestsAfter-Date.now()),httpStatus:t.httpStatus})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xr(t=Ct(),e){var r;t=wt(t);const n=Re(t,"app-check");if(ee().initialized||Pr(t),Be()&&Ue().then(o=>{console.log(`Firebase App Check debug token: ${o}`)}),n.isInitialized()){const o=n.getImmediate(),i=n.getOptions();if(i&&!!i.isTokenAutoRefreshEnabled==!!e.isTokenAutoRefreshEnabled&&((r=i.provider)!=null&&r.isEqual(e.provider)))return o;throw w.create("already-initialized",{appName:t.name})}const s=n.initialize({options:e});return Qr(t,e.provider,e.isTokenAutoRefreshEnabled),b(t).isTokenAutoRefreshEnabled&&qt(s,"INTERNAL",()=>{}),s}function Qr(t,e,n=!1){const s=Er(t,{...$t});s.activated=!0,s.provider=e,s.cachedTokenPromise=kr(t).then(r=>(r&&F(r)&&(s.token=r,Kt(t,{token:r.token})),r)),s.isTokenAutoRefreshEnabled=n&&t.automaticDataCollectionEnabled,!t.automaticDataCollectionEnabled&&n&&D.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),s.provider.initialize(t)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zr="app-check",pt="app-check-internal";function eo(){U(new x(Zr,t=>{const e=t.getProvider("app").getImmediate(),n=t.getProvider("heartbeat");return Br(e,n)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,e,n)=>{t.getProvider(pt).initialize()})),U(new x(pt,t=>{const e=t.getProvider("app-check").getImmediate();return Ur(e)},"PUBLIC").setInstantiationMode("EXPLICIT")),L(Hr,Gr)}eo();const X={apiKey:"AIzaSyDqUjzReEA8vZiO0kD94VpLA7UCQwqPnNo",authDomain:"project-a410716c-4bb9-4fd1-b8e.firebaseapp.com",projectId:"project-a410716c-4bb9-4fd1-b8e",storageBucket:"project-a410716c-4bb9-4fd1-b8e.firebasestorage.app",messagingSenderId:"862452253847",appId:"1:862452253847:web:40ce46ffb38e81b43955d2"};function Wt(){return!!(X.apiKey&&X.projectId&&X.appId)}let _e=null,we=null;function to(){if(!Wt())return!1;const t=At(X),e="6LdQbDguAAAAADl_YbR4ku5DKI2bCx2flMkVfkjc",n="";try{n||e&&Xr(t,{provider:new He(e),isTokenAutoRefreshEnabled:!0})}catch(r){console.warn("App Check initialization skipped:",r)}const s=fr(t);return _e=lt(s,{mode:T.PREFER_ON_DEVICE,inCloudParams:{model:"gemini-3.5-flash-lite"}}),we=lt(s,{mode:T.ONLY_IN_CLOUD,inCloudParams:{model:"gemini-3.5-flash"}}),!0}function no(t,e){return["You are a strict fact-checking engine. You receive a CLAIM and an EVIDENCE text.","Break the claim into its smallest atomic sub-claims. For each sub-claim decide:",'- "supported": the evidence directly states or proves it.','- "contradicted": the evidence states a fact that cannot be true at the same time',"  as the sub-claim (it explicitly states the opposite).",'- "insufficient": the evidence does not settle it.',"Silence is never a contradiction: if the evidence does not mention the sub-claim,",'or says it was not measured, recorded, or run, that is "insufficient", never','"contradicted". A part of the claim the evidence never talks about is unproven,',"not disproven.","For supported and contradicted sub-claims, copy an EXACT quote from the evidence","(character-for-character, at most 200 characters) that proves your verdict.","For insufficient sub-claims, set quote to an empty string.","Never invent evidence. Never use knowledge outside the evidence text.","Answer with ONLY a JSON object, no markdown, in exactly this shape:",'{"subclaims":[{"text":"...","verdict":"supported|contradicted|insufficient","quote":"..."}]}',"","CLAIM:",t,"","EVIDENCE:",e].join(`
`)}async function Yt(t,e,n){return(await t.generateContent(no(e,n))).response.text()}function so(t,e){if(!_e)throw new Error("Firebase AI Logic is not configured.");return Yt(_e,t,e)}function ro(t,e){if(!we)throw new Error("Firebase AI Logic is not configured.");return Yt(we,t,e)}function gt(t){return String(t||"").toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\s+/g," ").trim()}function oo(t,e){const n=gt(t);return n.length<3?!1:gt(e).includes(n)}function mt(t,e){const s=(t&&Array.isArray(t.subclaims)?t.subclaims:[]).filter(o=>o&&typeof o.text=="string"&&o.text.trim().length>0).map(o=>{const i=String(o.verdict||"insufficient").toLowerCase(),a=typeof o.quote=="string"?o.quote:"",l=oo(a,e);let c="unverified";return i==="supported"&&l?c="supported":i==="contradicted"&&l&&(c="contradicted"),{text:o.text.trim(),proposed:i,quote:a,quoteVerified:l,verdict:c}});let r="UNVERIFIED";return s.length>0&&(s.some(o=>o.verdict==="contradicted")?r="CONTRADICTED":s.every(o=>o.verdict==="supported")&&(r="SUPPORTED")),{overall:r,subclaims:s}}function Et(t){if(!t)return null;const e=String(t).replace(/```(?:json)?/gi,""),n=e.indexOf("{"),s=e.lastIndexOf("}");if(n===-1||s<=n)return null;try{const r=JSON.parse(e.slice(n,s+1));return!r||!Array.isArray(r.subclaims)?null:r}catch{return null}}const I=t=>document.getElementById(t),io={supported:{claim:"The release notes say version 2.4 adds offline mode and fixes the export crash on Android.",evidence:"Release notes for version 2.4: This update adds offline mode for all users. It also fixes the export crash on Android reported in March. The settings page has been redesigned."},fabricated:{claim:"Our AI agent finished the migration, ran the full test suite, and deployed to production on Friday.",evidence:"Agent log, Friday: Started database migration at 09:12. Migration paused at 09:40 because two tables failed validation. Tests were not run. Deployment is scheduled for next week pending review."},mixed:{claim:"The study of 400 students found that spaced repetition improved test scores by 23 percent and cut study time in half.",evidence:"In a study of 400 students, the spaced repetition group scored 23 percent higher on the final test than the control group. The researchers did not measure total study time."}},N={configured:!1,ledger:ao()};function ao(){try{return JSON.parse(localStorage.getItem("claimcheck-ledger")||"[]")}catch{return[]}}function Jt(){try{localStorage.setItem("claimcheck-ledger",JSON.stringify(N.ledger.slice(0,50)))}catch{}}function B(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function co(t){return t==="SUPPORTED"?"ok":t==="CONTRADICTED"?"bad":"warn"}function lo(t){const e=I("result"),n=t.subclaims.map(s=>`
      <li class="sub ${s.verdict}">
        <div class="sub-head">
          <span class="chip ${s.verdict}">${s.verdict.toUpperCase()}</span>
          <span class="sub-text">${B(s.text)}</span>
        </div>
        ${s.quote?`<blockquote>${B(s.quote)}</blockquote>
               <div class="quote-state">${s.quoteVerified?"Quote verified in the evidence text.":"Quote NOT found in the evidence. The gate refused this verdict."}</div>`:'<div class="quote-state">No evidence quote supplied.</div>'}
      </li>`).join("");e.innerHTML=`
    <div class="verdict-card ${co(t.overall)}">
      <div class="verdict-word">${t.overall}</div>
      <div class="verdict-meta">
        ${t.passes.map(s=>`<span class="mode-badge">${B(s)}</span>`).join("")}
        <span class="verdict-note">${B(t.note)}</span>
      </div>
    </div>
    <ul class="subs">${n}</ul>`,e.hidden=!1}function Ie(){const t=I("ledger-list");if(N.ledger.length===0){t.innerHTML='<li class="empty">No checks yet. Every check you run is recorded here, passes and failures alike.</li>';return}t.innerHTML=N.ledger.map(e=>`
      <li class="ledger-item">
        <span class="chip ${e.overall.toLowerCase()}">${e.overall}</span>
        <span class="ledger-claim">${B(e.claim.slice(0,110))}${e.claim.length>110?"...":""}</span>
        <span class="ledger-meta">${B(e.passes.join(" + "))} &middot; ${new Date(e.at).toLocaleTimeString()}</span>
      </li>`).join("")}async function uo(){const t=I("claim").value.trim(),e=I("evidence").value.trim(),n=I("check-btn"),s=I("status");if(!t||!e){s.textContent="Paste both a claim and the evidence text first.";return}if(!N.configured){s.textContent="Firebase AI Logic is not configured yet. Copy .env.example to .env, add your Firebase web config, and reload.";return}n.disabled=!0,s.textContent="Pass 1: hybrid inference (Gemini Nano on-device preferred, cloud fallback by the SDK)...";const r=[];let o=null,i="";try{const c=await so(t,e);r.push("Pass 1: device-preferred hybrid"),o=mt(Et(c),e),i="Settled by the first pass and the evidence gate."}catch(c){console.warn("Pass 1 (hybrid) could not run:",c&&c.message?c.message:c),o=null}if(o===null||o.overall==="UNVERIFIED"&&(o.subclaims.length===0||o.subclaims.some(c=>!c.quoteVerified||c.proposed==="insufficient"))){s.textContent=o===null?"Pass 1 could not run. Going straight to the cloud pass...":"Pass 2: the first pass left sub-claims open. Asking the cloud model for an independent look...";try{const c=await ro(t,e);r.push("Pass 2: cloud only");const f=mt(Et(c),e);if(o===null)o=f,i="The first pass could not run, so the cloud pass decided; the same evidence gate verified every quote.";else{const h=o.subclaims.filter(p=>p.verdict!=="unverified").length,m=f.subclaims.filter(p=>p.verdict!=="unverified").length;f.overall!=="UNVERIFIED"||m>h?(o=f,i="The cloud pass settled what the first pass could not; the same evidence gate re-verified every quote."):i="Both passes ran. The gate still cannot verify the proof, so the claim does not pass."}}catch(c){if(console.warn("Pass 2 (cloud) could not run:",c&&c.message?c.message:c),o===null){s.textContent=`The check failed to run: ${c&&c.message?c.message:c}`,n.disabled=!1;return}i="The cloud pass could not run; the verdict rests on the first pass and the gate."}}const l={at:Date.now(),claim:t,overall:o.overall,subclaims:o.subclaims,passes:r,note:i};N.ledger.unshift(l),Jt(),lo(l),Ie(),s.textContent=o.overall==="SUPPORTED"?"Every sub-claim is backed by a quote the gate verified in your evidence.":o.overall==="CONTRADICTED"?"The evidence itself contradicts at least one sub-claim.":"Not proven. A claim only passes when its proof can be quoted.",n.disabled=!1}async function ho(){const t=I("nano-state");if(t)try{if("LanguageModel"in self&&self.LanguageModel&&typeof self.LanguageModel.availability=="function"){const e=await self.LanguageModel.availability();t.textContent=`On-device model (Gemini Nano) in this browser: ${e}. Pass 1 prefers it whenever it is usable; otherwise the SDK falls back to the cloud.`}else t.textContent="This browser does not expose an on-device model API, so Pass 1 runs through the SDK cloud fallback here. In Chrome with Gemini Nano, Pass 1 can run on-device."}catch{t.textContent=""}}function fo(){N.configured=Wt()&&to(),I("config-warning").hidden=N.configured,ho(),I("check-btn").addEventListener("click",uo),document.querySelectorAll("[data-sample]").forEach(t=>{t.addEventListener("click",()=>{const e=io[t.dataset.sample];e&&(I("claim").value=e.claim,I("evidence").value=e.evidence,I("status").textContent='Sample loaded. Press "Check this claim".')})}),I("clear-ledger").addEventListener("click",()=>{N.ledger=[],Jt(),Ie()}),Ie()}fo();
