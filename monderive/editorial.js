var MonderiveMotion=(()=>{var P=Object.defineProperty;var pe=Object.getOwnPropertyDescriptor;var fe=Object.getOwnPropertyNames;var le=Object.prototype.hasOwnProperty;var ce=(t,e)=>{for(var o in e)P(t,o,{get:e[o],enumerable:!0})},ue=(t,e,o,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of fe(e))!le.call(t,i)&&i!==o&&P(t,i,{get:()=>e[i],enumerable:!(r=pe(e,i))||r.enumerable});return t};var de=t=>ue(P({},"__esModule",{value:!0}),t);var Ve={};ce(Ve,{reveal:()=>Se});var T=class{constructor(e){this.stop=()=>{for(let r of this.animations)r.stop()};let o=new Set;for(let r of e)r&&o.add(r.grouped||r);this.animations=[...o]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let o=this.animations.map(r=>r.attachTimeline(e));return()=>{o.forEach((r,i)=>{r&&r(),this.animations[i].stop()})}}get time(){return this.getAll("time")}set time(e){for(let o of this.animations)o.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let o of this.animations)o.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return q(this.animations,"duration")}get iterationDuration(){return q(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function q(t,e){let o=0;for(let r=0;r<t.length;r++){let i=t[r][e];i!==null&&i>o&&(o=i)}return o}var h=class extends T{then(e,o){return this.finished.finally(e).then(()=>{})}};var D={};function B(t){let e;return()=>(e===void 0&&(e=t()),e)}var R=t=>t;var d=t=>t*1e3,g=t=>t/1e3;var I=t=>Array.isArray(t)&&typeof t[0]=="number";var x={delta:0,timestamp:0,isProcessing:!1};var S;function xe(){S=void 0}var w={now:()=>(S===void 0&&w.set(x.isProcessing||D.useManualTiming?x.timestamp:performance.now()),S),set:t=>{S=t,queueMicrotask(xe)}};var V=t=>t.startsWith("--");function H(t,e,o){V(e)?t.style.setProperty(e,o):t.style[e]=o}var $=(t,e,o)=>t.animate(e,o);function Y(t,{repeat:e,repeatType:o="loop"},r,i=1){let n,a,p=0;for(let m=0;m<t.length;m++){let f=t[m];f!==null&&(p++||(n=f),a=f)}let s=i<0||e&&o!=="loop"&&e%2===1?0:p-1;return!s||r===void 0?s?a:n:r}var U=(t,e,o=10)=>{let r="",i=Math.max(Math.round(e/o),2);for(let n=0;n<i;n++)r+=Math.round(t(n/(i-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`};function he(t,e){return{kind:t,animation:e,timestamp:w.now(),frameTimestamp:x.timestamp,frameIsProcessing:x.isProcessing}}function Z(t,e,o){let r=globalThis.__MOTION_INSPECT__;if(r)try{r({...he("animation-start",t),options:o?{...e,...o}:e})}catch{}}var E=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,o){return this.finished.then(e,o)}};var J={};function b(t,e){let o=B(t);return()=>J[e]??o()}var Q=b(()=>window.ScrollTimeline!==void 0,"scrollTimeline");function C(t){for(let e=1;e<t.length;e++)t[e]??(t[e]=t[e-1])}var u=([t,e,o,r])=>`cubic-bezier(${t}, ${e}, ${o}, ${r})`;var N={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:u([0,.65,.55,1]),circOut:u([.55,0,1,.45]),backIn:u([.31,.01,.66,-.59]),backOut:u([.33,1.53,.69,.99])};var v=b(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");function F(t,e){if(t)return typeof t=="function"?v()?U(t,e):"ease-out":I(t)?u(t):Array.isArray(t)?t.map(o=>F(o,e)||N.easeOut):N[t]}function X(t,e,o,{delay:r=0,duration:i=300,repeat:n=0,repeatType:a,ease:p="easeOut",times:c}={},s){let m={[e]:o};c&&(m.offset=c);let f=F(p,i);Array.isArray(f)&&(m.easing=f);let l={delay:r,duration:i,easing:Array.isArray(f)?"linear":f,fill:"both",iterations:n+1,direction:a==="reverse"?"alternate":"normal"};return s&&(l.pseudoElement=s),$(t,m,l)}function ee(t){return typeof t=="function"&&"applyToOptions"in t}function te({type:t,...e}){return ee(t)&&v()?t.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}var y=class extends E{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:o,name:r,keyframes:i,pseudoElement:n,allowFlatten:a=!1,finalKeyframe:p,onComplete:c}=e;this.isPseudoElement=!!n,this.allowFlatten=a,this.options=e,typeof process<"u";let s=te(e);this.animation=X(o,r,i,s,n),s.autoplay===!1&&this.animation.pause(),this.animation.onfinish=this.onFinish=()=>{if(this.animation.onfinish=null,this.finishedTime=this.time,!n){let m=Y(i,this.options,p,this.speed);this.updateMotionValue?.(m),H(o,r,m),this.animation.cancel()}c?.(),this.notifyFinished()},Z(this,e,s)}play(){this.isStopped||(this.manualStartTime=null,this.animation.onfinish=this.onFinish,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.isStopped||(this.animation.onfinish=this.onFinish),this.animation.finish?.()}cancel(){this.animation.onfinish=null;try{this.animation.cancel()}catch{}}stop(){this.isStopped||(this.isStopped=!0,!(this.state==="idle"||this.finishedTime!==null)&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel()))}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return g(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+g(e)}get time(){return g(Number(this.animation.currentTime)||0)}set time(e){let o=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=d(e),o&&(this.animation.pause(),this.updateFinished())}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,onAttach:o,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=this.onFinish=null,e&&Q()?(this.animation.timeline=e,o?.(this.animation),R):r(this)}};var oe=new WeakMap,O=(t,e="")=>`${t}:${e}`;function k(t){let e=oe.get(t);return e||(e=new Map,oe.set(t,e)),e}function re(t,e){if(t?.inherit&&e){let{inherit:o,...r}=t;return{...e,...r}}return t}function L(t,e){let o=t?.[e]??t?.default??t;return o!==t?re(o,t):o}var ie=new Set(["borderWidth","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderRadius","borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius","width","maxWidth","height","maxHeight","top","right","bottom","left","inset","insetBlock","insetBlockStart","insetBlockEnd","insetInline","insetInlineStart","insetInlineEnd","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingBlock","paddingBlockStart","paddingBlockEnd","paddingInline","paddingInlineStart","paddingInlineEnd","margin","marginTop","marginRight","marginBottom","marginLeft","marginBlock","marginBlockStart","marginBlockEnd","marginInline","marginInlineStart","marginInlineEnd","fontSize","backgroundPositionX","backgroundPositionY"]);function G(t,e){for(let o=0;o<t.length;o++)typeof t[o]=="number"&&ie.has(e)&&(t[o]=t[o]+"px")}var ne={};function W(t,e,o){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let r=e?e.current:ne.current?.root||document,i=o?.[t]??r.querySelectorAll(t);return i?Array.from(i):[]}return Array.from(t).filter(r=>r!=null)}function A(t,e){let o=window.getComputedStyle(t);return V(e)?o.getPropertyValue(e):o[e]}function ae(t,e,o,r){let i=[];return ge(i,t,e,o,r),ye(i)}function ge(t,e,o,r,i){if(e==null)return;let n=W(e,i),a=n.length;typeof process<"u";for(let p=0;p<a;p++){let c=n[p],s={...r};typeof s.delay=="function"&&(s.delay=s.delay(p,a));for(let m in o){let f=o[m];Array.isArray(f)||(f=[f]);let l={...L(s,m)};l.duration&&(l.duration=d(l.duration)),l.delay&&(l.delay=d(l.delay));let K=k(c),j=O(m,l.pseudoElement||""),z=K.get(j);z&&z.stop(),t.push({map:K,key:j,unresolvedKeyframes:f,options:{...l,element:c,name:m,allowFlatten:!s.type&&!s.ease}})}}}function ye(t){for(let o=0;o<t.length;o++){let{unresolvedKeyframes:r,options:i}=t[o],{element:n,name:a,pseudoElement:p}=i;!p&&r[0]===null&&(r[0]=A(n,a)),C(r),G(r,a),!p&&r.length<2&&r.unshift(A(n,a)),i.keyframes=r}let e=[];for(let o=0;o<t.length;o++){let{map:r,key:i,options:n}=t[o],a=new y(n);r.set(i,a),a.finished.finally(()=>r.delete(i)),e.push(a)}return e}var Te=t=>{function e(o,r,i){return new h(ae(o,r,i,t))}return e},M=Te();var _=matchMedia("(prefers-reduced-motion: reduce)"),me=[.2,.65,.3,1],se=document.querySelector(".cover h1");se&&!_.matches&&M(se,{opacity:[.7,1],transform:["translateY(7px)","translateY(0)"]},{duration:.48,ease:me});function Se(t){if(_.matches)return;let e=t.src;t.decode().then(()=>{e===t.src&&t.isConnected&&!_.matches&&M(t,{opacity:[.65,1],transform:["scale(.993)","scale(1)"]},{duration:.32,ease:me})}).catch(()=>{})}return de(Ve);})();

/*! node_modules/motion-dom
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */

/*! node_modules/motion-utils
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */

/*! node_modules/framer-motion
The MIT License (MIT)

Copyright (c) 2018 Framer B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */

/*! node_modules/motion
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
