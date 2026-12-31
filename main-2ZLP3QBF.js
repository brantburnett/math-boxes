var VS=Object.defineProperty,jS=Object.defineProperties;var BS=Object.getOwnPropertyDescriptors;var cg=Object.getOwnPropertySymbols;var zS=Object.prototype.hasOwnProperty,US=Object.prototype.propertyIsEnumerable;var dg=(t,n,e)=>n in t?VS(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e,g=(t,n)=>{for(var e in n||={})zS.call(n,e)&&dg(t,e,n[e]);if(cg)for(var e of cg(n))US.call(n,e)&&dg(t,e,n[e]);return t},U=(t,n)=>jS(t,BS(n));var be=(t,n,e)=>new Promise((i,r)=>{var o=l=>{try{s(e.next(l))}catch(c){r(c)}},a=l=>{try{s(e.throw(l))}catch(c){r(c)}},s=l=>l.done?i(l.value):Promise.resolve(l.value).then(o,a);s((e=e.apply(t,n)).next())});var ea=[null],zs=[!1],Yi=1,HS=null,We=Symbol("SIGNAL");function N(t){let n=ea[0];return ea[0]=t,n}function Us(){return ea[0]}var fi={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function On(t){if(zs[0])throw new Error("");let n=ea[0];if(n===null)return;n.consumerOnSignalRead(t);let e=n.producersTail;if(e!==void 0&&e.producer===t)return;let i,r=n.recomputing;if(r&&(i=e!==void 0?e.nextProducer:n.producers,i!==void 0&&i.producer===t)){n.producersTail=i,i.lastReadVersion=t.version,i.knownValidAtEpoch=Yi;return}let o=t.consumersTail;if(o!==void 0&&o.consumer===n&&(!r||o.knownValidAtEpoch===Yi))return;let a=Zr(n),s={producer:t,consumer:n,nextProducer:i,prevConsumer:void 0,knownValidAtEpoch:Yi,lastReadVersion:t.version,nextConsumer:void 0};n.producersTail=s,e!==void 0?e.nextProducer=s:n.producers=s,a&&hg(t,s)}function ug(){Yi++}function hi(t){if(!(Zr(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===Yi)){if(!t.producerMustRecompute(t)&&!qr(t)){Wr(t);return}t.producerRecomputeValue(t),Wr(t)}}function hu(t){if(t.consumers===void 0)return;let n=zs[0];zs[0]=!0;try{for(let e=t.consumers;e!==void 0;e=e.nextConsumer){let i=e.consumer;i.dirty||$S(i)}}finally{zs[0]=n}}function pu(){return ea[0]?.consumerAllowSignalWrites!==!1}function $S(t){t.dirty=!0,hu(t),t.consumerMarkedDirty?.(t)}function Wr(t){t.dirty=!1,t.lastCleanEpoch=Yi}function Fn(t){return t&&mg(t),N(t)}function mg(t){if(t.producersTail?.knownValidAtEpoch===Yi){let n=t.producers;for(;n!==void 0;)n.knownValidAtEpoch=null,n=n.nextProducer}t.producersTail=void 0,t.recomputing=!0}function pi(t,n){N(n),t&&fg(t)}function fg(t){t.recomputing=!1;let n=t.producersTail,e=n!==void 0?n.nextProducer:t.producers;if(e!==void 0){if(Zr(t))do e=gu(e);while(e!==void 0);n!==void 0?n.nextProducer=void 0:t.producers=void 0}}function qr(t){for(let n=t.producers;n!==void 0;n=n.nextProducer){let e=n.producer,i=n.lastReadVersion;if(i!==e.version||(hi(e),i!==e.version))return!0}return!1}function gi(t){if(Zr(t)){let n=t.producers;for(;n!==void 0;)n=gu(n)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function hg(t,n){let e=t.consumersTail,i=Zr(t);if(e!==void 0?(n.nextConsumer=e.nextConsumer,e.nextConsumer=n):(n.nextConsumer=void 0,t.consumers=n),n.prevConsumer=e,t.consumersTail=n,!i)for(let r=t.producers;r!==void 0;r=r.nextProducer)hg(r.producer,r)}function gu(t){let n=t.producer,e=t.nextProducer,i=t.nextConsumer,r=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,i!==void 0?i.prevConsumer=r:n.consumersTail=r,r!==void 0)r.nextConsumer=i;else if(n.consumers=i,!Zr(n)){let o=n.producers;for(;o!==void 0;)o=gu(o)}return e}function Zr(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function ta(t){HS?.(t)}function na(t,n){return Object.is(t,n)}function ia(t,n){let e=Object.create(GS);e.computation=t,n!==void 0&&(e.equal=n);let i=()=>{if(hi(e),On(e),e.value===Ht)throw e.error;return e.value};return i[We]=e,ta(e),i}var Qi=Symbol("UNSET"),Xi=Symbol("COMPUTING"),Ht=Symbol("ERRORED"),GS=U(g({},fi),{value:Qi,dirty:!0,error:null,equal:na,kind:"computed",producerMustRecompute(t){return t.value===Qi||t.value===Xi},producerRecomputeValue(t){if(t.value===Xi)throw new Error("");let n=t.value;t.value=Xi;let e=Fn(t),i,r=!1;try{i=t.computation(),N(null),r=n!==Qi&&n!==Ht&&i!==Ht&&t.equal(n,i),t.error=null}catch(o){i=Ht,t.error=o}finally{pi(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function WS(){throw new Error}var pg=WS;function gg(t){pg(t)}function bu(t){pg=t}var qS=null;function vu(t,n){let e=Object.create(Kr);e.value=t,n!==void 0&&(e.equal=n);let i=()=>bg(e);return i[We]=e,ta(e),[i,a=>bi(e,a),a=>Hs(e,a)]}function bg(t){return On(t),t.value}function bi(t,n){pu()||gg(t),t.equal(t.value,n)||(t.value=n,ZS(t))}function Hs(t,n){pu()||gg(t),bi(t,n(t.value))}var Kr=U(g({},fi),{equal:na,value:void 0,kind:"signal"});function ZS(t){t.version++,ug(),hu(t),qS?.(t)}var yu=U(g({},fi),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function _u(t){if(t.dirty=!1,t.version>0&&!qr(t))return;t.version++;let n=Fn(t);try{t.cleanup(),t.fn()}finally{pi(t,n)}}var wu=[void 0];function $s(){return wu[0]}function gn(t){let n=wu[0];return wu[0]=t,n}var vg=Symbol("NotFound");function Yr(t){return t===vg||t?.name==="\u0275NotFound"}function xu(t,n,e){let i=Object.create(KS);i.source=t,i.computation=n,e!=null&&(i.equal=e);let o=()=>{if(hi(i),On(i),i.value===Ht)throw i.error;return i.value};return o[We]=i,ta(i),o}function Su(t,n){hi(t),bi(t,n),Wr(t),t.error=null}function yg(t,n){if(hi(t),t.value===Ht)throw t.error;Hs(t,n),Wr(t)}var KS=U(g({},fi),{value:Qi,dirty:!0,error:null,equal:na,kind:"linkedSignal",producerMustRecompute(t){return t.value===Qi||t.value===Xi},producerRecomputeValue(t){if(t.value===Xi)throw new Error("");let n=t.value;t.value=Xi;let e=Fn(t),i,r=!1;try{let o=t.source(),a=n!==Qi&&n!==Ht,s=a?{source:t.sourceValue,value:n}:void 0;i=t.computation(o,s),t.sourceValue=o,N(null),r=a&&i!==Ht&&t.equal(n,i),t.error=null}catch(o){i=Ht,t.error=o}finally{pi(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function _g(t){let n=N(null);try{return t()}finally{N(n)}}function X(t){return typeof t=="function"}function Qr(t){let e=t(i=>{Error.call(i),i.stack=new Error().stack});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var Gs=Qr(t=>function(e){t(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e});function Ji(t,n){if(t){let e=t.indexOf(n);0<=e&&t.splice(e,1)}}var we=class t{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let o of e)o.remove(this);else e.remove(this);let{initialTeardown:i}=this;if(X(i))try{i()}catch(o){n=o instanceof Gs?o.errors:[o]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let o of r)try{wg(o)}catch(a){n=n??[],a instanceof Gs?n=[...n,...a.errors]:n.push(a)}}if(n)throw new Gs(n)}}add(n){var e;if(n&&n!==this)if(this.closed)wg(n);else{if(n instanceof t){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(n)}}_hasParent(n){let{_parentage:e}=this;return e===n||Array.isArray(e)&&e.includes(n)}_addParent(n){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(n),e):e?[e,n]:n}_removeParent(n){let{_parentage:e}=this;e===n?this._parentage=null:Array.isArray(e)&&Ji(e,n)}remove(n){let{_finalizers:e}=this;e&&Ji(e,n),n instanceof t&&n._removeParent(this)}};we.EMPTY=(()=>{let t=new we;return t.closed=!0,t})();var Cu=we.EMPTY;function Ws(t){return t instanceof we||t&&"closed"in t&&X(t.remove)&&X(t.add)&&X(t.unsubscribe)}function wg(t){X(t)?t():t.unsubscribe()}var nn={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Xr={setTimeout(t,n,...e){let{delegate:i}=Xr;return i?.setTimeout?i.setTimeout(t,n,...e):setTimeout(t,n,...e)},clearTimeout(t){let{delegate:n}=Xr;return(n?.clearTimeout||clearTimeout)(t)},delegate:void 0};function qs(t){Xr.setTimeout(()=>{let{onUnhandledError:n}=nn;if(n)n(t);else throw t})}function Ln(){}var xg=Eu("C",void 0,void 0);function Sg(t){return Eu("E",void 0,t)}function Cg(t){return Eu("N",t,void 0)}function Eu(t,n,e){return{kind:t,value:n,error:e}}var er=null;function Jr(t){if(nn.useDeprecatedSynchronousErrorHandling){let n=!er;if(n&&(er={errorThrown:!1,error:null}),t(),n){let{errorThrown:e,error:i}=er;if(er=null,e)throw i}}else t()}function Eg(t){nn.useDeprecatedSynchronousErrorHandling&&er&&(er.errorThrown=!0,er.error=t)}var tr=class extends we{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,Ws(n)&&n.add(this)):this.destination=XS}static create(n,e,i){return new Pn(n,e,i)}next(n){this.isStopped?Iu(Cg(n),this):this._next(n)}error(n){this.isStopped?Iu(Sg(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?Iu(xg,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},YS=Function.prototype.bind;function Du(t,n){return YS.call(t,n)}var Nu=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:e}=this;if(e.next)try{e.next(n)}catch(i){Zs(i)}}error(n){let{partialObserver:e}=this;if(e.error)try{e.error(n)}catch(i){Zs(i)}else Zs(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(e){Zs(e)}}},Pn=class extends tr{constructor(n,e,i){super();let r;if(X(n)||!n)r={next:n??void 0,error:e??void 0,complete:i??void 0};else{let o;this&&nn.useDeprecatedNextContext?(o=Object.create(n),o.unsubscribe=()=>this.unsubscribe(),r={next:n.next&&Du(n.next,o),error:n.error&&Du(n.error,o),complete:n.complete&&Du(n.complete,o)}):r=n}this.destination=new Nu(r)}};function Zs(t){nn.useDeprecatedSynchronousErrorHandling?Eg(t):qs(t)}function QS(t){throw t}function Iu(t,n){let{onStoppedNotification:e}=nn;e&&Xr.setTimeout(()=>e(t,n))}var XS={closed:!0,next:Ln,error:QS,complete:Ln};var eo=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Ft(t){return t}function Ks(...t){return ku(t)}function ku(t){return t.length===0?Ft:t.length===1?t[0]:function(e){return t.reduce((i,r)=>r(i),e)}}var M=class t{constructor(n){n&&(this._subscribe=n)}lift(n){let e=new t;return e.source=this,e.operator=n,e}subscribe(n,e,i){let r=eC(n)?n:new Pn(n,e,i);return Jr(()=>{let{operator:o,source:a}=this;r.add(o?o.call(r,a):a?this._subscribe(r):this._trySubscribe(r))}),r}_trySubscribe(n){try{return this._subscribe(n)}catch(e){n.error(e)}}forEach(n,e){return e=Dg(e),new e((i,r)=>{let o=new Pn({next:a=>{try{n(a)}catch(s){r(s),o.unsubscribe()}},error:r,complete:i});this.subscribe(o)})}_subscribe(n){var e;return(e=this.source)===null||e===void 0?void 0:e.subscribe(n)}[eo](){return this}pipe(...n){return ku(n)(this)}toPromise(n){return n=Dg(n),new n((e,i)=>{let r;this.subscribe(o=>r=o,o=>i(o),()=>e(r))})}};M.create=t=>new M(t);function Dg(t){var n;return(n=t??nn.Promise)!==null&&n!==void 0?n:Promise}function JS(t){return t&&X(t.next)&&X(t.error)&&X(t.complete)}function eC(t){return t&&t instanceof tr||JS(t)&&Ws(t)}function tC(t){return X(t?.lift)}function te(t){return n=>{if(tC(n))return n.lift(function(e){try{return t(e,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function ie(t,n,e,i,r){return new Mu(t,n,e,i,r)}var Mu=class extends tr{constructor(n,e,i,r,o,a){super(n),this.onFinalize=o,this.shouldUnsubscribe=a,this._next=e?function(s){try{e(s)}catch(l){n.error(l)}}:super._next,this._error=r?function(s){try{r(s)}catch(l){n.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(s){n.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};var Ig=Qr(t=>function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var E=class extends M{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(n){let e=new Ys(this,this);return e.operator=n,e}_throwIfClosed(){if(this.closed)throw new Ig}next(n){Jr(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let e of this.currentObservers)e.next(n)}})}error(n){Jr(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=n;let{observers:e}=this;for(;e.length;)e.shift().error(n)}})}complete(){Jr(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:n}=this;for(;n.length;)n.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0}_trySubscribe(n){return this._throwIfClosed(),super._trySubscribe(n)}_subscribe(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)}_innerSubscribe(n){let{hasError:e,isStopped:i,observers:r}=this;return e||i?Cu:(this.currentObservers=null,r.push(n),new we(()=>{this.currentObservers=null,Ji(r,n)}))}_checkFinalizedStatuses(n){let{hasError:e,thrownError:i,isStopped:r}=this;e?n.error(i):r&&n.complete()}asObservable(){let n=new M;return n.source=this,n}};E.create=(t,n)=>new Ys(t,n);var Ys=class extends E{constructor(n,e){super(),this.destination=n,this.source=e}next(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.next)===null||i===void 0||i.call(e,n)}error(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.error)===null||i===void 0||i.call(e,n)}complete(){var n,e;(e=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||e===void 0||e.call(n)}_subscribe(n){var e,i;return(i=(e=this.source)===null||e===void 0?void 0:e.subscribe(n))!==null&&i!==void 0?i:Cu}};var Pe=class extends E{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let e=super._subscribe(n);return!e.closed&&n.next(this._value),e}getValue(){let{hasError:n,thrownError:e,_value:i}=this;if(n)throw e;return this._throwIfClosed(),i}next(n){super.next(this._value=n)}};var ra={now(){return(ra.delegate||Date).now()},delegate:void 0};var oa=class extends E{constructor(n=1/0,e=1/0,i=ra){super(),this._bufferSize=n,this._windowTime=e,this._timestampProvider=i,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,e)}next(n){let{isStopped:e,_buffer:i,_infiniteTimeWindow:r,_timestampProvider:o,_windowTime:a}=this;e||(i.push(n),!r&&i.push(o.now()+a)),this._trimBuffer(),super.next(n)}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(n),{_infiniteTimeWindow:i,_buffer:r}=this,o=r.slice();for(let a=0;a<o.length&&!n.closed;a+=i?1:2)n.next(o[a]);return this._checkFinalizedStatuses(n),e}_trimBuffer(){let{_bufferSize:n,_timestampProvider:e,_buffer:i,_infiniteTimeWindow:r}=this,o=(r?1:2)*n;if(n<1/0&&o<i.length&&i.splice(0,i.length-o),!r){let a=e.now(),s=0;for(let l=1;l<i.length&&i[l]<=a;l+=2)s=l;s&&i.splice(0,s+1)}}};var Qs=class extends we{constructor(n,e){super()}schedule(n,e=0){return this}};var aa={setInterval(t,n,...e){let{delegate:i}=aa;return i?.setInterval?i.setInterval(t,n,...e):setInterval(t,n,...e)},clearInterval(t){let{delegate:n}=aa;return(n?.clearInterval||clearInterval)(t)},delegate:void 0};var Xs=class extends Qs{constructor(n,e){super(n,e),this.scheduler=n,this.work=e,this.pending=!1}schedule(n,e=0){var i;if(this.closed)return this;this.state=n;let r=this.id,o=this.scheduler;return r!=null&&(this.id=this.recycleAsyncId(o,r,e)),this.pending=!0,this.delay=e,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(o,this.id,e),this}requestAsyncId(n,e,i=0){return aa.setInterval(n.flush.bind(n,this),i)}recycleAsyncId(n,e,i=0){if(i!=null&&this.delay===i&&this.pending===!1)return e;e!=null&&aa.clearInterval(e)}execute(n,e){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let i=this._execute(n,e);if(i)return i;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(n,e){let i=!1,r;try{this.work(n)}catch(o){i=!0,r=o||new Error("Scheduled action threw falsy error")}if(i)return this.unsubscribe(),r}unsubscribe(){if(!this.closed){let{id:n,scheduler:e}=this,{actions:i}=e;this.work=this.state=this.scheduler=null,this.pending=!1,Ji(i,this),n!=null&&(this.id=this.recycleAsyncId(e,n,null)),this.delay=null,super.unsubscribe()}}};var to=class t{constructor(n,e=t.now){this.schedulerActionCtor=n,this.now=e}schedule(n,e=0,i){return new this.schedulerActionCtor(this,n).schedule(i,e)}};to.now=ra.now;var Js=class extends to{constructor(n,e=to.now){super(n,e),this.actions=[],this._active=!1}flush(n){let{actions:e}=this;if(this._active){e.push(n);return}let i;this._active=!0;do if(i=n.execute(n.state,n.delay))break;while(n=e.shift());if(this._active=!1,i){for(;n=e.shift();)n.unsubscribe();throw i}}};var Vn=new Js(Xs),Ng=Vn;var qe=new M(t=>t.complete());function el(t){return t&&X(t.schedule)}function Tu(t){return t[t.length-1]}function tl(t){return X(Tu(t))?t.pop():void 0}function bn(t){return el(Tu(t))?t.pop():void 0}function kg(t,n){return typeof Tu(t)=="number"?t.pop():n}function Tg(t,n,e,i){function r(o){return o instanceof e?o:new e(function(a){a(o)})}return new(e||(e=Promise))(function(o,a){function s(d){try{c(i.next(d))}catch(m){a(m)}}function l(d){try{c(i.throw(d))}catch(m){a(m)}}function c(d){d.done?o(d.value):r(d.value).then(s,l)}c((i=i.apply(t,n||[])).next())})}function Mg(t){var n=typeof Symbol=="function"&&Symbol.iterator,e=n&&t[n],i=0;if(e)return e.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&i>=t.length&&(t=void 0),{value:t&&t[i++],done:!t}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function nr(t){return this instanceof nr?(this.v=t,this):new nr(t)}function Ag(t,n,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=e.apply(t,n||[]),r,o=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),r[Symbol.asyncIterator]=function(){return this},r;function a(f){return function(p){return Promise.resolve(p).then(f,m)}}function s(f,p){i[f]&&(r[f]=function(x){return new Promise(function(C,F){o.push([f,x,C,F])>1||l(f,x)})},p&&(r[f]=p(r[f])))}function l(f,p){try{c(i[f](p))}catch(x){h(o[0][3],x)}}function c(f){f.value instanceof nr?Promise.resolve(f.value.v).then(d,m):h(o[0][2],f)}function d(f){l("next",f)}function m(f){l("throw",f)}function h(f,p){f(p),o.shift(),o.length&&l(o[0][0],o[0][1])}}function Rg(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t[Symbol.asyncIterator],e;return n?n.call(t):(t=typeof Mg=="function"?Mg(t):t[Symbol.iterator](),e={},i("next"),i("throw"),i("return"),e[Symbol.asyncIterator]=function(){return this},e);function i(o){e[o]=t[o]&&function(a){return new Promise(function(s,l){a=t[o](a),r(s,l,a.done,a.value)})}}function r(o,a,s,l){Promise.resolve(l).then(function(c){o({value:c,done:s})},a)}}var nl=(t=>t&&typeof t.length=="number"&&typeof t!="function");function il(t){return X(t?.then)}function rl(t){return X(t[eo])}function ol(t){return Symbol.asyncIterator&&X(t?.[Symbol.asyncIterator])}function al(t){return new TypeError(`You provided ${t!==null&&typeof t=="object"?"an invalid object":`'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function nC(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var sl=nC();function ll(t){return X(t?.[sl])}function cl(t){return Ag(this,arguments,function*(){let e=t.getReader();try{for(;;){let{value:i,done:r}=yield nr(e.read());if(r)return yield nr(void 0);yield yield nr(i)}}finally{e.releaseLock()}})}function dl(t){return X(t?.getReader)}function Ie(t){if(t instanceof M)return t;if(t!=null){if(rl(t))return iC(t);if(nl(t))return rC(t);if(il(t))return oC(t);if(ol(t))return Og(t);if(ll(t))return aC(t);if(dl(t))return sC(t)}throw al(t)}function iC(t){return new M(n=>{let e=t[eo]();if(X(e.subscribe))return e.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function rC(t){return new M(n=>{for(let e=0;e<t.length&&!n.closed;e++)n.next(t[e]);n.complete()})}function oC(t){return new M(n=>{t.then(e=>{n.closed||(n.next(e),n.complete())},e=>n.error(e)).then(null,qs)})}function aC(t){return new M(n=>{for(let e of t)if(n.next(e),n.closed)return;n.complete()})}function Og(t){return new M(n=>{lC(t,n).catch(e=>n.error(e))})}function sC(t){return Og(cl(t))}function lC(t,n){var e,i,r,o;return Tg(this,void 0,void 0,function*(){try{for(e=Rg(t);i=yield e.next(),!i.done;){let a=i.value;if(n.next(a),n.closed)return}}catch(a){r={error:a}}finally{try{i&&!i.done&&(o=e.return)&&(yield o.call(e))}finally{if(r)throw r.error}}n.complete()})}function Dt(t,n,e,i=0,r=!1){let o=n.schedule(function(){e(),r?t.add(this.schedule(null,i)):this.unsubscribe()},i);if(t.add(o),!r)return o}function ul(t,n=0){return te((e,i)=>{e.subscribe(ie(i,r=>Dt(i,t,()=>i.next(r),n),()=>Dt(i,t,()=>i.complete(),n),r=>Dt(i,t,()=>i.error(r),n)))})}function ml(t,n=0){return te((e,i)=>{i.add(t.schedule(()=>e.subscribe(i),n))})}function Fg(t,n){return Ie(t).pipe(ml(n),ul(n))}function Lg(t,n){return Ie(t).pipe(ml(n),ul(n))}function Pg(t,n){return new M(e=>{let i=0;return n.schedule(function(){i===t.length?e.complete():(e.next(t[i++]),e.closed||this.schedule())})})}function Vg(t,n){return new M(e=>{let i;return Dt(e,n,()=>{i=t[sl](),Dt(e,n,()=>{let r,o;try{({value:r,done:o}=i.next())}catch(a){e.error(a);return}o?e.complete():e.next(r)},0,!0)}),()=>X(i?.return)&&i.return()})}function fl(t,n){if(!t)throw new Error("Iterable cannot be null");return new M(e=>{Dt(e,n,()=>{let i=t[Symbol.asyncIterator]();Dt(e,n,()=>{i.next().then(r=>{r.done?e.complete():e.next(r.value)})},0,!0)})})}function jg(t,n){return fl(cl(t),n)}function Bg(t,n){if(t!=null){if(rl(t))return Fg(t,n);if(nl(t))return Pg(t,n);if(il(t))return Lg(t,n);if(ol(t))return fl(t,n);if(ll(t))return Vg(t,n);if(dl(t))return jg(t,n)}throw al(t)}function Ve(t,n){return n?Bg(t,n):Ie(t)}function R(...t){let n=bn(t);return Ve(t,n)}function sa(t,n){let e=X(t)?t:()=>t,i=r=>r.error(e());return new M(n?r=>n.schedule(i,0,r):i)}function hl(t){return!!t&&(t instanceof M||X(t.lift)&&X(t.subscribe))}var ir=Qr(t=>function(){t(this),this.name="EmptyError",this.message="no elements in sequence"});function zg(t){return t instanceof Date&&!isNaN(t)}function I(t,n){return te((e,i)=>{let r=0;e.subscribe(ie(i,o=>{i.next(t.call(n,o,r++))}))})}var{isArray:cC}=Array;function dC(t,n){return cC(n)?t(...n):t(n)}function pl(t){return I(n=>dC(t,n))}var{isArray:uC}=Array,{getPrototypeOf:mC,prototype:fC,keys:hC}=Object;function gl(t){if(t.length===1){let n=t[0];if(uC(n))return{args:n,keys:null};if(pC(n)){let e=hC(n);return{args:e.map(i=>n[i]),keys:e}}}return{args:t,keys:null}}function pC(t){return t&&typeof t=="object"&&mC(t)===fC}function bl(t,n){return t.reduce((e,i,r)=>(e[i]=n[r],e),{})}function vi(...t){let n=bn(t),e=tl(t),{args:i,keys:r}=gl(t);if(i.length===0)return Ve([],n);let o=new M(gC(i,n,r?a=>bl(r,a):Ft));return e?o.pipe(pl(e)):o}function gC(t,n,e=Ft){return i=>{Ug(n,()=>{let{length:r}=t,o=new Array(r),a=r,s=r;for(let l=0;l<r;l++)Ug(n,()=>{let c=Ve(t[l],n),d=!1;c.subscribe(ie(i,m=>{o[l]=m,d||(d=!0,s--),s||i.next(e(o.slice()))},()=>{--a||i.complete()}))},i)},i)}}function Ug(t,n,e){t?Dt(e,t,n):n()}function Hg(t,n,e,i,r,o,a,s){let l=[],c=0,d=0,m=!1,h=()=>{m&&!l.length&&!c&&n.complete()},f=x=>c<i?p(x):l.push(x),p=x=>{o&&n.next(x),c++;let C=!1;Ie(e(x,d++)).subscribe(ie(n,F=>{r?.(F),o?f(F):n.next(F)},()=>{C=!0},void 0,()=>{if(C)try{for(c--;l.length&&c<i;){let F=l.shift();a?Dt(n,a,()=>p(F)):p(F)}h()}catch(F){n.error(F)}}))};return t.subscribe(ie(n,f,()=>{m=!0,h()})),()=>{s?.()}}function lt(t,n,e=1/0){return X(n)?lt((i,r)=>I((o,a)=>n(i,o,r,a))(Ie(t(i,r))),e):(typeof n=="number"&&(e=n),te((i,r)=>Hg(i,r,t,e)))}function vl(t=1/0){return lt(Ft,t)}function $g(){return vl(1)}function vn(...t){return $g()(Ve(t,bn(t)))}function la(t){return new M(n=>{Ie(t()).subscribe(n)})}function ca(...t){let n=tl(t),{args:e,keys:i}=gl(t),r=new M(o=>{let{length:a}=e;if(!a){o.complete();return}let s=new Array(a),l=a,c=a;for(let d=0;d<a;d++){let m=!1;Ie(e[d]).subscribe(ie(o,h=>{m||(m=!0,c--),s[d]=h},()=>l--,void 0,()=>{(!l||!m)&&(c||o.next(i?bl(i,s):s),o.complete())}))}});return n?r.pipe(pl(n)):r}function jn(t=0,n,e=Ng){let i=-1;return n!=null&&(el(n)?e=n:i=n),new M(r=>{let o=zg(t)?+t-e.now():t;o<0&&(o=0);let a=0;return e.schedule(function(){r.closed||(r.next(a++),0<=i?this.schedule(void 0,i):r.complete())},o)})}function da(t=0,n=Vn){return t<0&&(t=0),jn(t,t,n)}function rr(...t){let n=bn(t),e=kg(t,1/0),i=t;return i.length?i.length===1?Ie(i[0]):vl(e)(Ve(i,n)):qe}var Bn=new M(Ln);function me(t,n){return te((e,i)=>{let r=0;e.subscribe(ie(i,o=>t.call(n,o,r++)&&i.next(o)))})}function Gg(t){return te((n,e)=>{let i=!1,r=null,o=null,a=!1,s=()=>{if(o?.unsubscribe(),o=null,i){i=!1;let c=r;r=null,e.next(c)}a&&e.complete()},l=()=>{o=null,a&&e.complete()};n.subscribe(ie(e,c=>{i=!0,r=c,o||Ie(t(c)).subscribe(o=ie(e,s,l))},()=>{a=!0,(!i||!o||o.closed)&&e.complete()}))})}function yl(t,n=Vn){return Gg(()=>jn(t,n))}function yi(t){return te((n,e)=>{let i=null,r=!1,o;i=n.subscribe(ie(e,void 0,void 0,a=>{o=Ie(t(a,yi(t)(n))),i?(i.unsubscribe(),i=null,o.subscribe(e)):r=!0})),r&&(i.unsubscribe(),i=null,o.subscribe(e))})}function no(t,n){return X(n)?lt(t,n,1):lt(t,1)}function or(t,n=Vn){return te((e,i)=>{let r=null,o=null,a=null,s=()=>{if(r){r.unsubscribe(),r=null;let c=o;o=null,i.next(c)}};function l(){let c=a+t,d=n.now();if(d<c){r=this.schedule(void 0,c-d),i.add(r);return}s()}e.subscribe(ie(i,c=>{o=c,a=n.now(),r||(r=n.schedule(l,t),i.add(r))},()=>{s(),i.complete()},void 0,()=>{o=r=null}))})}function Wg(t){return te((n,e)=>{let i=!1;n.subscribe(ie(e,r=>{i=!0,e.next(r)},()=>{i||e.next(t),e.complete()}))})}function je(t){return t<=0?()=>qe:te((n,e)=>{let i=0;n.subscribe(ie(e,r=>{++i<=t&&(e.next(r),t<=i&&e.complete())}))})}function qg(){return te((t,n)=>{t.subscribe(ie(n,Ln))})}function io(t){return I(()=>t)}function ro(t,n){return n?e=>vn(n.pipe(je(1),qg()),e.pipe(ro(t))):lt((e,i)=>Ie(t(e,i)).pipe(je(1),io(e)))}function Au(t,n=Vn){let e=jn(t,n);return ro(()=>e)}function ar(t,n=Ft){return t=t??bC,te((e,i)=>{let r,o=!0;e.subscribe(ie(i,a=>{let s=n(a);(o||!t(r,s))&&(o=!1,r=s,i.next(a))}))})}function bC(t,n){return t===n}function Zg(t=vC){return te((n,e)=>{let i=!1;n.subscribe(ie(e,r=>{i=!0,e.next(r)},()=>i?e.complete():e.error(t())))})}function vC(){return new ir}function sr(t){return te((n,e)=>{try{n.subscribe(e)}finally{e.add(t)}})}function zn(t,n){let e=arguments.length>=2;return i=>i.pipe(t?me((r,o)=>t(r,o,i)):Ft,je(1),e?Wg(n):Zg(()=>new ir))}function _l(t){return t<=0?()=>qe:te((n,e)=>{let i=[];n.subscribe(ie(e,r=>{i.push(r),t<i.length&&i.shift()},()=>{for(let r of i)e.next(r);e.complete()},void 0,()=>{i=null}))})}function Ru(){return te((t,n)=>{let e,i=!1;t.subscribe(ie(n,r=>{let o=e;e=r,i&&n.next([o,r]),i=!0}))})}function ua(t={}){let{connector:n=()=>new E,resetOnError:e=!0,resetOnComplete:i=!0,resetOnRefCountZero:r=!0}=t;return o=>{let a,s,l,c=0,d=!1,m=!1,h=()=>{s?.unsubscribe(),s=void 0},f=()=>{h(),a=l=void 0,d=m=!1},p=()=>{let x=a;f(),x?.unsubscribe()};return te((x,C)=>{c++,!m&&!d&&h();let F=l=l??n();C.add(()=>{c--,c===0&&!m&&!d&&(s=Ou(p,r))}),F.subscribe(C),!a&&c>0&&(a=new Pn({next:B=>F.next(B),error:B=>{m=!0,h(),s=Ou(f,e,B),F.error(B)},complete:()=>{d=!0,h(),s=Ou(f,i),F.complete()}}),Ie(x).subscribe(a))})(o)}}function Ou(t,n,...e){if(n===!0){t();return}if(n===!1)return;let i=new Pn({next:()=>{i.unsubscribe(),t()}});return Ie(n(...e)).subscribe(i)}function Fu(t,n,e){let i,r=!1;return t&&typeof t=="object"?{bufferSize:i=1/0,windowTime:n=1/0,refCount:r=!1,scheduler:e}=t:i=t??1/0,ua({connector:()=>new oa(i,n,e),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:r})}function ma(t){return me((n,e)=>t<=e)}function rn(...t){let n=bn(t);return te((e,i)=>{(n?vn(t,e,n):vn(t,e)).subscribe(i)})}function Fe(t,n){return te((e,i)=>{let r=null,o=0,a=!1,s=()=>a&&!r&&i.complete();e.subscribe(ie(i,l=>{r?.unsubscribe();let c=0,d=o++;Ie(t(l,d)).subscribe(r=ie(i,m=>i.next(n?n(l,m,d,c++):m),()=>{r=null,s()}))},()=>{a=!0,s()}))})}function xe(t){return te((n,e)=>{Ie(t).subscribe(ie(e,()=>e.complete(),Ln)),!e.closed&&n.subscribe(e)})}function ht(t,n,e){let i=X(t)||n||e?{next:t,error:n,complete:e}:t;return i?te((r,o)=>{var a;(a=i.subscribe)===null||a===void 0||a.call(i);let s=!0;r.subscribe(ie(o,l=>{var c;(c=i.next)===null||c===void 0||c.call(i,l),o.next(l)},()=>{var l;s=!1,(l=i.complete)===null||l===void 0||l.call(i),o.complete()},l=>{var c;s=!1,(c=i.error)===null||c===void 0||c.call(i,l),o.error(l)},()=>{var l,c;s&&((l=i.unsubscribe)===null||l===void 0||l.call(i)),(c=i.finalize)===null||c===void 0||c.call(i)}))}):Ft}var Qu="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",y=class extends Error{code;constructor(n,e){super($t(n,e)),this.code=n}};function yC(t){return`NG0${Math.abs(t)}`}function $t(t,n){return`${yC(t)}${n?": "+n:""}`}function Ce(t){for(let n in t)if(t[n]===Ce)return n;throw Error("")}function eb(t,n){for(let e in n)Object.hasOwn(n,e)&&!Object.hasOwn(t,e)&&(t[e]=n[e])}function va(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(va).join(", ")}]`;if(t==null)return""+t;let n=t.overriddenName||t.name;if(n)return`${n}`;let e=t.toString();if(e==null)return""+e;let i=e.indexOf(`
`);return i>=0?e.slice(0,i):e}function Il(t,n){return t?n?`${t} ${n}`:t:n||""}var _C=Ce({__forward_ref__:Ce});function Qe(t){return t.__forward_ref__=Qe,t}function ct(t){return Xu(t)?t():t}function Xu(t){return typeof t=="function"&&Object.hasOwn(t,_C)&&t.__forward_ref__===Qe}function G(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function nt(t){return{providers:t.providers||[],imports:t.imports||[]}}function ya(t){return wC(t,Nl)}function Ju(t){return ya(t)!==null}function wC(t,n){return Object.hasOwn(t,n)&&t[n]||null}function xC(t){let n=t?.[Nl]??null;return n||null}function Pu(t){return t&&Object.hasOwn(t,xl)?t[xl]:null}var Nl=Ce({\u0275prov:Ce}),xl=Ce({\u0275inj:Ce}),b=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,e){this._desc=n,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=G({token:this,providedIn:e.providedIn||"root",factory:e.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function em(t){return t&&!!t.\u0275providers}var _a=Ce({\u0275cmp:Ce}),wa=Ce({\u0275dir:Ce}),tm=Ce({\u0275pipe:Ce}),nm=Ce({\u0275mod:Ce}),pa=Ce({\u0275fac:Ce}),mr=Ce({__NG_ELEMENT_ID__:Ce}),Kg=Ce({__NG_ENV_ID__:Ce});function tb(t){return Ml(t,"@NgModule"),t[nm]||null}function Si(t){return Ml(t,"@Component"),t[_a]||null}function kl(t){return Ml(t,"@Directive"),t[wa]||null}function nb(t){return Ml(t,"@Pipe"),t[tm]||null}function Ml(t,n){if(t==null)throw new y(-919,!1)}function so(t){return typeof t=="string"?t:t==null?"":String(t)}var ib=Ce({ngErrorCode:Ce}),SC=Ce({ngErrorMessage:Ce}),CC=Ce({ngTokenPath:Ce});function im(t,n){return rb("",-200,n)}function Tl(t,n){throw new y(-201,!1)}function rb(t,n,e){let i=new y(n,t);return i[ib]=n,i[SC]=t,e&&(i[CC]=e),i}function EC(t){return t[ib]}var Vu;function ob(){return Vu}function yt(t){let n=Vu;return Vu=t,n}function rm(t,n,e){let i=ya(t);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(e&8)return null;if(n!==void 0)return n;Tl(t,"")}var Ci=globalThis;var DC={},lr=DC,IC="__NG_DI_FLAG__",ju=class{injector;constructor(n){this.injector=n}retrieve(n,e){let i=cr(e)||0;try{return this.injector.get(n,i&8?null:lr,i)}catch(r){if(Yr(r))return r;throw r}}};function NC(t,n=0){let e=$s();if(e===void 0)throw new y(-203,!1);if(e===null)return rm(t,void 0,n);{let i=kC(n),r=e.retrieve(t,i);if(Yr(r)){if(i.optional)return null;throw r}return r}}function T(t,n=0){return(ob()||NC)(ct(t),n)}function u(t,n){return T(t,cr(n))}function cr(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function kC(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function Bu(t){let n=[];for(let e=0;e<t.length;e++){let i=ct(t[e]);if(Array.isArray(i)){if(i.length===0)throw new y(900,!1);let r,o=0;for(let a=0;a<i.length;a++){let s=i[a],l=MC(s);typeof l=="number"?l===-1?r=s.token:o|=l:r=s}n.push(T(r,o))}else n.push(T(i))}return n}function MC(t){return t[IC]}function wi(t,n){let e=Object.hasOwn(t,pa);return e?t[pa]:null}function ab(t,n,e){if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(e&&(r=e(r),o=e(o)),o!==r)return!1}return!0}function sb(t){return t.flat(Number.POSITIVE_INFINITY)}function Al(t,n){t.forEach(e=>Array.isArray(e)?Al(e,n):n(e))}function om(t,n,e){n>=t.length?t.push(e):t.splice(n,0,e)}function xa(t,n){return n>=t.length-1?t.pop():t.splice(n,1)[0]}function lb(t,n){let e=[];for(let i=0;i<t;i++)e.push(n);return e}function cb(t,n,e,i){let r=t.length;if(r==n)t.push(e,i);else if(r===1)t.push(i,t[0]),t[0]=e;else{for(r--,t.push(t[r-1],t[r]);r>n;){let o=r-2;t[r]=t[o],r--}t[n]=e,t[n+1]=i}}function Rl(t,n,e){let i=lo(t,n);return i>=0?t[i|1]=e:(i=~i,cb(t,i,n,e)),i}function Ol(t,n){let e=lo(t,n);if(e>=0)return t[e|1]}function lo(t,n){return TC(t,n,1)}function TC(t,n,e){let i=0,r=t.length>>e;for(;r!==i;){let o=i+(r-i>>1),a=t[o<<e];if(n===a)return o<<e;a>n?r=o:i=o+1}return~(r<<e)}var Ei={},pt=[],Di=new b(""),am=new b("",-1),sm=new b(""),ao=class{get(n,e=lr){if(e===lr){let r=rb("",-201);throw r.name="\u0275NotFound",r}return e}};function Gt(t){return{\u0275providers:t}}function db(...t){return{\u0275providers:lm(!0,t),\u0275fromNgModule:!0}}function lm(t,...n){let e=[],i=new Set,r,o=a=>{e.push(a)};return Al(n,a=>{let s=a;Sl(s,o,[],i)&&(r||=[],r.push(s))}),r!==void 0&&ub(r,o),e}function ub(t,n){for(let e=0;e<t.length;e++){let{ngModule:i,providers:r}=t[e];cm(r,o=>{n(o,i)})}}function Sl(t,n,e,i){if(t=ct(t),!t)return!1;let r=null,o=Pu(t),a=!o&&Si(t);if(!o&&!a){let l=t.ngModule;if(o=Pu(l),o)r=l;else return!1}else{if(a&&!a.standalone)return!1;r=t}let s=i.has(r);if(a){if(s)return!1;if(i.add(r),a.dependencies){let l=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let c of l)Sl(c,n,e,i)}}else if(o){if(o.imports!=null&&!s){i.add(r);let c;Al(o.imports,d=>{Sl(d,n,e,i)&&(c||=[],c.push(d))}),c!==void 0&&ub(c,n)}if(!s){let c=wi(r)||(()=>new r);n({provide:r,useFactory:c,deps:pt},r),n({provide:sm,useValue:r,multi:!0},r),n({provide:Di,useValue:()=>T(r),multi:!0},r)}let l=o.providers;if(l!=null&&!s){let c=t;cm(l,d=>{n(d,c)})}}else return!1;return r!==t&&t.providers!==void 0}function cm(t,n){for(let e of t)em(e)&&(e=e.\u0275providers),Array.isArray(e)?cm(e,n):n(e)}var AC=Ce({provide:String,useValue:Ce});function mb(t){return t!==null&&typeof t=="object"&&AC in t}function RC(t){return!!(t&&t.useExisting)}function OC(t){return!!(t&&t.useFactory)}function dr(t){return typeof t=="function"}function fb(t){return!!t.useClass}var Sa=new b(""),wl={},Yg={},Lu;function co(){return Lu===void 0&&(Lu=new ao),Lu}var Ze=class{},ur=class extends Ze{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,e,i,r){super(),this.parent=e,this.source=i,this.scopes=r,Uu(n,a=>this.processProvider(a)),this.records.set(am,oo(void 0,this)),r.has("environment")&&this.records.set(Ze,oo(void 0,this));let o=this.records.get(Sa);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(sm,pt,{self:!0}))}retrieve(n,e){let i=cr(e)||0;try{return this.get(n,lr,i)}catch(r){if(Yr(r))return r;throw r}}destroy(){fa(this),this._destroyed=!0;let n=N(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of e)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),N(n)}}onDestroy(n){return fa(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){fa(this);let e=gn(this),i=yt(void 0),r;try{return n()}finally{gn(e),yt(i)}}get(n,e=lr,i){if(fa(this),Object.hasOwn(n,Kg))return n[Kg](this);let r=cr(i),o,a=gn(this),s=yt(void 0);try{if(!(r&4)){let c=this.records.get(n);if(c===void 0){let d=jC(n)&&ya(n);d&&this.injectableDefInScope(d)?c=oo(zu(n),wl):c=null,this.records.set(n,c)}if(c!=null)return this.hydrate(n,c,r)}let l=r&2?co():this.parent;return e=r&8&&e===lr?null:e,l.get(n,e)}catch(l){let c=EC(l);throw c===-200||c===-201?new y(c,null):l}finally{yt(s),gn(a)}}resolveInjectorInitializers(){let n=N(null),e=gn(this),i=yt(void 0),r;try{let o=this.get(Di,pt,{self:!0});for(let a of o)a()}finally{gn(e),yt(i),N(n)}}toString(){return"R3Injector[...]"}processProvider(n){n=ct(n);let e=dr(n)?n:ct(n&&n.provide),i=LC(n);if(!dr(n)&&n.multi===!0){let r=this.records.get(e);r||(r=oo(void 0,wl,!0),r.factory=()=>Bu(r.multi),this.records.set(e,r)),e=n,r.multi.push(n)}this.records.set(e,i)}hydrate(n,e,i){let r=N(null);try{if(e.value===Yg)throw im("");return e.value===wl&&(e.value=Yg,e.value=e.factory(void 0,i)),typeof e.value=="object"&&e.value&&VC(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{N(r)}}injectableDefInScope(n){if(!n.providedIn)return!1;let e=ct(n.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(n){let e=this._onDestroyHooks.indexOf(n);e!==-1&&this._onDestroyHooks.splice(e,1)}};function zu(t){let n=ya(t),e=n!==null?n.factory:wi(t);if(e!==null)return e;if(t instanceof b)throw new y(-204,!1);if(t instanceof Function)return FC(t);throw new y(-204,!1)}function FC(t){if(t.length>0)throw new y(-204,!1);let e=xC(t);return e!==null?()=>e.factory(t):()=>new t}function LC(t){if(mb(t))return oo(void 0,t.useValue);{let n=dm(t);return oo(n,wl)}}function dm(t,n,e){let i;if(dr(t)){let r=ct(t);return wi(r)||zu(r)}else if(mb(t))i=()=>ct(t.useValue);else if(OC(t))i=()=>t.useFactory(...Bu(t.deps||[]));else if(RC(t))i=(r,o)=>T(ct(t.useExisting),o!==void 0&&o&8?8:void 0);else{let r=ct(t&&(t.useClass||t.provide));if(PC(t))i=()=>new r(...Bu(t.deps));else return wi(r)||zu(r)}return i}function fa(t){if(t.destroyed)throw new y(-205,!1)}function oo(t,n,e=!1){return{factory:t,value:n,multi:e?[]:void 0}}function PC(t){return!!t.deps}function VC(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function jC(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function Uu(t,n){for(let e of t)Array.isArray(e)?Uu(e,n):e&&em(e)?Uu(e.\u0275providers,n):n(e)}function Xe(t,n){let e;t instanceof ur?(fa(t),e=t):e=new ju(t);let i,r=gn(e),o=yt(void 0);try{return n()}finally{gn(r),yt(o)}}function hb(){return ob()!==void 0||$s()!=null}var an=0,L=1,H=2,Ue=3,Wt=4,it=5,Ii=6,uo=7,He=8,yn=9,sn=10,Te=11,mo=12,um=13,fr=14,dt=15,Gn=16,hr=17,_n=18,Ca=19,mm=20,Un=21,Fl=22,Hn=23,Lt=24,pr=25,pb=26,fo=27,Be=28,gb=1,fm=6,Ni=7,Ea=8,gr=9,$e=10;function Wn(t){return Array.isArray(t)&&typeof t[gb]=="object"}function qt(t){return Array.isArray(t)&&t[gb]===!0}function hm(t){return(t.flags&4)!==0}function qn(t){return t.componentOffset>-1}function Da(t){return(t.flags&1)===1}function Zn(t){return!!t.template}function ho(t){return(t[H]&512)!==0}function br(t){return(t[H]&256)===256}var Se=(function(t){return t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t[t.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",t})(Se||{}),ha,xi="svg",Ll="math",Hu="",Qg="*",$u=()=>Object.create(null);function BC(){return ha||(ha=$u(),_i(Se.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),_i(Se.STYLE,void 0,[["*",["style"]]]),_i(Se.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),_i(Se.URL,Ll,[["*",["href","xlink:href"]]]),_i(Se.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),_i(Se.URL,xi,[["a",["href","xlink:href"]]]),_i(Se.ATTRIBUTE_NO_BINDING,xi,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),_i(Se.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),ha)}function _i(t,n,e){let i=n??Hu;for(let[r,o]of e){let a=r.toLowerCase();for(let s of o){let l=s.toLowerCase(),c=ha[l]??=$u(),d=c[i]??=$u();d[a]=t}}}function bb(t,n,e){let i=BC(),r=n.replace(/^:+/,"").toLowerCase(),o=i[r];if(!o)return Se.NONE;let a=t.toLowerCase(),s;if(e){let l=o[e];l&&(s=l[a]??l[Qg])}if(s===void 0){let l=o[Hu];l&&(s=l[a]??l[Qg])}if(s===void 0&&(!e||e===Hu)){let l=o[xi];l&&(s=l[a])}return s??Se.NONE}function ut(t){for(;Array.isArray(t);)t=t[an];return t}function pm(t,n){return ut(n[t])}function It(t,n){return ut(n[t.index])}function Pl(t,n){return t.data[n]}function gm(t,n){return t[n]}function bm(t,n,e,i){e>=t.data.length&&(t.data[e]=null,t.blueprint[e]=null),n[e]=i}function Zt(t,n){let e=n[t];return Wn(e)?e:e[an]}function vb(t){return(t[H]&4)===4}function Vl(t){return(t[H]&128)===128}function yb(t){return qt(t[Ue])}function Kt(t,n){return n==null?null:t[n]}function vm(t){t[hr]=0}function ym(t){t[H]&1024||(t[H]|=1024,Vl(t)&&vr(t))}function _b(t,n){for(;t>0;)n=n[fr],t--;return n}function Ia(t){return!!(t[H]&5120||t[Lt]?.dirty)}function jl(t){t[sn].changeDetectionScheduler?.notify(8),t[H]&64&&(t[H]|=1024),Ia(t)&&vr(t)}function vr(t){t[sn].changeDetectionScheduler?.notify(0);let n=$n(t);for(;n!==null&&!(n[H]&4096||(n[H]|=4096,!Vl(n)));)n=$n(n)}function Bl(t,n){if(br(t))throw new y(911,!1);t[Un]===null&&(t[Un]=[]),t[Un].push(n)}function wb(t,n){if(t[Un]===null)return;let e=t[Un].indexOf(n);e!==-1&&t[Un].splice(e,1)}function $n(t){let n=t[Ue];return qt(n)?n[Ue]:n}function _m(t){return t[uo]??=[]}function wm(t){return t.cleanup??=[]}function xb(t,n,e,i){let r=_m(n);r.push(e),t.firstCreatePass&&wm(t).push(i,r.length-1)}var re={lFrame:Fb(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Gu=!1;function Sb(){return re.lFrame.elementDepthCount}function Cb(){re.lFrame.elementDepthCount++}function xm(){re.lFrame.elementDepthCount--}function Sm(){return re.bindingsEnabled}function Cm(){return re.skipHydrationRootTNode!==null}function Em(t){return re.skipHydrationRootTNode===t}function Dm(){re.skipHydrationRootTNode=null}function z(){return re.lFrame.lView}function Oe(){return re.lFrame.tView}function Nt(t){return re.lFrame.contextLView=t,t[He]}function kt(t){return re.lFrame.contextLView=null,t}function Je(){let t=Im();for(;t!==null&&t.type===64;)t=t.parent;return t}function Im(){return re.lFrame.currentTNode}function Eb(){let t=re.lFrame,n=t.currentTNode;return t.isParent?n:n.parent}function po(t,n){let e=re.lFrame;e.currentTNode=t,e.isParent=n}function Nm(){return re.lFrame.isParent}function km(){re.lFrame.isParent=!1}function Db(){return re.lFrame.contextLView}function Mm(){return Gu}function ga(t){let n=Gu;return Gu=t,n}function Ib(){let t=re.lFrame,n=t.bindingRootIndex;return n===-1&&(n=t.bindingRootIndex=t.tView.bindingStartIndex),n}function Nb(){return re.lFrame.bindingIndex}function kb(t){return re.lFrame.bindingIndex=t}function ki(){return re.lFrame.bindingIndex++}function zl(t){let n=re.lFrame,e=n.bindingIndex;return n.bindingIndex=n.bindingIndex+t,e}function Mb(){return re.lFrame.inI18n}function Tb(t,n){let e=re.lFrame;e.bindingIndex=e.bindingRootIndex=t,Ul(n)}function Ab(){return re.lFrame.currentDirectiveIndex}function Ul(t){re.lFrame.currentDirectiveIndex=t}function Rb(t){let n=re.lFrame.currentDirectiveIndex;return n===-1?null:t[n]}function Hl(){return re.lFrame.currentQueryIndex}function Na(t){re.lFrame.currentQueryIndex=t}function zC(t){let n=t[L];return n.type===2?n.declTNode:n.type===1?t[it]:null}function Tm(t,n,e){if(e&4){let r=n,o=t;for(;r=r.parent,r===null&&!(e&1);)if(r=zC(o),r===null||(o=o[fr],r.type&10))break;if(r===null)return!1;n=r,t=o}let i=re.lFrame=Ob();return i.currentTNode=n,i.lView=t,!0}function $l(t){let n=Ob(),e=t[L];re.lFrame=n,n.currentTNode=e.firstChild,n.lView=t,n.tView=e,n.contextLView=t,n.bindingIndex=e.bindingStartIndex,n.inI18n=!1}function Ob(){let t=re.lFrame,n=t===null?null:t.child;return n===null?Fb(t):n}function Fb(t){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=n),n}function Lb(){let t=re.lFrame;return re.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var Am=Lb;function Gl(){let t=Lb();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function Pb(t){return(re.lFrame.contextLView=_b(t,re.lFrame.contextLView))[He]}function ln(){return re.lFrame.selectedIndex}function Mi(t){re.lFrame.selectedIndex=t}function yr(){let t=re.lFrame;return Pl(t.tView,t.selectedIndex)}function ka(){re.lFrame.currentNamespace=xi}function Rm(){return re.lFrame.currentNamespace}var Vb=!0;function Wl(){return Vb}function ql(t){Vb=t}function Wu(t,n=null,e=null,i){let r=Om(t,n,e,i);return r.resolveInjectorInitializers(),r}function Om(t,n=null,e=null,i,r=new Set){let o=[e||pt,db(t)],a;return new ur(o,n||co(),a||null,r)}var se=class t{static THROW_IF_NOT_FOUND=lr;static NULL=new ao;static create(n,e){if(Array.isArray(n))return Wu({name:""},e,n,"");{let i=n.name??"";return Wu({name:i},n.parent,n.providers,i)}}static \u0275prov=G({token:t,providedIn:"any",factory:()=>T(am)});static __NG_ELEMENT_ID__=-1},ne=new b(""),Re=class{static __NG_ELEMENT_ID__=UC;static __NG_ENV_ID__=n=>n},Cl=class extends Re{_lView;constructor(n){super(),this._lView=n}get destroyed(){return br(this._lView)}onDestroy(n){let e=this._lView;return Bl(e,n),()=>wb(e,n)}};function UC(){return new Cl(z())}var Fm=!1,jb=new b(""),wn=(()=>{class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new Pe(!1);debugTaskTracker=u(jb,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new M(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})}return t})(),qu=class extends E{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,hb()&&(this.destroyRef=u(Re,{optional:!0})??void 0,this.pendingTasks=u(wn,{optional:!0})??void 0)}emit(n){let e=N(null);try{super.next(n)}finally{N(e)}}subscribe(n,e,i){let r=n,o=e||(()=>null),a=i;if(n&&typeof n=="object"){let l=n;r=l.next?.bind(l),o=l.error?.bind(l),a=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),r&&(r=this.wrapInTimeout(r)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:r,error:o,complete:a});return n instanceof we&&n.add(s),s}wrapInTimeout(n){return e=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{n(e)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},J=qu;function El(...t){}function Lm(t){let n,e;function i(){t=El;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),n!==void 0&&clearTimeout(n)}catch(r){}}return n=setTimeout(()=>{t(),i()}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{t(),i()})),()=>i()}function Bb(t){return queueMicrotask(()=>t()),()=>{t=El}}var zb="isAngularZone",D=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new J(!1);onMicrotaskEmpty=new J(!1);onStable=new J(!1);onError=new J(!1);constructor(n){let{enableLongStackTrace:e=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:o=Fm}=n;if(typeof Zone>"u")throw new y(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!r&&i,a.shouldCoalesceRunChangeDetection=r,a.callbackScheduled=!1,a.scheduleInRootZone=o,GC(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(zb)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new y(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new y(909,!1)}run(n,e,i){return this._inner.run(n,e,i)}runTask(n,e,i,r){let o=this._inner,a=o.scheduleEventTask("NgZoneEvent: "+r,n,HC,El,El);try{return o.runTask(a,e,i)}finally{o.cancelTask(a)}}runGuarded(n,e,i){return this._inner.runGuarded(n,e,i)}runOutsideAngular(n){return this._outer.run(n)}},HC={};function Pm(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function $C(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function n(){Lm(()=>{t.callbackScheduled=!1,Zu(t),t.isCheckStableRunning=!0,Pm(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{n()}):t._outer.run(()=>{n()}),Zu(t)}function GC(t){let n=()=>{$C(t)};t._inner=t._inner.fork({name:"angular",properties:{[zb]:!0},onInvokeTask:(e,i,r,o,a,s)=>{if(WC(s))return e.invokeTask(r,o,a,s);try{return Xg(t),e.invokeTask(r,o,a,s)}finally{(t.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&n(),Jg(t)}},onInvoke:(e,i,r,o,a,s,l)=>{try{return Xg(t),e.invoke(r,o,a,s,l)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!qC(s)&&n(),Jg(t)}},onHasTask:(e,i,r,o)=>{e.hasTask(r,o),i===r&&(o.change=="microTask"?(t._hasPendingMicrotasks=o.microTask,Zu(t),Pm(t)):o.change=="macroTask"&&(t.hasPendingMacrotasks=o.macroTask))},onHandleError:(e,i,r,o)=>(e.handleError(r,o),t.runOutsideAngular(()=>t.onError.emit(o)),!1)})}function Zu(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function Xg(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function Jg(t){t._nesting--,Pm(t)}var ba=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new J;onMicrotaskEmpty=new J;onStable=new J;onError=new J;run(n,e,i){return n.apply(e,i)}runGuarded(n,e,i){return n.apply(e,i)}runOutsideAngular(n){return n()}runTask(n,e,i,r){return n.apply(e,i)}};function WC(t){return Ub(t,"__ignore_ng_zone__")}function qC(t){return Ub(t,"__scheduler_tick__")}function Ub(t,n){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[n]===!0}var _t=class{_console=console;handleError(n){this._console.error("ERROR",n)}};function Hb(t){return $b(t)?t:new Ku(t)}function $b(t){return t instanceof Error||typeof t=="object"&&t!==null&&typeof t.name=="string"&&typeof t.message=="string"}var Ku=class extends Error{constructor(n){super(String(n),{cause:n}),this.name="ErrorBoundaryWrappedError"}},Mt=new b("",{factory:()=>{let t=u(D),n=u(Ze),e=!1,i;return r=>{t.runOutsideAngular(()=>{n.destroyed&&!i?e?console.error("ERROR",r):setTimeout(()=>{throw r}):(i??=n.get(_t),i.handleError(r))})}}}),Gb={provide:Di,useValue:()=>{let t=u(_t,{optional:!0})},multi:!0};function W(t,n){let[e,i,r]=vu(t,n?.equal),o=e,a=o[We];return o.set=i,o.update=r,o.asReadonly=Zl.bind(o),o}function Zl(){let t=this[We];if(t.readonlyFn===void 0){let n=()=>this();n[We]=t,t.readonlyFn=n}return t.readonlyFn}var _r=new b("",{factory:()=>ZC}),ZC="ng";var Kl=new b(""),wr=new b("",{providedIn:"platform",factory:()=>"unknown"}),Vm=new b(""),Ti=new b("",{factory:()=>u(ne).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var go=(()=>{class t{view;node;constructor(e,i){this.view=e,this.node=i}static __NG_ELEMENT_ID__=KC}return t})();function KC(){return new go(z(),Je())}var on=class{},bo=new b("",{factory:()=>!0});var Yl=new b(""),Ql=(()=>{class t{static \u0275prov=G({token:t,providedIn:"root",factory:()=>new Yu})}return t})(),Yu=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let e=n.zone,i=this.queues.get(e);i.has(n)&&(i.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let e=n.zone;this.queues.has(e)||this.queues.set(e,new Set);let i=this.queues.get(e);i.has(n)||i.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[e,i]of this.queues)e===null?n||=this.flushQueue(i):n||=e.run(()=>this.flushQueue(i));n||(this.dirtyEffectCount=0)}}flushQueue(n){let e=!1;for(let i of n)i.dirty&&(this.dirtyEffectCount--,e=!0,i.run());return e}},Dl=class{constructor(n){this[We]=n}destroy(){this[We].destroy()}};function Yt(t,n){let e=n?.injector??u(se),i=n?.manualCleanup!==!0?e.get(Re):null,r,o=e.get(go,null,{optional:!0}),a=e.get(on);return o!==null?(r=qb(o.view,a,t),i instanceof Cl&&i._lView===o.view&&(i=null)):r=XC(t,e.get(Ql),a),r.injector=e,i!==null&&(r.onDestroyFns=[i.onDestroy(()=>r.destroy())]),new Dl(r)}var Wb=U(g({},yu),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=ga(!1);try{_u(this)}finally{ga(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=N(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],N(t)}}}),YC=U(g({},Wb),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(gi(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}}),QC=U(g({},Wb),{consumerMarkedDirty(){this.view[H]|=4096,vr(this.view),this.notifier.notify(13)},destroy(){if(gi(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[Hn]?.delete(this)}});function qb(t,n,e){let i=Object.create(QC);return i.view=t,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=n,i.userFn=e,i.fn=Zb(i,e),t[Hn]??=new Set,t[Hn].add(i),i.consumerMarkedDirty(i),i}function XC(t,n,e){let i=Object.create(YC);return i.userFn=t,i.fn=Zb(i,t),i.scheduler=n,i.notifier=e,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.add(i),i.notifier.notify(12),i}function Zb(t,n){return()=>{n(e=>(t.cleanupFns??=[]).push(e))}}function cn(t){return typeof t=="function"&&t[We]!==void 0}function Xl(t){return cn(t)&&typeof t.set=="function"}var vo=(()=>{class t{internalPendingTasks=u(wn);scheduler=u(on);errorHandler=u(Mt);destroyRef=u(Re);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let i=this.add();try{e().catch(r=>{this.destroyRef.destroyed||this.errorHandler(r)}).finally(i)}catch(r){this.destroyRef.destroyed||this.errorHandler(r),i()}}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})}return t})();var Cc=Symbol("InputSignalNode#UNSET"),Fv=U(g({},Kr),{transformFn:void 0,applyValueToInputSignal(t,n){bi(t,n)}});function ja(t){return{toString:t}.toString()}var fe=(function(t){return t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",t})(fe||{}),sc=class{previousValue;currentValue;firstChange;constructor(n,e,i){this.previousValue=n,this.currentValue=e,this.firstChange=i}isFirstChange(){return this.firstChange}};function Lv(t,n,e,i){n!==null?n.applyValueToInputSignal(n,i):t[e]=i}var Pv=null,Ke=(()=>{Pv=Kb;let t=()=>Kb;return t.ngInherit=!0,t})();function sE(){return Pv}function Kb(t){return t.type.prototype.ngOnChanges&&(t.setInput=cE),lE}function lE(){let t=Vv(this),n=t?.current;if(n){let e=t.previous;if(e===Ei)t.previous=n;else for(let i in n)e[i]=n[i];t.current=null,this.ngOnChanges(n)}}function cE(t,n,e,i,r){let o=this.declaredInputs[i],a=Vv(t)||dE(t,{previous:Ei,current:null}),s=a.current||(a.current={}),l=a.previous,c=l[o];s[o]=new sc(c&&c.currentValue,e,l===Ei),Lv(t,n,r,e)}var Qm="__ngSimpleChanges__";function Vv(t){return Object.hasOwn(t,Qm)&&t[Qm]||null}function dE(t,n){return t[Qm]=n}var Yb=[];var Ee=function(t,n=null,e){for(let i=0;i<Yb.length;i++){let r=Yb[i];r(t,n,e)}};function uE(t,n,e){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:o}=n.type.prototype;if(i){let a=sE()(n);(e.preOrderHooks??=[]).push(t,a),(e.preOrderCheckHooks??=[]).push(t,a)}r&&(e.preOrderHooks??=[]).push(0-t,r),o&&((e.preOrderHooks??=[]).push(t,o),(e.preOrderCheckHooks??=[]).push(t,o))}function jv(t,n){for(let e=n.directiveStart,i=n.directiveEnd;e<i;e++){let o=t.data[e].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=o;a&&(t.contentHooks??=[]).push(-e,a),s&&((t.contentHooks??=[]).push(e,s),(t.contentCheckHooks??=[]).push(e,s)),l&&(t.viewHooks??=[]).push(-e,l),c&&((t.viewHooks??=[]).push(e,c),(t.viewCheckHooks??=[]).push(e,c)),d!=null&&(t.destroyHooks??=[]).push(e,d)}}function ic(t,n,e){Bv(t,n,3,e)}function rc(t,n,e,i){(t[H]&3)===e&&Bv(t,n,e,i)}function jm(t,n){let e=t[H];(e&3)===n&&(e&=8191,e+=1,t[H]=e)}function Bv(t,n,e,i){let r=i!==void 0?t[hr]&65535:0,o=i??-1,a=n.length-1,s=0;for(let l=r;l<a;l++)if(typeof n[l+1]=="number"){if(s=n[l],i!=null&&s>=i)break}else n[l]<0&&(t[hr]+=65536),(s<o||o==-1)&&(mE(t,e,n,l),t[hr]=(t[hr]&4294901760)+l+2),l++}function Qb(t,n){Ee(fe.LifecycleHookStart,t,n);let e=N(null);try{n.call(t)}finally{N(e),Ee(fe.LifecycleHookEnd,t,n)}}function mE(t,n,e,i){let r=e[i]<0,o=e[i+1],a=r?-e[i]:e[i],s=t[a];r?t[H]>>13<t[hr]>>16&&(t[H]&3)===n&&(t[H]+=8192,Qb(s,o)):Qb(s,o)}var _o=-1,Sr=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,e,i,r){this.factory=n,this.name=r,this.canSeeViewProviders=e,this.injectImpl=i}};function fE(t){return(t.flags&8)!==0}function hE(t){return(t.flags&16)!==0}function pE(t,n,e){let i=0;for(;i<e.length;){let r=e[i];if(typeof r=="number"){if(r!==0)break;i++;let o=e[i++],a=e[i++],s=e[i++];t.setAttribute(n,a,s,o)}else{let o=r,a=e[++i];gE(o)?t.setProperty(n,o,a):t.setAttribute(n,o,a),i++}}return i}function zv(t){return t===3||t===4||t===6}function gE(t){return t.charCodeAt(0)===64}function xo(t,n){if(!(n===null||n.length===0))if(t===null||t.length===0)t=n.slice();else{let e=-1;for(let i=0;i<n.length;i++){let r=n[i];typeof r=="number"?e=r:e===0||(e===-1||e===2?Xb(t,e,r,null,n[++i]):Xb(t,e,r,null,null))}}return t}function Xb(t,n,e,i,r){let o=0,a=t.length;if(n===-1)a=-1;else for(;o<t.length;){let s=t[o++];if(typeof s=="number"){if(s===n){a=-1;break}else if(s>n){a=o-1;break}}}for(;o<t.length;){let s=t[o];if(typeof s=="number")break;if(s===e){r!==null&&(t[o+1]=r);return}o++,r!==null&&o++}a!==-1&&(t.splice(a,0,n),o=a+1),t.splice(o++,0,e),r!==null&&t.splice(o++,0,r)}function Uv(t){return t!==_o}function lc(t){return t&1048575}function bE(t){return t>>20}function cc(t,n){let e=bE(t),i=n;for(;e>0;)i=i[fr],e--;return i}var Xm=!0;function dc(t){let n=Xm;return Xm=t,n}var vE=256,Hv=vE-1,$v=5,yE=0,xn={};function _E(t,n,e){let i;typeof e=="string"?i=e.charCodeAt(0)||0:Object.hasOwn(e,mr)&&(i=e[mr]),i==null&&(i=e[mr]=yE++);let r=i&Hv,o=1<<r;n.data[t+(r>>$v)]|=o}function uc(t,n){let e=Gv(t,n);if(e!==-1)return e;let i=n[L];i.firstCreatePass&&(t.injectorIndex=n.length,Bm(i.data,t),Bm(n,null),Bm(i.blueprint,null));let r=Of(t,n),o=t.injectorIndex;if(Uv(r)){let a=lc(r),s=cc(r,n),l=s[L].data;for(let c=0;c<8;c++)n[o+c]=s[a+c]|l[a+c]}return n[o+8]=r,o}function Bm(t,n){t.push(0,0,0,0,0,0,0,0,n)}function Gv(t,n){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||n[t.injectorIndex+8]===null?-1:t.injectorIndex}function Of(t,n){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let e=0,i=null,r=n;for(;r!==null;){if(i=Yv(r),i===null)return _o;if(e++,r=r[fr],i.injectorIndex!==-1)return i.injectorIndex|e<<20}return _o}function Jm(t,n,e){_E(t,n,e)}function wE(t,n){if(n==="class")return t.classes;if(n==="style")return t.styles;let e=t.attrs;if(e){let i=e.length,r=0;for(;r<i;){let o=e[r];if(zv(o))break;if(o===0)r=r+2;else if(typeof o=="number")for(r++;r<i&&typeof e[r]=="string";)r++;else{if(o===n)return e[r+1];r=r+2}}}return null}function Wv(t,n,e){if(e&8||t!==void 0)return t;Tl(n,"NodeInjector")}function qv(t,n,e,i){if(e&8&&i===void 0&&(i=null),(e&3)===0){let r=t[yn],o=yt(void 0);try{return r?r.get(n,i,e&8):rm(n,i,e&8)}finally{yt(o)}}return Wv(i,n,e)}function Zv(t,n,e,i=0,r){if(t!==null){if(n[H]&2048&&!(i&2)){let a=EE(t,n,e,i,xn);if(a!==xn)return a}let o=Kv(t,n,e,i,xn);if(o!==xn)return o}return qv(n,e,i,r)}function Kv(t,n,e,i,r){let o=SE(e);if(typeof o=="function"){if(!Tm(n,t,i))return i&1?Wv(r,e,i):qv(n,e,i,r);try{let a;if(a=o(i),a==null&&!(i&8))Tl(e);else return a}finally{Am()}}else if(typeof o=="number"){let a=null,s=Gv(t,n),l=_o,c=i&1?n[dt][it]:null;for((s===-1||i&4)&&(l=s===-1?Of(t,n):n[s+8],l===_o||!ev(i,!1)?s=-1:(a=n[L],s=lc(l),n=cc(l,n)));s!==-1;){let d=n[L];if(Jb(o,s,d.data)){let m=xE(s,n,e,a,i,c);if(m!==xn)return m}l=n[s+8],l!==_o&&ev(i,n[L].data[s+8]===c)&&Jb(o,s,n)?(a=d,s=lc(l),n=cc(l,n)):s=-1}}return r}function xE(t,n,e,i,r,o){let a=n[L],s=a.data[t+8],l=i==null?qn(s)&&Xm:i!=a&&(s.type&3)!==0,c=r&1&&o===s,d=oc(s,a,e,l,c);return d!==null?Aa(n,a,d,s,r):xn}function oc(t,n,e,i,r){let o=t.providerIndexes,a=n.data,s=o&1048575,l=t.directiveStart,c=t.directiveEnd,d=o>>20,m=i?s:s+d,h=r?s+d:c;for(let f=m;f<h;f++){let p=a[f];if(f<l&&e===p||f>=l&&p.type===e)return f}if(r){let f=a[l];if(f&&Zn(f)&&f.type===e)return l}return null}function Aa(t,n,e,i,r){let o=t[e],a=n.data;if(o instanceof Sr){let s=o;if(s.resolving)throw im("");let l=dc(s.canSeeViewProviders);s.resolving=!0;let c=a[e].type||a[e],d,m=s.injectImpl?yt(s.injectImpl):null,h=Tm(t,i,0),f=N(null);try{o=t[e]=s.factory(void 0,r,a,t,i),n.firstCreatePass&&e>=i.directiveStart&&uE(e,a[e],n)}finally{N(f),m!==null&&yt(m),dc(l),s.resolving=!1,Am()}}return o}function SE(t){if(typeof t=="string")return t.charCodeAt(0)||0;let n=Object.hasOwn(t,mr)?t[mr]:void 0;return typeof n=="number"?n>=0?n&Hv:CE:n}function Jb(t,n,e){let i=1<<t;return!!(e[n+(t>>$v)]&i)}function ev(t,n){return!(t&2)&&!(t&1&&n)}var Kn=class{_tNode;_lView;constructor(n,e){this._tNode=n,this._lView=e}get(n,e,i){return Zv(this._tNode,this._lView,n,cr(i),e)}};function CE(){return new Kn(Je(),z())}function Ye(t){return ja(()=>{let n=t.prototype.constructor,e=n[pa]||ef(n),i=Object.prototype,r=Object.getPrototypeOf(t.prototype).constructor;for(;r&&r!==i;){let o=r[pa]||ef(r);if(o&&o!==e)return o;r=Object.getPrototypeOf(r)}return o=>new o})}function ef(t){return Xu(t)?()=>{let n=ef(ct(t));return n&&n()}:wi(t)}function EE(t,n,e,i,r){let o=t,a=n,s=i&1?n[dt][it]:null;for(;o!==null&&a!==null&&a[H]&2048&&!ho(a);){let l=Kv(o,a,e,i|2,xn);if(l!==xn)return l;if(i&=-5,i&1&&o===s)return r;let c=o.parent;if(!c){let d=a[mm];if(d){let m=d.get(e,xn,i);if(m!==xn)return m}c=Yv(a),a=a[fr]}o=c}return r}function Yv(t){let n=t[L],e=n.type;return e===2?n.declTNode:e===1?t[it]:null}function Ba(t){return wE(Je(),t)}function k(t){return{token:t.token,providedIn:t.autoProvided===!1?null:"root",factory:t.factory,value:void 0}}function DE(){return ko(Je(),z())}function ko(t,n){return new $(It(t,n))}var $=(()=>{class t{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=DE}return t})();function Qv(t){return t instanceof $?t.nativeElement:t}function IE(){return this._results[Symbol.iterator]()}var So=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new E}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,e){return this._results.reduce(n,e)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,e){this.dirty=!1;let i=sb(n);(this._changesDetected=!ab(this._results,i,e))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=IE};function Xv(t){let n=t.nextSibling;if(n&&t!==n.previousSibling)throw Jv(n);return n}function NE(t){let n=t.firstChild;if(n&&(n.parentNode!==t||n.previousSibling!==null))throw Jv(n);return n}function tv(t){let n=t.nodeName;return typeof n=="string"?n:"FORM"}function Jv(t){return new Error(`Action failed because the element is clobbered: ${t.outerHTML}`)}function ey(t){return(t.flags&128)===128}var Ff=(function(t){return t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default",t})(Ff||{}),ty=new Map,kE=0;function ME(){return kE++}function TE(t){ty.set(t[Ca],t)}function tf(t){ty.delete(t[Ca])}var nv="__ngContext__";function Co(t,n){Wn(n)?(t[nv]=n[Ca],TE(n)):t[nv]=n}function ny(t){return ry(t[mo])}function iy(t){return ry(t[Wt])}function ry(t){for(;t!==null&&!qt(t);)t=t[Wt];return t}var nf;function Lf(t){nf=t}function oy(){if(nf!==void 0)return nf;if(typeof document<"u")return document;throw new y(210,!1)}var ay="r";var sy="di";var ly=!1,cy=new b("",{factory:()=>ly});var iv=new WeakMap;function AE(t,n){if(t==null||typeof t!="object")return;let e=iv.get(t);e||(e=new WeakSet,iv.set(t,e)),e.add(n)}var RE=(t,n,e,i)=>{};function OE(t,n,e,i){RE(t,n,e,i)}function Ec(t){return(t.flags&32)===32}var FE=()=>null;function rf(t,n,e=!1){return FE(t,n,e)}function dy(t,n){let e=t.contentQueries;if(e!==null){let i=N(null);try{for(let r=0;r<e.length;r+=2){let o=e[r],a=e[r+1];if(a!==-1){let s=t.data[a];Na(o),s.contentQueries(2,n[a],a)}}}finally{N(i)}}}function of(t,n,e){Na(0);let i=N(null);try{n(t,e)}finally{N(i)}}function uy(t,n,e){if(hm(n)){let i=N(null);try{let r=n.directiveStart,o=n.directiveEnd;for(let a=r;a<o;a++){let s=t.data[a];if(s.contentQueries){let l=e[a];s.contentQueries(1,l,a)}}}finally{N(i)}}}var mn=(function(t){return t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",t})(mn||{}),Yn=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},af=class extends Yn{getTypeName(){return"HTML"}},sf=class extends Yn{getTypeName(){return"Style"}},lf=class extends Yn{getTypeName(){return"Script"}},cf=class extends Yn{getTypeName(){return"URL"}},df=class extends Yn{getTypeName(){return"ResourceURL"}};function Pt(t){return t instanceof Yn?t.changingThisBreaksApplicationSecurity:t}function Qn(t,n){let e=my(t);if(e!=null&&e!==n){if(e==="ResourceURL"&&n==="URL")return!0;throw new Error(`Required a safe ${n}, got a ${e} (see ${Qu})`)}return e===n}function my(t){return t instanceof Yn&&t.getTypeName()||null}function Pf(t){return new af(t)}function Vf(t){return new sf(t)}function jf(t){return new lf(t)}function Bf(t){return new cf(t)}function zf(t){return new df(t)}var fy={"http://www.w3.org/2000/svg":xi,"http://www.w3.org/1998/Math/MathML":Ll},Jl;function LE(){if(Jl===void 0&&(Jl=null,Ci.trustedTypes))try{Jl=Ci.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch(t){}return Jl}function Dc(t){return LE()?.createHTML(t)||t}var ec;function PE(){if(ec===void 0&&(ec=null,Ci.trustedTypes))try{ec=Ci.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch(t){}return ec}function zm(t){return PE()?.createScriptURL(t)||t}function VE(t){let n=new mf(t);return jE()?new uf(n):n}var uf=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n}getInertBodyElement(n){n="<body><remove></remove>"+n;try{let e=new window.DOMParser().parseFromString(Dc(n),"text/html").body;return e===null?this.inertDocumentHelper.getInertBodyElement(n):(e.firstChild?.remove(),e)}catch(e){return null}}},mf=class{inertDocument;constructor(n){this.inertDocument=n.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(n){let e=this.inertDocument.createElement("template");return e.innerHTML=Dc(n),e}};function jE(){try{return!!new window.DOMParser().parseFromString(Dc(""),"text/html")}catch(t){return!1}}var BE=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function za(t){return t=String(t),t.match(BE)?t:"unsafe:"+t}function Xn(t){let n=Object.create(null);for(let e of t.split(","))n[e]=!0;return n}function Ua(...t){let n=Object.create(null);for(let e of t)for(let i in e)Object.hasOwn(e,i)&&(n[i]=!0);return n}var hy=Xn("area,br,col,hr,img,wbr"),py=Xn("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),gy=Xn("rp,rt"),zE=Ua(gy,py),UE=Ua(py,Xn("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),HE=Ua(gy,Xn("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),rv=Ua(hy,UE,HE,zE),by=Xn("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),$E=Xn("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),GE=Xn("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),WE=Ua(by,$E,GE),qE=Xn("script,style,template"),ZE=/^_(?:blank|self|parent|top)$/i,ov=/(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i,KE=/(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i,YE=/[\t\n\f\r ]+/,ff=class{sanitizedSomething=!1;buf=[];sanitizeChildren(n){let e=n.firstChild,i=!0,r=[];for(;e;){if(e.nodeType===Node.ELEMENT_NODE?i=this.startElement(e):e.nodeType===Node.TEXT_NODE?this.chars(e.nodeValue):this.sanitizedSomething=!0,i&&e.firstChild){r.push(e),e=NE(e);continue}for(;e;){e.nodeType===Node.ELEMENT_NODE&&this.endElement(e);let o=Xv(e);if(o){e=o;break}e=r.pop()}}return this.buf.join("")}startElement(n){let e=tv(n).toLowerCase();if(!Object.hasOwn(rv,e))return this.sanitizedSomething=!0,!Object.hasOwn(qE,e);this.buf.push("<"),this.buf.push(e);let i=!1;if(e==="a"||e==="area"){let o=n.getAttribute("target");o&&!ZE.test(o)&&(i=!0)}let r=n.attributes;for(let o=0;o<r.length;o++){let a=r.item(o),s=a.name,l=s.toLowerCase();if(!Object.hasOwn(WE,l)){this.sanitizedSomething=!0;continue}let c=a.value;if(by[l]&&(c=za(c)),l==="rel"){let d=this.sanitizeRel(c,i);if(i=!1,d===null)continue;c=d}this.buf.push(" ",s,'="',av(c),'"')}return i&&this.buf.push(' rel="noopener"'),this.buf.push(">"),!0}sanitizeRel(n,e){let i=ov.test(n),r=e&&!KE.test(n);if(!i&&!r)return n;i&&(this.sanitizedSomething=!0);let o=n.split(YE).filter(a=>a&&!ov.test(a));return r&&o.push("noopener"),o.length===0?null:o.join(" ")}endElement(n){let e=tv(n).toLowerCase();Object.hasOwn(rv,e)&&!Object.hasOwn(hy,e)&&(this.buf.push("</"),this.buf.push(e),this.buf.push(">"))}chars(n){this.buf.push(av(n))}},QE=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,XE=/([^\#-~ |!])/g;function av(t){return t.replace(/&/g,"&amp;").replace(QE,function(n){let e=n.charCodeAt(0),i=n.charCodeAt(1);return"&#"+((e-55296)*1024+(i-56320)+65536)+";"}).replace(XE,function(n){return"&#"+n.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var tc;function Uf(t,n){let e=null;try{tc=tc||VE(t);let i=n?String(n):"";e=tc.getInertBodyElement(i);let r=5,o=i;do{if(r===0)throw new Error("Failed to sanitize html because the input is unstable");r--,i=o,o=e.innerHTML,sv(e),e=null,e=tc.getInertBodyElement(i)}while(i!==o);let s=new ff().sanitizeChildren(vy(e)||e);return Dc(s)}finally{e&&sv(e)}}function sv(t){let n=vy(t)||t;for(;n.firstChild;)n.firstChild.remove()}function vy(t){return"content"in t&&JE(t)?t.content:null}function JE(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}function eD(t,n){return t.createText(n)}function tD(t,n,e){t.setValue(n,e)}function yy(t,n,e){return t.createElement(n,e)}function xr(t,n,e,i,r){t.insertBefore(n,e,i,r)}function _y(t,n,e){t.appendChild(n,e)}function lv(t,n,e,i,r){i!==null?xr(t,n,e,i,r):_y(t,n,e)}function wy(t,n,e,i){t.removeChild(null,n,e,i)}function nD(t,n,e,i,r,o,a){if(o==null)a?.(o,i||"",r),t.removeAttribute(n,r,e);else{let s=a==null?so(o):a(o,i||"",r);t.setAttribute(n,r,s,e)}}function iD(t,n,e){t.setAttribute(n,"style",e)}function rD(t,n,e){e===""?t.removeAttribute(n,"class"):t.setAttribute(n,"class",e)}function xy(t,n,e){let{mergedAttrs:i,classes:r,styles:o}=e;i!==null&&pE(t,n,i),r!==null&&rD(t,n,r),o!==null&&iD(t,n,o)}function oD(t,n=!0){if(t[0]!=":")return[null,t];let e=t.indexOf(":",1);if(e===-1||e===1){if(n)throw new Error(`Unsupported format "${t}" expecting ":namespace:name"`);return[null,t]}return[t.slice(1,e),t.slice(e+1)]}function Sy(t){let n=Ey();return n?n.sanitize(Se.URL,t)||"":Qn(t,"URL")?Pt(t):za(so(t))}function Cy(t){let n=Ey();if(n)return zm(n.sanitize(Se.RESOURCE_URL,t)||"");if(t==null)return zm("");if(Qn(t,"ResourceURL"))return zm(Pt(t));throw new y(-904,!1)}function aD(t,n){switch(sD(t,n)){case Se.RESOURCE_URL:return Cy;case Se.URL:return Sy;default:return null}}function Hf(t,n,e){return aD(n,e)?.(t)??t}function Ey(){let t=z();return t&&t[sn].sanitizer}function sD(t,n){let[e,i]=lD(t);return bb(i,n,e)}function lD(t){t=t.toLowerCase();let n=oD(t,!1);if(n[0])return n;let i=ln()===-1?null:yr(),r=i?.namespace;if(t==="#host"&&i?.type===2){let o=It(i,z());if(o.tagName&&(t=o.tagName.toLowerCase()),r==null){let a=o.namespaceURI;r=a&&fy[a]}}return[r,t]}function cD(t){return t instanceof Function?t():t}function dD(t,n,e){let i=t.length;for(;;){let r=t.indexOf(n,e);if(r===-1)return r;if(r===0||t.charCodeAt(r-1)<=32){let o=n.length;if(r+o===i||t.charCodeAt(r+o)<=32)return r}e=r+1}}var Dy="ng-template";function uD(t,n,e,i){let r=0;if(i){for(;r<n.length&&typeof n[r]=="string";r+=2)if(n[r]==="class"&&dD(n[r+1].toLowerCase(),e,0)!==-1)return!0}else if($f(t))return!1;if(r=n.indexOf(1,r),r>-1){let o;for(;++r<n.length&&typeof(o=n[r])=="string";)if(o.toLowerCase()===e)return!0}return!1}function $f(t){return t.type===4&&t.value!==Dy}function mD(t,n,e){let i=t.type===4&&!e?Dy:t.value;return n===i}function fD(t,n,e){let i=4,r=t.attrs,o=r!==null?gD(r):0,a=!1;for(let s=0;s<n.length;s++){let l=n[s];if(typeof l=="number"){if(!a&&!dn(i)&&!dn(l))return!1;if(a&&dn(l))continue;a=!1,i=l|i&1;continue}if(!a)if(i&4){if(i=2|i&1,l!==""&&!mD(t,l,e)||l===""&&n.length===1){if(dn(i))return!1;a=!0}}else if(i&8){if(r===null||!uD(t,r,l,e)){if(dn(i))return!1;a=!0}}else{let c=n[++s],d=hD(l,r,$f(t),e);if(d===-1){if(dn(i))return!1;a=!0;continue}if(c!==""){let m;if(d>o?m="":m=r[d+1].toLowerCase(),i&2&&c!==m){if(dn(i))return!1;a=!0}}}}return dn(i)||a}function dn(t){return(t&1)===0}function hD(t,n,e,i){if(n===null)return-1;let r=0;if(i||!e){let o=!1;for(;r<n.length;){let a=n[r];if(a===t)return r;if(a===3||a===6)o=!0;else if(a===1||a===2){let s=n[++r];for(;typeof s=="string";)s=n[++r];continue}else{if(a===4)break;if(a===0){r+=4;continue}}r+=o?1:2}return-1}else return bD(n,t)}function Iy(t,n,e=!1){for(let i=0;i<n.length;i++)if(fD(t,n[i],e))return!0;return!1}function pD(t){let n=t.attrs;if(n!=null){let e=n.indexOf(5);if((e&1)===0)return n[e+1]}return null}function gD(t){for(let n=0;n<t.length;n++){let e=t[n];if(zv(e))return n}return t.length}function bD(t,n){let e=t.indexOf(4);if(e>-1)for(e++;e<t.length;){let i=t[e];if(typeof i=="number")return-1;if(i===n)return e;e++}return-1}function vD(t,n){e:for(let e=0;e<n.length;e++){let i=n[e];if(t.length===i.length){for(let r=0;r<t.length;r++)if(t[r]!==i[r])continue e;return!0}}return!1}function cv(t,n){return t?":not("+n.trim()+")":n}function yD(t){let n=t[0],e=1,i=2,r="",o=!1;for(;e<t.length;){let a=t[e];if(typeof a=="string")if(i&2){let s=t[++e];r+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else i&8?r+="."+a:i&4&&(r+=" "+a);else r!==""&&!dn(a)&&(n+=cv(o,r),r=""),i=a,o=o||!dn(i);e++}return r!==""&&(n+=cv(o,r)),n}function Ny(t){return t.map(yD).join(",")}function _D(t){let n=[],e=[],i=1,r=2;for(;i<t.length;){let o=t[i];if(typeof o=="string")r===2?o!==""&&n.push(o,t[++i]):r===8&&e.push(o);else{if(!dn(r))break;r=o}i++}return e.length&&n.push(1,...e),n}var Tt={},Sn=(function(t){return t[t.Important=1]="Important",t[t.DashCase=2]="DashCase",t})(Sn||{}),wD;function Gf(t,n){return wD(t,n)}var Wf=new Set;var Uz=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var Ic=(function(t){return t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",t})(Ic||{}),Cn=new b(""),dv=new Set;function En(t){dv.has(t)||(dv.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var Nc=(()=>{class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})}return t})(),qf=[0,1,2,3],Zf=(()=>{class t{ngZone=u(D);scheduler=u(on);errorHandler=u(_t,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){u(Cn,{optional:!0})}execute(){let e=this.sequences.size>0;e&&Ee(fe.AfterRenderHooksStart),this.executing=!0;for(let i of qf)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[i]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=r.hooks[i];return o(r.pipelinedValue)},r.snapshot))}catch(o){r.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let i of this.sequences)i.afterRun(),i.once&&(this.sequences.delete(i),i.destroy());for(let i of this.deferredRegistrations)this.sequences.add(i);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&Ee(fe.AfterRenderHooksEnd)}register(e){let{view:i}=e;i!==void 0?((i[pr]??=[]).push(e),vr(i),i[H]|=4096):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,i){return i?i.run(Ic.AFTER_NEXT_RENDER,e):e()}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})}return t})(),Ra=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,e,i,r,o,a=null){this.impl=n,this.hooks=e,this.view=i,this.once=r,this.snapshot=a,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[pr];n&&(this.view[pr]=n.filter(e=>e!==this))}};function Dn(t,n){let e=n?.injector??u(se);return En("NgAfterNextRender"),SD(t,e,n,!0)}function xD(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function SD(t,n,e,i){let r=n.get(Nc);r.impl??=n.get(Zf);let o=n.get(Cn,null,{optional:!0}),a=e?.manualCleanup!==!0?n.get(Re):null,s=n.get(go,null,{optional:!0}),l=new Ra(r.impl,xD(t),s?.view,i,a,o?.snapshot(null));return r.impl.register(l),l}var Ai=null,ky=null;function uv(t,n,e,i){Ai?.maybeQueueEnterAnimation(t,n,e,i)}function mv(t,n,e,i){Ai===null?i(!1):Ai.runLeaveAnimationsWithCallback(t,n,e,i)}function CD(t,n,e){Ai?.cancelLeavingNodes(t,n,e)}function ED(t,n,e){Ai?.trackLeavingNodes(t,n,e)}function fv(t){return Ai!==null&&Ai.reusedNodes.has(t)}function Um(t){Ai?.reusedNodes.delete(t)}function DD(t){ky?.initViewDetachAnimations(t)}function ID(t){ky?.clearViewDetachAnimations(t)}function yo(t,n,e,i,r,o,a,s){if(r!=null){let l,c=!1;qt(r)?l=r:Wn(r)&&(c=!0,r=r[an]);let d=ut(r);t===0&&i!==null?(uv(s,i,o,e),a==null?_y(n,i,d):xr(n,i,d,a||null,!0)):t===1&&i!==null?(xr(n,i,d,a||null,!0),CD(o,d,s),fv(d)||uv(s,i,o,e)):t===2?(s?.[pb]?.leave?.has(o.index)&&ED(o,d,s),Um(d),mv(s,o,e,m=>{if(fv(d)){Um(d);return}wy(n,d,c,m)})):t===3&&(Um(d),mv(s,o,e,()=>{n.destroyNode(d)})),l!=null&&VD(n,t,e,l,o,i,a)}}function ND(t,n){My(t,n),n[an]=null,n[it]=null}function kD(t,n,e,i,r,o){i[an]=r,i[it]=n,Mc(t,i,e,1,r,o)}function My(t,n){n[sn].changeDetectionScheduler?.notify(9),Mc(t,n,n[Te],2,null,null)}function MD(t){let n=t[mo];if(!n)return Hm(t[L],t);for(;n;){let e=null;if(Wn(n))e=n[mo];else{let i=n[$e];i&&(e=i)}if(!e){for(;n&&!n[Wt]&&n!==t;)Wn(n)&&Hm(n[L],n),n=n[Ue];n===null&&(n=t),Wn(n)&&Hm(n[L],n),e=n&&n[Wt]}n=e}}function Kf(t,n){let e=t[gr],i=e.indexOf(n);e.splice(i,1)}function kc(t,n){if(br(n))return;let e=n[Te];e.destroyNode&&Mc(t,n,e,3,null,null),MD(n)}function Hm(t,n){if(br(n))return;let e=N(null);try{n[H]&=-129,n[H]|=256,n[Lt]&&gi(n[Lt]),AD(t,n),TD(t,n),n[L].type===1&&n[Te].destroy();let i=n[Gn];if(i!==null&&qt(n[Ue])){i!==n[Ue]&&Kf(i,n);let r=n[_n];r!==null&&r.detachView(t)}tf(n)}finally{N(e)}}function TD(t,n){let e=t.cleanup,i=n[uo];if(e!==null)for(let a=0;a<e.length-1;a+=2)if(typeof e[a]=="string"){let s=e[a+3];s>=0?i[s]():i[-s].unsubscribe(),a+=2}else{let s=i[e[a+1]];e[a].call(s)}i!==null&&(n[uo]=null);let r=n[Un];if(r!==null){n[Un]=null;for(let a=0;a<r.length;a++){let s=r[a];s()}}let o=n[Hn];if(o!==null){n[Hn]=null;for(let a of o)a.destroy()}}function AD(t,n){let e;if(t!=null&&(e=t.destroyHooks)!=null)for(let i=0;i<e.length;i+=2){let r=n[e[i]];if(!(r instanceof Sr)){let o=e[i+1];if(Array.isArray(o))for(let a=0;a<o.length;a+=2){let s=r[o[a]],l=o[a+1];Ee(fe.LifecycleHookStart,s,l);try{l.call(s)}finally{Ee(fe.LifecycleHookEnd,s,l)}}else{Ee(fe.LifecycleHookStart,r,o);try{o.call(r)}finally{Ee(fe.LifecycleHookEnd,r,o)}}}}}function Ty(t,n,e){if(n===null)throw new y(510,!1);return RD(t,n.parent,e)}function RD(t,n,e){let i=n;for(;i!==null&&i.type&168;)n=i,i=n.parent;if(i===null)return e[an];if(qn(i)){let{encapsulation:r}=t.data[i.directiveStart+i.componentOffset];if(r===mn.None||r===mn.Emulated)return null}return It(i,e)}function Ay(t,n,e){return FD(t,n,e)}function OD(t,n,e){return t.type&40?It(t,e):null}var FD=OD,hv;function Yf(t,n,e,i){let r=Ty(t,i,n),o=n[Te],a=i.parent||n[it],s=Ay(a,i,n);if(r!=null)if(Array.isArray(e))for(let l=0;l<e.length;l++)lv(o,r,e[l],s,!1);else lv(o,r,e,s,!1);hv!==void 0&&hv(o,i,n,e,r)}function Ma(t,n){if(n!==null){let e=n.type;if(e&3)return It(n,t);if(e&4)return hf(-1,t[n.index]);if(e&8){let i=n.child;if(i!==null)return Ma(t,i);{let r=t[n.index];return qt(r)?hf(-1,r):ut(r)}}else{if(e&128)return Ma(t,n.next);if(e&32)return Gf(n,t)()||ut(t[n.index]);{let i=Ry(t,n);if(i!==null){if(Array.isArray(i))return i[0];let r=$n(t[dt]);return Ma(r,i)}else return Ma(t,n.next)}}}return null}function Ry(t,n){if(n!==null){let i=t[dt][it],r=n.projection;return i.projection[r]}return null}function hf(t,n){let e=$e+t+1;if(e<n.length){let i=n[e],r=i[L].firstChild;if(r!==null)return Ma(i,r)}return n[Ni]}function Qf(t,n,e,i,r,o,a){for(;e!=null;){let s=i[yn];if(e.type===128){e=e.next;continue}let l=i[e.index],c=e.type;if(a&&n===0&&(l&&Co(ut(l),i),e.flags|=2),!Ec(e))if(c&8)Qf(t,n,e.child,i,r,o,!1),yo(n,t,s,r,l,e,o,i);else if(c&32){let d=Gf(e,i),m;for(;m=d();)yo(n,t,s,r,m,e,o,i);yo(n,t,s,r,l,e,o,i)}else c&16?Oy(t,n,i,e,r,o):yo(n,t,s,r,l,e,o,i);e=a?e.projectionNext:e.next}}function Mc(t,n,e,i,r,o){t.type===3?LD(e,i,n,r,o):Qf(e,i,t.firstChild,n,r,o,!1)}function LD(t,n,e,i,r){let a=e[L].firstChild,s=a.next,l=ut(e[a.index]),c=ut(e[s.index]),d=s.index+1,m=e[d];if(n===1||n===0)i!==null&&(m&&m.hasChildNodes()?xr(t,i,m,r,!0):(xr(t,i,l,r,!0),xr(t,i,c,r,!0)));else if(n===2){if(m||(m=document.createDocumentFragment(),e[d]=m),l&&l.parentNode===m)return;let h=l;for(;h!==null;){let f=h.nextSibling;if(m.appendChild(h),h===c)break;h=f}}}function PD(t,n,e){let i=n[Te],r=Ty(t,e,n),o=e.parent||n[it],a=Ay(o,e,n);Oy(i,0,n,e,r,a)}function Oy(t,n,e,i,r,o){let a=e[dt],l=a[it].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];yo(n,t,e[yn],r,d,i,o,e)}else{let c=l,d=a[Ue];ey(i)&&(c.flags|=128),Qf(t,n,c,d,r,o,!0)}}function VD(t,n,e,i,r,o,a){let s=i[Ni],l=ut(i);if(s!==l&&yo(n,t,e,o,s,r,a),(i[H]&4)===0)for(let c=$e;c<i.length;c++){let d=i[c];Mc(d[L],d,t,n,o,s)}}function jD(t,n,e,i,r){if(n)r?t.addClass(e,i):t.removeClass(e,i);else{let o=i.indexOf("-")===-1?void 0:Sn.DashCase;r==null?t.removeStyle(e,i,o):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),o|=Sn.Important),t.setStyle(e,i,r,o))}}function Xf(t,n,e,i,r,o,a,s,l,c,d){let m=Be+i,h=m+r,f=BD(m,h),p=typeof c=="function"?c():c;return f[L]={type:t,blueprint:f,template:e,queries:null,viewQuery:s,declTNode:n,data:f.slice().fill(null,m),bindingStartIndex:m,expandoStartIndex:h,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:l,consts:p,incompleteFirstPass:!1,ssrId:d}}function BD(t,n){let e=[];for(let i=0;i<n;i++)e.push(i<t?null:Tt);return e}function zD(t){let n=t.tView;return n===null||n.incompleteFirstPass?t.tView=Xf(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):n}function Jf(t,n,e,i,r,o,a,s,l,c,d){let m=n.blueprint.slice();return m[an]=r,m[H]=i|4|128|8|64|1024,(c!==null||t&&t[H]&2048)&&(m[H]|=2048),vm(m),m[Ue]=m[fr]=t,m[He]=e,m[sn]=a||t&&t[sn],m[Te]=s||t&&t[Te],m[yn]=l||t&&t[yn]||null,m[it]=o,m[Ca]=ME(),m[Ii]=d,m[mm]=c,m[dt]=n.type==2?t[dt]:m,m}function UD(t,n,e){let i=It(n,t),r=zD(e),o=t[sn].rendererFactory,a=eh(t,Jf(t,r,null,Fy(e),i,n,null,o.createRenderer(i,e),null,null,null));return t[n.index]=a}function Fy(t){let n=16;return t.onPush&&(n=64),n}function Ly(t,n,e,i){if(e===0)return-1;let r=n.length;for(let o=0;o<e;o++)n.push(i),t.blueprint.push(i),t.data.push(null);return r}function eh(t,n){return t[mo]?t[um][Wt]=n:t[mo]=n,t[um]=n,n}function S(t=1){Py(Oe(),z(),ln()+t,!1)}function Py(t,n,e,i){if(!i)if((n[H]&3)===3){let o=t.preOrderCheckHooks;o!==null&&ic(n,o,e)}else{let o=t.preOrderHooks;o!==null&&rc(n,o,0,e)}Mi(e)}var Ha=(function(t){return t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",t})(Ha||{});function Cr(t,n,e,i){let r=N(null);try{let[o,a,s]=t.inputs[e],l=null;(a&Ha.SignalBased)!==0&&(l=n[o][We]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):s!==null&&(i=s.call(n,i)),t.setInput!==null?t.setInput(n,l,i,e,o):Lv(n,l,o,i)}finally{N(r)}}function Vy(t,n,e,i,r){let o=ln(),a=i&2;try{Mi(-1),a&&n.length>Be&&Py(t,n,Be,!1);let s=a?fe.TemplateUpdateStart:fe.TemplateCreateStart;Ee(s,r,e),e(i,r)}finally{Mi(o);let s=a?fe.TemplateUpdateEnd:fe.TemplateCreateEnd;Ee(s,r,e)}}function jy(t,n,e){Hy(t,n,e),(e.flags&64)===64&&$y(t,n,e)}function Tc(t,n,e=It){let i=n.localNames;if(i!==null){let r=n.index+1;for(let o=0;o<i.length;o+=2){let a=i[o+1],s=a===-1?e(n,t):t[a];t[r++]=s}}}function HD(t,n,e,i){let o=i.get(cy,ly)||e===mn.ShadowDom||e===mn.ExperimentalIsolatedShadowDom,a=t.selectRootElement(n,o);return $D(a),a}function $D(t){GD(t)}var GD=()=>null;function WD(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function By(t,n,e,i,r,o){let a=n[L];if(th(t,a,n,e,i)){qn(t)&&qD(n,t.index);return}t.type&3&&(e=WD(e)),zy(t,n,e,i,r,o)}function zy(t,n,e,i,r,o){if(t.type&3){let a=It(t,n);i=o!=null?o(i,t.value||"",e):i,i=Uy(e,a,i),r.setProperty(a,e,i)}else t.type&12}function Uy(t,n,e,i=!1){return t==="src"&&(n.tagName==="IMG"||n.tagName==="VIDEO")?e==null?i?e:"":Pt(e):e}function qD(t,n){let e=Zt(n,t);e[H]&16||(e[H]|=64)}function Hy(t,n,e){let i=e.directiveStart,r=e.directiveEnd;qn(e)&&UD(n,e,t.data[i+e.componentOffset]),t.firstCreatePass||uc(e,n);let o=e.initialInputs;for(let a=i;a<r;a++){let s=t.data[a],l=Aa(n,t,a,e);if(Co(l,n),o!==null&&YD(n,a-i,l,s,e,o),Zn(s)){let c=Zt(e.index,n);c[He]=Aa(n,t,a,e)}}}function $y(t,n,e){let i=e.directiveStart,r=e.directiveEnd,o=e.index,a=Ab();try{Mi(o);for(let s=i;s<r;s++){let l=t.data[s],c=n[s];Ul(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&ZD(l,c)}}finally{Mi(-1),Ul(a)}}function ZD(t,n){t.hostBindings!==null&&t.hostBindings(1,n)}function Gy(t,n){let e=t.directiveRegistry,i=null;if(e)for(let r=0;r<e.length;r++){let o=e[r];Iy(n,o.selectors,!1)&&(i??=[],Zn(o)?i.unshift(o):i.push(o))}return i}function KD(t,n,e,i,r,o){let a=It(t,n);i=Uy(e,a,i,!0),nD(n[Te],a,o,t.value,e,i,r)}function YD(t,n,e,i,r,o){let a=o[n];if(a!==null)for(let s=0;s<a.length;s+=2){let l=a[s],c=a[s+1];Cr(i,e,l,c)}}function Wy(t,n,e,i,r){let o=Be+e,a=n[L],s=r(a,n,t,i,e);n[o]=s,po(t,!0);let l=t.type===2;return l?(xy(n[Te],s,t),(Sb()===0||Da(t))&&Co(s,n),Cb()):Co(s,n),Wl()&&(!l||!Ec(t))&&Yf(a,n,s,t),t}function qy(t){let n=t;return Nm()?km():(n=n.parent,po(n,!1)),n}function QD(t,n){let e=t[yn];if(!e)return;let i;try{i=e.get(Mt,null)}catch(r){i=null}i?.(n)}function th(t,n,e,i,r){let o=t.inputs?.[i],a=t.hostDirectiveInputs?.[i],s=!1;if(a)for(let l=0;l<a.length;l+=2){let c=a[l],d=a[l+1],m=n.data[c];Cr(m,e[c],d,r),s=!0}if(o)for(let l of o){let c=e[l],d=n.data[l];Cr(d,c,i,r),s=!0}return s}function XD(t,n,e,i,r,o){let a=null,s=null,l=null,c=!1,d=t.directiveToIndex.get(i.type);if(typeof d=="number"?a=d:[a,s,l]=d,s!==null&&l!==null&&t.hostDirectiveInputs&&Object.hasOwn(t.hostDirectiveInputs,r)){let m=t.hostDirectiveInputs[r];for(let h=0;h<m.length;h+=2){let f=m[h];if(f>=s&&f<=l){let p=n.data[f],x=m[h+1];Cr(p,e[f],x,o),c=!0}else if(f>l)break}}return a!==null&&Object.hasOwn(i.inputs,r)&&(Cr(i,e[a],r,o),c=!0),c}function JD(t,n){let e=Zt(n,t),i=e[L];eI(i,e);let r=e[an];r!==null&&e[Ii]===null&&(e[Ii]=rf(r,e[yn])),Ee(fe.ComponentStart);try{nh(i,e,e[He])}finally{Ee(fe.ComponentEnd,e[He])}}function eI(t,n){for(let e=n.length;e<t.blueprint.length;e++)n.push(t.blueprint[e])}function nh(t,n,e){$l(n);try{let i=t.viewQuery;i!==null&&of(1,i,e);let r=t.template;r!==null&&Vy(t,n,r,1,e),t.firstCreatePass&&(t.firstCreatePass=!1),n[_n]?.finishViewCreation(t),t.staticContentQueries&&dy(t,n),t.staticViewQueries&&of(2,t.viewQuery,e);let o=t.components;o!==null&&tI(n,o)}catch(i){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),i}finally{n[H]&=-5,Gl()}}function tI(t,n){for(let e=0;e<n.length;e++)JD(t,n[e])}function $a(t,n,e,i){let r=N(null);try{let o=n.tView,a=Jf(t,o,e,16,null,n,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),s=t[n.index];a[Gn]=s;let l=t[_n];return l!==null&&(a[_n]=l.createEmbeddedView(o)),nh(o,a,e),a}finally{N(r)}}function Eo(t,n){return!n||n.firstChild===null||ey(t)}function Oa(t,n,e,i,r=!1){if(t.type===3){let o=t.firstChild,a=o.next,s=ut(n[o.index]),l=ut(n[a.index]),c=s;for(;c!==null&&(i.push(c),c!==l);)c=c.nextSibling;return i}for(;e!==null;){if(e.type===128){e=r?e.projectionNext:e.next;continue}let o=n[e.index];if(o!==null)if(qt(o)){let s=o[Ni];s!==o[an]&&i.push(ut(o)),o[H]&4||Zy(o,i),i.push(s)}else i.push(ut(o));let a=e.type;if(a&8)Oa(t,n,e.child,i);else if(a&32){let s=Gf(e,n),l;for(;l=s();)i.push(l)}else if(a&16){let s=Ry(n,e);if(Array.isArray(s))i.push(...s);else{let l=$n(n[dt]);Oa(l[L],l,s,i,!0)}}e=r?e.projectionNext:e.next}return i}function Zy(t,n){for(let e=$e;e<t.length;e++){let i=t[e],r=i[L].firstChild;r!==null&&Oa(i[L],i,r,n)}}function Ky(t){if(t[pr]!==null){for(let n of t[pr])n.impl.addSequence(n);t[pr].length=0}}var Yy=[];function nI(t){return t[Lt]??iI(t)}function iI(t){let n=Yy.pop()??Object.create(oI);return n.lView=t,n}function rI(t){t.lView[Lt]!==t&&(t.lView=null,Yy.push(t))}var oI=U(g({},fi),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{vr(t.lView)},consumerOnSignalRead(){this.lView[Lt]=this}});function aI(t){let n=t[Lt]??Object.create(sI);return n.lView=t,n}var sI=U(g({},fi),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let n=$n(t.lView);for(;n&&!Qy(n[L]);)n=$n(n);n&&ym(n)},consumerOnSignalRead(){this.lView[Lt]=this}});function Qy(t){return t.type!==2}function Xy(t){if(t[Hn]===null)return;let n=!0;for(;n;){let e=!1;for(let i of t[Hn])if(i.dirty&&(e=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()),t[Hn]===null))return;n=e&&!!(t[H]&4096)}}var lI=100;function Jy(t,n=0){let i=t[sn].rendererFactory,r=!1;r||i.begin?.();try{cI(t,n)}finally{r||i.end?.()}}function cI(t,n){let e=Mm();try{ga(!0),pf(t,n);let i=0;for(;Ia(t);){if(i===lI)throw new y(103,!1);i++,pf(t,1)}}finally{ga(e)}}function dI(t,n,e,i){if(br(n))return;let r=n[H],o=!1,a=!1;$l(n);let s=!0,l=null,c=null;o||(Qy(t)?(c=nI(n),l=Fn(c)):Us()===null?(s=!1,c=aI(n),l=Fn(c)):n[Lt]&&(gi(n[Lt]),n[Lt]=null));try{vm(n),kb(t.bindingStartIndex),e!==null&&Vy(t,n,e,2,i);let d=(r&3)===3;if(!o)if(d){let f=t.preOrderCheckHooks;f!==null&&ic(n,f,null)}else{let f=t.preOrderHooks;f!==null&&rc(n,f,0,null),jm(n,0)}if(a||uI(n),Xy(n),t_(n,0),t.contentQueries!==null&&dy(t,n),!o)if(d){let f=t.contentCheckHooks;f!==null&&ic(n,f)}else{let f=t.contentHooks;f!==null&&rc(n,f,1),jm(n,1)}fI(t,n);let m=t.components;m!==null&&i_(n,m,0);let h=t.viewQuery;if(h!==null&&of(2,h,i),!o)if(d){let f=t.viewCheckHooks;f!==null&&ic(n,f)}else{let f=t.viewHooks;f!==null&&rc(n,f,2),jm(n,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),n[Fl]){for(let f of n[Fl])f();n[Fl]=null}o||(Ky(n),n[H]&=-73)}catch(d){e_(n,d,!o)}finally{c!==null&&(pi(c,l),s&&rI(c)),Gl()}}function e_(t,n,e=!1){let i=!1,r=n,o=t,a=N(null);try{for(;o!==null;){if(qt(o)){o=o[Ue];continue}let s=o[fo];if(s)try{let l=t[dt][He],c=l?.constructor,d={declarationInstance:l,declarationType:c,caughtBy:s},m=N(null);try{s(Hb(r),d)}finally{N(m)}i=!0;break}catch(l){r=l}o=o[Ue]}}finally{N(a)}if(!i)throw e&&vr(t),r}function t_(t,n){for(let e=ny(t);e!==null;e=iy(e))for(let i=$e;i<e.length;i++){let r=e[i];n_(r,n)}}function uI(t){for(let n=ny(t);n!==null;n=iy(n)){if(!(n[H]&2))continue;let e=n[gr];for(let i=0;i<e.length;i++){let r=e[i];ym(r)}}}function mI(t,n,e){Ee(fe.ComponentStart);let i=Zt(n,t);try{n_(i,e)}finally{Ee(fe.ComponentEnd,i[He])}}function n_(t,n){Vl(t)&&pf(t,n)}function pf(t,n){let i=t[L],r=t[H],o=t[Lt],a=!!(n===0&&r&16);if(a||=!!(r&64&&n===0),a||=!!(r&1024),a||=!!(o?.dirty&&qr(o)),a||=!1,o&&(o.dirty=!1),t[H]&=-5121,a)dI(i,t,i.template,t[He]);else if(r&4096){let s=N(null);try{try{Xy(t)}catch(c){e_(t,c,!0)}t_(t,1);let l=i.components;l!==null&&i_(t,l,1),Ky(t)}finally{N(s)}}}function i_(t,n,e){for(let i=0;i<n.length;i++)mI(t,n[i],e)}function fI(t,n){let e=t.hostBindingOpCodes;if(e!==null)try{for(let i=0;i<e.length;i++){let r=e[i];if(r<0)Mi(~r);else{let o=r,a=e[++i],s=e[++i];Tb(a,o);let l=n[o];Ee(fe.HostBindingsUpdateStart,l);try{s(2,l)}finally{Ee(fe.HostBindingsUpdateEnd,l)}}}}finally{Mi(-1)}}function ih(t,n){let e=Mm()?64:1088;for(t[sn].changeDetectionScheduler?.notify(n);t;){t[H]|=e;let i=$n(t);if(ho(t)&&!i)return t;t=i}return null}function r_(t,n,e,i){return[t,!0,0,n,null,i,null,e,null,null]}function o_(t,n){let e=$e+n;if(e<t.length)return t[e]}function Ga(t,n,e,i=!0){let r=n[L];if(hI(r,n,t,e),i){let a=hf(e,t),s=n[Te],l=s.parentNode(t[Ni]);l!==null&&kD(r,t[it],s,n,l,a)}let o=n[Ii];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function a_(t,n){let e=Fa(t,n);return e!==void 0&&kc(e[L],e),e}function Fa(t,n){if(t.length<=$e)return;let e=$e+n,i=t[e];if(i){let r=i[Gn];r!==null&&r!==t&&Kf(r,i),n>0&&(t[e-1][Wt]=i[Wt]);let o=xa(t,$e+n);ND(i[L],i);let a=o[_n];a!==null&&a.detachView(o[L]),i[Ue]=null,i[Wt]=null,i[H]&=-129}return i}function hI(t,n,e,i){let r=$e+i,o=e.length;i>0&&(e[r-1][Wt]=n),i<o-$e?(n[Wt]=e[r],om(e,$e+i,n)):(e.push(n),n[Wt]=null),n[Ue]=e;let a=n[Gn];a!==null&&e!==a&&s_(a,n);let s=n[_n];s!==null&&s.insertView(t),jl(n),n[H]|=128}function s_(t,n){let e=t[gr],i=n[Ue];if(Wn(i))t[H]|=2;else{let r=i[Ue][dt];n[dt]!==r&&(t[H]|=2)}e===null?t[gr]=[n]:e.push(n)}var Ri=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,e=n[L];return Oa(e,n,e.firstChild,[])}constructor(n,e){this._lView=n,this._cdRefInjectingView=e}get context(){return this._lView[He]}set context(n){this._lView[He]=n}get destroyed(){return br(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[Ue];if(qt(n)){let e=n[Ea],i=e?e.indexOf(this):-1;i>-1&&(Fa(n,i),xa(e,i))}this._attachedToViewContainer=!1}kc(this._lView[L],this._lView)}onDestroy(n){Bl(this._lView,n)}markForCheck(){ih(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[H]&=-129}reattach(){jl(this._lView),this._lView[H]|=128}detectChanges(){this._lView[H]|=1024,Jy(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new y(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=ho(this._lView),e=this._lView[Gn];e!==null&&!n&&Kf(e,this._lView),My(this._lView[L],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new y(902,!1);this._appRef=n;let e=ho(this._lView),i=this._lView[Gn];i!==null&&!e&&s_(i,this._lView),jl(this._lView)}};var Do=(()=>{class t{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=pI;constructor(e,i,r){this._declarationLView=e,this._declarationTContainer=i,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,i){return this.createEmbeddedViewImpl(e,i)}createEmbeddedViewImpl(e,i,r){let o=$a(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:i,dehydratedView:r});return new Ri(o)}}return t})();function pI(){return Ac(Je(),z())}function Ac(t,n){return t.type&4?new Do(n,t,ko(t,n)):null}function Mo(t,n,e,i,r){let o=t.data[n];if(o===null)o=gI(t,n,e,i,r),Mb()&&(o.flags|=32);else if(o.type&64){o.type=e,o.value=i,o.attrs=r;let a=Eb();o.injectorIndex=a===null?-1:a.injectorIndex}return po(o,!0),o}function gI(t,n,e,i,r){let o=Im(),a=Nm(),s=a?o:o&&o.parent,l=t.data[n]=vI(t,s,e,n,i,r);return bI(t,l,o,a),l}function bI(t,n,e,i){t.firstChild===null&&(t.firstChild=n),e!==null&&(i?e.child==null&&n.parent!==null&&(e.child=n):e.next===null&&(e.next=n,n.prev=e))}function vI(t,n,e,i,r,o){let a=n?n.injectorIndex:-1,s=0;return Cm()&&(s|=128),{type:e,index:i,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:r,namespace:Rm(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function yI(t){let n=t[fm]??[],i=t[Ue][Te],r=[];for(let o of n)o.data[sy]!==void 0?r.push(o):_I(o,i);t[fm]=r}function _I(t,n){let e=0,i=t.firstChild;if(i){let r=t.data[ay];for(;e<r;){let o=Xv(i);wy(n,i,!1),i=o,e++}}}var wI=()=>null,xI=()=>null;function mc(t,n){return wI(t,n)}function l_(t,n,e){return xI(t,n,e)}var c_=class{},gt=class{},ze=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>SI()};function SI(){let t=z(),n=Je(),e=Zt(n.index,t);return(Wn(e)?e:t)[Te]}var d_=(()=>{class t{static \u0275prov=G({token:t,providedIn:"root",factory:()=>null})}return t})();function u_(t){return t.debugInfo?.className||t.type.name||null}var ac={},fc=class{injector;parentInjector;constructor(n,e){this.injector=n,this.parentInjector=e}get(n,e,i){let r=this.injector.get(n,ac,i);return r!==ac||e===ac?r:this.parentInjector.get(n,e,i)}};function CI(t,n,e){return t[n]=e}function Qt(t,n,e){if(e===Tt)return!1;let i=t[n];return Object.is(i,e)?!1:(t[n]=e,!0)}function EI(t,n,e,i){let r=Qt(t,n,e);return Qt(t,n+1,i)||r}function wo(t,n,e){return function i(r){let o=i.__ngNativeEl__;o!==void 0&&AE(r,o);let a=qn(t)?Zt(t.index,n):n;ih(a,5);let s=n[He],l=pv(n,s,e,r),c=i.__ngNextListenerFn__;for(;c;)l=pv(n,s,c,r)&&l,c=c.__ngNextListenerFn__;return l}}function pv(t,n,e,i){let r=N(null);try{return Ee(fe.OutputStart,n,e),e(i)!==!1}catch(o){return QD(t,o),!1}finally{Ee(fe.OutputEnd,n,e),N(r)}}function m_(t,n,e,i,r,o,a,s){let l=Da(t),c=!1,d=null;if(!i&&l&&(d=II(n,e,o,t.index)),d!==null){let m=d.__ngLastListenerFn__||d;m.__ngNextListenerFn__=a,d.__ngLastListenerFn__=a,c=!0}else{let m=It(t,e),h=i?i(m):m;OE(e,h,o,s),i||(s.__ngNativeEl__=m);let f=r.listen(h,o,s);if(!DI(o)){let p=i?x=>i(ut(x[t.index])):t.index;f_(p,n,e,o,s,f,!1)}}return c}function DI(t){return t.startsWith("animation")||t.startsWith("transition")}function II(t,n,e,i){let r=t.cleanup;if(r!=null)for(let o=0;o<r.length-1;o+=2){let a=r[o];if(a===e&&r[o+1]===i){let s=n[uo],l=r[o+2];return s&&s.length>l?s[l]:null}typeof a=="string"&&(o+=2)}return null}function f_(t,n,e,i,r,o,a){let s=n.firstCreatePass?wm(n):null,l=_m(e),c=l.length;l.push(r,o),s&&s.push(i,t,c,(c+1)*(a?-1:1))}function gv(t,n,e,i,r){let o=null,a=null,s=null,l=!1,c=t.directiveToIndex.get(e.type);if(typeof c=="number"?o=c:[o,a,s]=c,a!==null&&s!==null&&t.hostDirectiveOutputs&&Object.hasOwn(t.hostDirectiveOutputs,i)){let d=t.hostDirectiveOutputs[i];for(let m=0;m<d.length;m+=2){let h=d[m];if(h>=a&&h<=s)l=!0,hc(t,n,h,d[m+1],i,r);else if(h>s)break}}return Object.hasOwn(e.outputs,i)&&(l=!0,hc(t,n,o,i,i,r)),l}function hc(t,n,e,i,r,o){let a=n[e],s=n[L],c=s.data[e].outputs[i],m=a[c].subscribe(o);f_(t.index,s,n,r,o,m,!0)}function Rc(){NI()}function NI(){let t=z(),n=Oe(),e=Je();if(n.firstCreatePass&&MI(n,e),e.controlDirectiveIndex===-1)return;En("NgSignalForms");let i=t[e.controlDirectiveIndex];n.data[e.controlDirectiveIndex].controlDef.create(i,new pc(t,n,e))}function Oc(){kI()}function kI(){let t=z(),n=Oe(),e=yr();if(e.controlDirectiveIndex===-1)return;let i=n.data[e.controlDirectiveIndex].controlDef,r=t[e.controlDirectiveIndex];i.update(r,new pc(t,n,e))}var pc=class{lView;tView;tNode;hasPassThrough;constructor(n,e,i){this.lView=n,this.tView=e,this.tNode=i,this.hasPassThrough=!!(i.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return It(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(n,e){let i=this.tView.data[this.tNode.customControlIndex];gv(this.tNode,this.lView,i,n,wo(this.tNode,this.lView,e))}listenToCustomControlModel(n){let e=this.tNode.flags&1024?"valueChange":"checkedChange",i=this.tView.data[this.tNode.customControlIndex];gv(this.tNode,this.lView,i,e,wo(this.tNode,this.lView,n))}setInputOnDirectives(n,e,i){let r=this.tNode.inputs?.[n],o=this.tNode.hostDirectiveInputs?.[n];if(!r&&!o)return!1;let a=!1;if(r)for(let s of r){if(s===this.tNode.controlDirectiveIndex)continue;let l=this.lView[s],c=this.tView.data[s];(!i||i(vv(l,c,n),l))&&(Cr(c,l,n,e),a=!0)}if(o)for(let s=0;s<o.length;s+=2){let l=o[s];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=o[s+1],m=this.tView.data[l];(!i||i(vv(c,m,n),c))&&(Cr(m,c,d,e),a=!0)}return a}setCustomControlModelInput(n){let e=this.tView.data[this.tNode.customControlIndex],i=this.tNode.flags&1024?"value":"checked";XD(this.tNode,this.tView,this.lView,e,i,n)}customControlHasInput(n){if(this.tNode.customControlIndex===-1)return!1;let e=this.tView.data[this.tNode.customControlIndex];return(e.signalFormsInputPresence??=this._buildCustomControlInputCache(e))[n]===!0}_buildCustomControlInputCache(n){let e={};for(let i in n.inputs)e[i]=!0;if(n.hostDirectives!==null){let i=[...n.hostDirectives];for(;i.length>0;){let r=i.shift();if(typeof r!="function"){for(let a in r.inputs)e[r.inputs[a]]=!0;let o=bv(r.directive);o!==null&&i.push(...o);continue}for(let o of r()){if(typeof o=="function")continue;if(o.inputs)for(let s=0;s<o.inputs.length;s+=2){let l=o.inputs[s+1]||o.inputs[s];e[l]=!0}let a=bv(o.directive);a!==null&&i.push(...a)}}}return e}};function bv(t){return typeof t=="function"&&"\u0275dir"in t?t.\u0275dir.hostDirectives??null:null}function vv(t,n,e){if(!n.inputs||!Object.hasOwn(n.inputs,e))return;let[i,r]=n.inputs[e];if((r&Ha.SignalBased)!==0){let a=t[i][We];return a.value===Cc?void 0:a.value}return t[i]}function MI(t,n,e){for(let r=n.directiveStart;r<n.directiveEnd;r++)if(t.data[r].controlDef){n.controlDirectiveIndex=r;break}if(n.controlDirectiveIndex===-1)return;let i=t.data[n.controlDirectiveIndex].controlDef;if(i.passThroughInput&&(n.inputs?.[i.passThroughInput]?.length??0)>1){n.flags|=4096;return}TI(t,n)}function TI(t,n){for(let e=n.directiveStart;e<n.directiveEnd;e++){let i=t.data[e];if(!(n.directiveToIndex&&!n.directiveToIndex.has(i.type))){if(yv(i,"value")){n.flags|=1024,n.customControlIndex=e;return}if(yv(i,"checked")){n.flags|=2048,n.customControlIndex=e;return}}}if(n.hostDirectiveInputs!==null&&n.hostDirectiveOutputs!==null&&n.directiveToIndex!==null){let e=(i,r)=>{let o=n.hostDirectiveInputs[i],a=n.hostDirectiveOutputs[i+"Change"];if(!o||!a)return!1;for(let s=0;s<o.length;s+=2){let l=o[s];for(let c=0;c<a.length;c+=2){let d=a[c];if(l===d)for(let m of n.directiveToIndex.values()){if(!Array.isArray(m))continue;let[h,f,p]=m;if(l>=f&&l<=p)return n.flags|=r,n.customControlIndex=h,!0}}}return!1};if(e("value",1024)||e("checked",2048))return}}function yv(t,n){return AI(t,n)&&RI(t,n+"Change")}function AI(t,n){return n in t.inputs}function RI(t,n){return n in t.outputs}var gf=Symbol("BINDING");var Ir=new b("");function gc(t,n,e){let i=e?t.styles:null,r=e?t.classes:null,o=0;if(n!==null)for(let a=0;a<n.length;a++){let s=n[a];if(typeof s=="number")o=s;else if(o==1)r=Il(r,s);else if(o==2){let l=s,c=n[++a];i=Il(i,l+": "+c+";")}}e?t.styles=i:t.stylesWithoutHost=i,e?t.classes=r:t.classesWithoutHost=r}function ue(t,n=0){let e=z();if(e===null)return T(t,n);let i=Je();return Zv(i,e,ct(t),n)}function h_(t,n,e,i,r){let o=i===null?null:{"":-1},a=r(t,e);if(a!==null){let s=a,l=null,c=null;for(let d of a)if(d.resolveHostDirectives!==null){[s,l,c]=d.resolveHostDirectives(a);break}LI(t,n,e,s,o,l,c)}o!==null&&i!==null&&OI(e,i,o)}function OI(t,n,e){let i=t.localNames=[];for(let r=0;r<n.length;r+=2){let o=e[n[r+1]];if(o==null)throw new y(-301,!1);i.push(n[r],o)}}function FI(t,n,e){n.componentOffset=e,(t.components??=[]).push(n.index)}function LI(t,n,e,i,r,o,a){let s=i.length,l=null;for(let h=0;h<s;h++){let f=i[h];l===null&&Zn(f)&&(l=f,FI(t,e,h)),Jm(uc(e,n),t,f.type)}UI(e,t.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let h=0;h<s;h++){let f=i[h];f.providersResolver&&f.providersResolver(f)}let c=!1,d=!1,m=Ly(t,n,s,null);s>0&&(e.directiveToIndex=new Map);for(let h=0;h<s;h++){let f=i[h];if(e.mergedAttrs=xo(e.mergedAttrs,f.hostAttrs),VI(t,e,n,m,f),zI(m,f,r),a!==null&&a.has(f)){let[x,C]=a.get(f);e.directiveToIndex.set(f.type,[m,x+e.directiveStart,C+e.directiveStart])}else(o===null||!o.has(f))&&e.directiveToIndex.set(f.type,m);f.contentQueries!==null&&(e.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(e.flags|=64);let p=f.type.prototype;!c&&(p.ngOnChanges||p.ngOnInit||p.ngDoCheck)&&((t.preOrderHooks??=[]).push(e.index),c=!0),!d&&(p.ngOnChanges||p.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(e.index),d=!0),m++}PI(t,e,o)}function PI(t,n,e){for(let i=n.directiveStart;i<n.directiveEnd;i++){let r=t.data[i];if(e===null||!e.has(r))_v(0,n,r,i),_v(1,n,r,i),xv(n,i,!1);else{let o=e.get(r);wv(0,n,o,i),wv(1,n,o,i),xv(n,i,!0)}}}function _v(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a;t===0?(a=n.inputs??={},p_(n,o)):a=n.outputs??={},a[o]??=[],a[o].push(i)}}function wv(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a=r[o],s;t===0?(s=n.hostDirectiveInputs??={},p_(n,a)):s=n.hostDirectiveOutputs??={},s[a]??=[],s[a].push(i,o)}}function p_(t,n){n==="class"?t.flags|=8:n==="style"&&(t.flags|=16)}function xv(t,n,e){let{attrs:i,inputs:r,hostDirectiveInputs:o}=t;if(i===null||!e&&r===null||e&&o===null||$f(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let a=null,s=0;for(;s<i.length;){let l=i[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!e&&Object.hasOwn(r,l)){let c=r[l];for(let d of c)if(d===n){a??=[],a.push(l,i[s+1]);break}}else if(e&&Object.hasOwn(o,l)){let c=o[l];for(let d=0;d<c.length;d+=2)if(c[d]===n){a??=[],a.push(c[d+1],i[s+1]);break}}s+=2}t.initialInputs??=[],t.initialInputs.push(a)}function VI(t,n,e,i,r){t.data[i]=r;let o=r.factory||(r.factory=wi(r.type,!0)),a=new Sr(o,Zn(r),ue,null);t.blueprint[i]=a,e[i]=a,jI(t,n,i,Ly(t,e,r.hostVars,Tt),r)}function jI(t,n,e,i,r){let o=r.hostBindings;if(o){let a=t.hostBindingOpCodes;a===null&&(a=t.hostBindingOpCodes=[]);let s=~n.index;BI(a)!=s&&a.push(s),a.push(e,i,o)}}function BI(t){let n=t.length;for(;n>0;){let e=t[--n];if(typeof e=="number"&&e<0)return e}return 0}function zI(t,n,e){if(e){if(n.exportAs)for(let i=0;i<n.exportAs.length;i++)e[n.exportAs[i]]=t;Zn(n)&&(e[""]=t)}}function UI(t,n,e){t.flags|=1,t.directiveStart=n,t.directiveEnd=n+e,t.providerIndexes=n}function g_(t,n,e,i,r,o,a,s){let l=n[L],c=l.consts,d=Kt(c,a),m=Mo(l,t,e,i,d);return o&&h_(l,n,m,Kt(c,s),r),m.mergedAttrs=xo(m.mergedAttrs,m.attrs),m.attrs!==null&&gc(m,m.attrs,!1),m.mergedAttrs!==null&&gc(m,m.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,m),m}function b_(t,n){jv(t,n),hm(n)&&t.queries.elementEnd(n)}function HI(t,n,e,i,r,o){let a=n.consts,s=Kt(a,r),l=Mo(n,t,e,i,s);if(l.mergedAttrs=xo(l.mergedAttrs,l.attrs),o!=null){let c=Kt(a,o);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&gc(l,l.attrs,!1),l.mergedAttrs!==null&&gc(l,l.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,l),l}var rh="en-US";function $I(){return typeof $localize<"u"&&$localize.locale||rh}var Fc=new b("",{factory:()=>u(Fc,{optional:!0,skipSelf:!0})||$I()});var v_=typeof ShadowRoot<"u",GI=typeof Document<"u";function WI(t){return Object.keys(t).map(n=>{let[e,i,r]=t[n],o={propName:e,templateName:n,isSignal:(i&Ha.SignalBased)!==0};return r&&(o.transform=r),o})}function qI(t){return Object.keys(t).map(n=>({propName:t[n],templateName:n}))}function ZI(t,n,e){let i=n instanceof Ze?n:n?.injector;return i&&t.getStandaloneInjector!==null&&(i=t.getStandaloneInjector(i)||i),i?new fc(e,i):e}function KI(t){let n=t.get(gt,null);if(n===null)throw new y(407,!1);let e=t.get(d_,null),i=t.get(on,null),r=t.get(Cn,null,{optional:!0});return{rendererFactory:n,sanitizer:e,changeDetectionScheduler:i,ngReflect:!1,tracingService:r,locale:t.get(Fc,rh)}}function YI(t,n,e){let i=y_(t);return yy(n,i,i==="svg"?xi:i==="math"?Ll:e)}function QI(t){if((t&&"localName"in t&&typeof t.localName=="string"?t.localName:t?.tagName)?.toLowerCase()==="script")throw new y(905,!1)}function y_(t){return(t.selectors[0][0]||"div").toLowerCase()}var Io=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=WI(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=qI(this.componentDef.outputs),this.cachedOutputs}constructor(n,e){this.componentDef=n,this.ngModule=e,this.componentType=n.type,this.selector=Ny(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!e}create(n,e,i,r,o,a,s,l){Ee(fe.DynamicComponentStart);let c=N(null);try{let d=this.componentDef,m=ZI(d,r||this.ngModule,n),h=KI(m),f=h.tracingService;return f&&f.componentCreate?f.componentCreate(u_(d),()=>this.createComponentRef(h,m,e,i,o,a,s,l),d.type):this.createComponentRef(h,m,e,i,o,a,s,l)}finally{N(c)}}createComponentRef(n,e,i,r,o,a,s,l){let c=this.componentDef,d=XI(r,c,a,o,l),m=n.rendererFactory.createRenderer(null,c),h=r?HD(m,r,c.encapsulation,e):YI(c,m,s??null);QI(h);let f=e.get(Ir,null),p=JI(h,()=>e.get(ne,null)??oy());f&&f.addHost(p);let x=a?.some(Sv)||o?.some(B=>typeof B!="function"&&B.bindings.some(Sv)),C=Jf(null,d,null,512|Fy(c),null,null,n,m,e,null,rf(h,e,!0));f&&v_&&p instanceof ShadowRoot&&Bl(C,()=>{f.removeHost(p)}),C[Be]=h,$l(C);let F=null;try{let B=g_(Be,C,2,"#host",()=>d.directiveRegistry,!0,0);xy(m,h,B),Co(h,C),Hy(d,C,B),F=Zt(B.index,C),r&&(F[Ii]=rf(h,F[yn])),(B.flags&64)===64&&$y(d,C,B),uy(d,B,C),b_(d,B),i!==void 0&&tN(B,this.ngContentSelectors,i),C[He]=F[He],nh(d,C,null)}catch(B){throw F!==null&&tf(F),tf(C),B}finally{Ee(fe.DynamicComponentEnd),Gl()}return new bc(this.componentType,C,!!x)}};function XI(t,n,e,i,r){let o=t?["ng-version","22.3.4"]:_D(n.selectors[0]),a=null,s=null,l=0;if(e)for(let m of e)l+=m[gf].requiredVars,m.create&&(m.targetIdx=0,(a??=[]).push(m)),m.update&&(m.targetIdx=0,(s??=[]).push(m));if(i)for(let m=0;m<i.length;m++){let h=i[m];if(typeof h!="function")for(let f of h.bindings){l+=f[gf].requiredVars;let p=m+1;f.create&&(f.targetIdx=p,(a??=[]).push(f)),f.update&&(f.targetIdx=p,(s??=[]).push(f))}}let c=[n];if(i)for(let m of i){let h=typeof m=="function"?m:m.type,f=kl(h);c.push(f)}return Xf(0,null,eN(a,s),1,l,c,null,null,null,[o],null)}function JI(t,n){let e=t.getRootNode?.();return GI&&e instanceof Document?e.head:e&&v_&&e instanceof ShadowRoot?e:n().head}function eN(t,n){return!t&&!n?null:e=>{if(e&1&&t)for(let i of t)i.create();if(e&2&&n)for(let i of n)i.update()}}function Sv(t){let n=t[gf].kind;return n==="input"||n==="twoWay"}var bc=class extends c_{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,e,i){super(),this._rootLView=e,this._hasInputBindings=i,this._tNode=Pl(e[L],Be),this.location=ko(this._tNode,e),this.instance=Zt(this._tNode.index,e)[He],this.hostView=this.changeDetectorRef=new Ri(e,void 0),this.componentType=n}setInput(n,e){this._hasInputBindings;let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),e))return;let r=this._rootLView,o=th(i,r[L],r,n,e);this.previousInputValues.set(n,e);let a=Zt(i.index,r);ih(a,1)}get injector(){return new Kn(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function tN(t,n,e){let i=t.projection=[];for(let r=0;r<n.length;r++){let o=e[r];i.push(o!=null&&o.length?Array.from(o):null)}}var Oi=(()=>{class t{static __NG_ELEMENT_ID__=nN}return t})();function nN(){let t=Je();return __(t,z())}var bf=class t extends Oi{_lContainer;_hostTNode;_hostLView;constructor(n,e,i){super(),this._lContainer=n,this._hostTNode=e,this._hostLView=i}get element(){return ko(this._hostTNode,this._hostLView)}get injector(){return new Kn(this._hostTNode,this._hostLView)}get parentInjector(){let n=Of(this._hostTNode,this._hostLView);if(Uv(n)){let e=cc(n,this._hostLView),i=lc(n),r=e[L].data[i+8];return new Kn(r,e)}else return new Kn(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let e=Cv(this._lContainer);return e!==null&&e[n]||null}get length(){return this._lContainer.length-$e}createEmbeddedView(n,e,i){let r,o,a;typeof i=="number"?r=i:i!=null&&(r=i.index,o=i.injector,a=i.onError);let s=mc(this._lContainer,n.ssrId),l=n.createEmbeddedViewImpl(e||{},o,s);return a&&(l._lView[fo]=a),this.insertImpl(l,r,Eo(this._hostTNode,s)),l}createComponent(n,e,i,r,o,a,s){let l,c,d=e||{};l=d.index,i=d.injector,r=d.projectableNodes,o=d.environmentInjector||d.ngModuleRef,a=d.directives,s=d.bindings,c=d.onError;let m=new Io(Si(n)),h=i||this.parentInjector;if(!o&&m.ngModule==null){let B=this.parentInjector.get(Ze,null);B&&(o=B)}let f=Si(m.componentType??{}),p=mc(this._lContainer,f?.id??null),x=p?.firstChild??null,C=m.create(h,r,x,o,a,s,this._getHostElementNamespace());return c&&(C.hostView._lView[fo]=c),this.insertImpl(C.hostView,l,Eo(this._hostTNode,p)),C}_getHostElementNamespace(){let n=w_(this._lContainer);if(!n||n.namespaceURI==null)return null;let e=fy[n.namespaceURI]??null;return e===xi&&n.tagName?.toLowerCase()==="foreignobject"?null:e}insert(n,e){return this.insertImpl(n,e,!0)}insertImpl(n,e,i){let r=n._lView;if(yb(r)){let s=this.indexOf(n);if(s!==-1)this.detach(s);else{let l=r[Ue],c=new t(l,l[it],l[Ue]);c.detach(c.indexOf(n))}}let o=this._adjustIndex(e),a=this._lContainer;return Ga(a,r,o,i),n.attachToViewContainerRef(),om($m(a),o,n),n}move(n,e){return this.insert(n,e)}indexOf(n){let e=Cv(this._lContainer);return e!==null?e.indexOf(n):-1}remove(n){let e=this._adjustIndex(n,-1),i=Fa(this._lContainer,e);i&&(xa($m(this._lContainer),e),kc(i[L],i))}detach(n){let e=this._adjustIndex(n,-1),i=Fa(this._lContainer,e);return i&&xa($m(this._lContainer),e)!=null?new Ri(i):null}_adjustIndex(n,e=0){return n??this.length+e}};function Cv(t){return t[Ea]}function $m(t){return t[Ea]||(t[Ea]=[])}function __(t,n){let e,i=n[t.index];return qt(i)?e=i:(e=r_(i,n,null,t),n[t.index]=e,eh(n,e)),rN(e,n,t,i),new bf(e,t,n)}function iN(t,n){let e=t[Te],i=e.createComment(""),r=It(n,t),o=e.parentNode(r);return xr(e,o,i,e.nextSibling(r),!1),i}function w_(t){let n=t[Ue],e=n[Te].parentNode(t[Ni]);if(e)return e;let i=t[it].parent;for(;i!==null&&!(i.type&2);)i=i.parent;if(i!==null)return It(i,n);let r=n[Gn];return r===null?null:w_(r)}var rN=sN,oN=()=>!1;function aN(t,n,e){return oN(t,n,e)}function sN(t,n,e,i){if(t[Ni])return;let r;e.type&8?r=ut(i):r=iN(n,e),t[Ni]=r}var vf=class t{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},yf=class t{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let e=n.queries;if(e!==null){let i=n.contentQueries!==null?n.contentQueries[0]:e.length,r=[];for(let o=0;o<i;o++){let a=e.getByIndex(o),s=this.queries[a.indexInDeclarationView];r.push(s.clone())}return new t(r)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let e=0;e<this.queries.length;e++)ah(n,e).matches!==null&&this.queries[e].setDirty()}},vc=class{flags;read;predicate;constructor(n,e,i=null){this.flags=e,this.read=i,typeof n=="string"?this.predicate=mN(n):this.predicate=n}},_f=class t{queries;constructor(n=[]){this.queries=n}elementStart(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(n,e)}elementEnd(n){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(n)}embeddedTView(n){let e=null;for(let i=0;i<this.length;i++){let r=e!==null?e.length:0,o=this.getByIndex(i).embeddedTView(n,r);o&&(o.indexInDeclarationView=i,e!==null?e.push(o):e=[o])}return e!==null?new t(e):null}template(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].template(n,e)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}},wf=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,e=-1){this.metadata=n,this._declarationNodeIndex=e}elementStart(n,e){this.isApplyingToNode(e)&&this.matchTNode(n,e)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,e){this.elementStart(n,e)}embeddedTView(n,e){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,e),new t(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,i=n.parent;for(;i!==null&&i.type&8&&i.index!==e;)i=i.parent;return e===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(n,e){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let o=i[r];this.matchTNodeWithReadOption(n,e,lN(e,o)),this.matchTNodeWithReadOption(n,e,oc(e,n,o,!1,!1))}else i===Do?e.type&4&&this.matchTNodeWithReadOption(n,e,-1):this.matchTNodeWithReadOption(n,e,oc(e,n,i,!1,!1))}matchTNodeWithReadOption(n,e,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===$||r===Oi||r===se||r===Do&&e.type&4)this.addMatch(e.index,-2);else{let o=oc(e,n,r,!1,!1);o!==null&&this.addMatch(e.index,o)}else this.addMatch(e.index,i)}}addMatch(n,e){this.matches===null?this.matches=[n,e]:this.matches.push(n,e)}};function lN(t,n){let e=t.localNames;if(e!==null){for(let i=0;i<e.length;i+=2)if(e[i]===n)return e[i+1]}return null}function cN(t,n){return t.type&11?ko(t,n):t.type&4?Ac(t,n):null}function dN(t,n,e,i){return e===-1?cN(n,t):e===-2?uN(t,n,i):Aa(t,t[L],e,n)}function uN(t,n,e){if(e===$)return ko(n,t);if(e===Do)return Ac(n,t);if(e===Oi)return __(n,t);if(e===se)return new Kn(n,t)}function x_(t,n,e,i){let r=n[_n].queries[i];if(r.matches===null){let o=t.data,a=e.matches,s=[];for(let l=0;a!==null&&l<a.length;l+=2){let c=a[l];if(c<0)s.push(null);else{let d=o[c];s.push(dN(n,d,a[l+1],e.metadata.read))}}r.matches=s}return r.matches}function xf(t,n,e,i){let r=t.queries.getByIndex(e),o=r.matches;if(o!==null){let a=x_(t,n,r,e);for(let s=0;s<o.length;s+=2){let l=o[s];if(l>0)i.push(a[s/2]);else{let c=o[s+1],d=n[-l];for(let m=$e;m<d.length;m++){let h=d[m];h[Gn]===h[Ue]&&xf(h[L],h,c,i)}if(d[gr]!==null){let m=d[gr];for(let h=0;h<m.length;h++){let f=m[h];xf(f[L],f,c,i)}}}}}return i}function oh(t,n){return t[_n].queries[n].queryList}function S_(t,n,e){let i=new So((e&4)===4);return xb(t,n,i,i.destroy),(n[_n]??=new yf).queries.push(new vf(i))-1}function C_(t,n,e){let i=Oe();return i.firstCreatePass&&(D_(i,new vc(t,n,e),-1),(n&2)===2&&(i.staticViewQueries=!0)),S_(i,z(),n)}function E_(t,n,e,i){let r=Oe();if(r.firstCreatePass){let o=Je();D_(r,new vc(n,e,i),o.index),fN(r,t),(e&2)===2&&(r.staticContentQueries=!0)}return S_(r,z(),e)}function mN(t){return t.split(",").map(n=>n.trim())}function D_(t,n,e){t.queries===null&&(t.queries=new _f),t.queries.track(new wf(n,e))}function fN(t,n){let e=t.contentQueries||(t.contentQueries=[]),i=e.length?e[e.length-1]:-1;n!==i&&e.push(t.queries.length-1,n)}function ah(t,n){return t.queries.getByIndex(n)}function I_(t,n){let e=t[L],i=ah(e,n);return i.crossesNgTemplate?xf(e,t,n,[]):x_(e,t,i,n)}function N_(t,n,e){let i,r=ia(()=>{i._dirtyCounter();let o=hN(i,t);if(n&&o===void 0)throw new y(-951,!1);return o});return i=r[We],i._dirtyCounter=W(0),i._flatValue=void 0,r}function sh(t){return N_(!0,!1,t)}function lh(t){return N_(!0,!0,t)}function k_(t,n){let e=t[We];e._lView=z(),e._queryIndex=n,e._queryList=oh(e._lView,n),e._queryList.onDirty(()=>e._dirtyCounter.update(i=>i+1))}function hN(t,n){let e=t._lView,i=t._queryIndex;if(e===void 0||i===void 0||e[H]&4)return n?void 0:pt;let r=oh(e,i),o=I_(e,i);return r.reset(o,Qv),n?r.first:r._changesDetected||t._flatValue===void 0?t._flatValue=r.toArray():t._flatValue}function In(t){return!!t&&typeof t.then=="function"}function Lc(t){return!!t&&typeof t.subscribe=="function"}var Er=class{},Pc=class{};var yc=class extends Er{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(n,e,i,r=!0){super(),this.ngModuleType=n,this._parent=e;let o=tb(n);this._bootstrapComponents=cD(o.bootstrap),this._r3Injector=Om(n,e,[{provide:Er,useValue:this},...i],va(n),new Set(["environment"])),r&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let n=this._r3Injector;!n.destroyed&&n.destroy(),this.destroyCbs.forEach(e=>e()),this.destroyCbs=null}onDestroy(n){this.destroyCbs.push(n)}},_c=class extends Pc{moduleType;constructor(n){super(),this.moduleType=n}create(n){return new yc(this.moduleType,n,[])}};var La=class extends Er{injector;instance=null;constructor(n){super();let e=new ur([...n.providers,{provide:Er,useValue:this}],n.parent||co(),n.debugName,new Set(["environment"]));this.injector=e,n.runEnvironmentInitializers&&e.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function Wa(t,n,e=null){return new La({providers:t,parent:n,debugName:e,runEnvironmentInitializers:!0}).injector}var pN=(()=>{class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let i=lm(!1,e.type),r=i.length>0?Wa([i],this._injector,""):null;this.cachedInjectors.set(e,r)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=G({token:t,providedIn:"environment",factory:()=>new t(T(Ze))})}return t})();function A(t){return ja(()=>{let n=M_(t),e=U(g({},n),{decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==Ff.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&t.dependencies||null,getStandaloneInjector:n.standalone?r=>r.get(pN).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,data:t.data||{},encapsulation:t.encapsulation||mn.Emulated,styles:t.styles||pt,_:null,schemas:t.schemas||null,tView:null,id:""});n.standalone&&En("NgStandalone"),T_(e);let i=t.dependencies;return e.directiveDefs=Ev(i,gN),e.pipeDefs=Ev(i,nb),e.id=yN(e),e})}function gN(t){return Si(t)||kl(t)}function mt(t){return ja(()=>({type:t.type,bootstrap:t.bootstrap||pt,declarations:t.declarations||pt,imports:t.imports||pt,exports:t.exports||pt,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function bN(t,n){if(t==null)return Ei;let e={};for(let i in t)if(Object.hasOwn(t,i)){let r=t[i],o,a,s,l;Array.isArray(r)?(s=r[0],o=r[1],a=r[2]??o,l=r[3]||null):(o=r,a=r,s=Ha.None,l=null),e[o]=[i,s,l],n[o]=a}return e}function vN(t){if(t==null)return Ei;let n={};for(let e in t)Object.hasOwn(t,e)&&(n[t[e]]=e);return n}function O(t){return ja(()=>{let n=M_(t);return T_(n),n})}function ch(t){return{type:t.type,name:t.name,factory:null,pure:t.pure!==!1,standalone:t.standalone??!0,onDestroy:t.type.prototype.ngOnDestroy||null}}function M_(t){let n={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:n,inputConfig:t.inputs||Ei,exportAs:t.exportAs||null,standalone:t.standalone??!0,selectors:t.selectors||pt,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:bN(t.inputs,n),outputs:vN(t.outputs),debugInfo:null}}function T_(t){t.features?.forEach(n=>n(t))}function Ev(t,n){return t?()=>{let e=typeof t=="function"?t():t,i=[];for(let r of e){let o=n(r);o!==null&&i.push(o)}return i}:null}function yN(t){let n=0,e=typeof t.consts=="function"?"":t.consts,i=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,e,t.vars,t.decls,t.encapsulation,t.standalone,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let o of i.join("|"))n=Math.imul(31,n)+o.charCodeAt(0)<<0;return n+=2147483648,"c"+n}var dh=new b("");function Vc(t){return Gt([{provide:dh,multi:!0,useValue:t}])}var uh=(()=>{class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,i)=>{this.resolve=e,this.reject=i});appInits=u(dh,{optional:!0})??[];injector=u(se);destroyRef=u(Re);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){if(this.destroyRef.destroyed)break;let o=Xe(this.injector,r);if(In(o))e.push(o);else if(Lc(o)){let a=new Promise((s,l)=>{let c=!1,d,m=()=>{c=!0,d?.(),d=void 0},h=o.subscribe({complete:()=>{m(),s()},error:f=>{m(),l(f)}});c||(this.destroyRef.destroyed?(h?.unsubscribe?.(),m(),s()):d=this.destroyRef.onDestroy(()=>{h?.unsubscribe?.(),m(),s()}))});e.push(a)}}let i=()=>{this.done=!0,this.resolve()};if(this.destroyRef.destroyed)e.length>0&&Promise.all(e).catch(()=>{}),this.resolve();else if(e.length===0)i();else{let r=this.destroyRef.onDestroy(()=>{this.resolve()});Promise.all(e).then(()=>{r(),this.destroyRef.destroyed||i()}).catch(o=>{r(),this.destroyRef.destroyed||this.reject(o)})}this.initialized=!0}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function mh(t){return n=>{n.controlDef={create:(e,i)=>{e?.\u0275ngControlCreate(i)},update:(e,i)=>{e?.\u0275ngControlUpdate?.(i)},passThroughInput:t}}}function _N(t){return Object.getPrototypeOf(t.prototype).constructor}function he(t){let n=_N(t.type),e=!0,i=[t];for(;n&&n!==Function.prototype&&n!==Object.prototype;){let r,o=Object.hasOwn(n,_a)?n[_a]:void 0,a=Object.hasOwn(n,wa)?n[wa]:void 0;if(Zn(t))r=o??a;else{if(o&&t.selectors&&t.selectors.length>0)throw new y(903,!1);r=o??a}if(r){if(e){i.push(r);let l=t;l.inputs=Gm(t.inputs),l.declaredInputs=Gm(t.declaredInputs),l.outputs=Gm(t.outputs);let c=r.hostBindings;c&&EN(t,c);let d=r.viewQuery,m=r.contentQueries;d&&SN(t,d),m&&CN(t,m),wN(t,r),eb(t.outputs,r.outputs);let h=r.data?.animation;if(h){let f=t.data??={};f.animation=(f.animation||[]).concat(h)}}let s=r.features;if(s)for(let l=0;l<s.length;l++){let c=s[l];c&&c.ngInherit&&c(t),c===he&&(e=!1)}}n=Object.getPrototypeOf(n)}xN(i)}function wN(t,n){for(let e in n.inputs){if(!Object.hasOwn(n.inputs,e)||Object.hasOwn(t.inputs,e))continue;let i=n.inputs[e];i!==void 0&&(t.inputs[e]=i,t.declaredInputs[e]=n.declaredInputs[e])}}function xN(t){let n=0,e=null;for(let i=t.length-1;i>=0;i--){let r=t[i];r.hostVars=n+=r.hostVars,r.hostAttrs=xo(r.hostAttrs,e=xo(e,r.hostAttrs))}}function Gm(t){return t===Ei?{}:t===pt?[]:t}function SN(t,n){let e=t.viewQuery;e?t.viewQuery=(i,r)=>{n(i,r),e(i,r)}:t.viewQuery=n}function CN(t,n){let e=t.contentQueries;e?t.contentQueries=(i,r,o)=>{n(i,r,o),e(i,r,o)}:t.contentQueries=n}function EN(t,n){let e=t.hostBindings;e?t.hostBindings=(i,r)=>{n(i,r),e(i,r)}:t.hostBindings=n}function A_(t,n,e,i,r,o,a,s){if(e.firstCreatePass){t.mergedAttrs=xo(t.mergedAttrs,t.attrs);let d=t.tView=Xf(2,t,r,o,a,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,t),d.queries=e.queries.embeddedTView(t))}s&&(t.flags|=s),po(t,!1);let l=IN(e,n,t,i);Wl()&&Yf(e,n,l,t),Co(l,n);let c=r_(l,n,l,t);n[i+Be]=c,eh(n,c),aN(c,t,n)}function DN(t,n,e,i,r,o,a,s,l,c,d){let m=e+Be,h;return n.firstCreatePass?(h=Mo(n,m,4,a||null,s||null),Sm()&&h_(n,t,h,Kt(n.consts,c),Gy),jv(n,h)):h=n.data[m],A_(h,t,n,e,i,r,o,l),Da(h)&&jy(n,t,h),c!=null&&Tc(t,h,d),h}function Pa(t,n,e,i,r,o,a,s,l,c,d){let m=e+Be,h;if(n.firstCreatePass){if(h=Mo(n,m,4,a||null,s||null),c!=null){let f=Kt(n.consts,c);h.localNames=[];for(let p=0;p<f.length;p+=2)h.localNames.push(f[p],-1)}}else h=n.data[m];return A_(h,t,n,e,i,r,o,l),c!=null&&Tc(t,h,d),h}function Nr(t,n,e,i,r,o,a,s){let l=z(),c=Oe(),d=Kt(c.consts,o);return DN(l,c,t,n,e,i,r,d,void 0,a,s),Nr}var IN=NN;function NN(t,n,e,i){return ql(!0),n[Te].createComment("")}var jc=(()=>{class t{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();var fh=new b("");var qa=new b("");function R_(){bu(t=>{let n="";throw new y(-600,n)})}var kN=10;var wt=(()=>{class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=u(Mt);afterRenderManager=u(Nc);zonelessEnabled=u(bo);rootEffectScheduler=u(Ql);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new E;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=u(wn);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(I(e=>!e))}constructor(){u(Cn,{optional:!0})}whenStable(){let e;return new Promise(i=>{e=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{e.unsubscribe()})}_injector=u(Ze);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,i){return this.bootstrapImpl(e,i)}bootstrapImpl(e,i,r=se.NULL){return this._injector.get(D).run(()=>{if(Ee(fe.BootstrapComponentStart),!this._injector.get(uh).done){let F="";throw new y(405,F)}let s=Si(e),l=this._injector.get(Er),c=new Io(s,l);this.componentTypes.push(e);let{hostElement:d,directives:m,bindings:h}=MN(i),f=d||c.selector,p=c.create(r,[],f,l.injector,m,h),x=p.location.nativeElement,C=p.injector.get(fh,null);return C?.registerApplication(x),p.onDestroy(()=>{this.detachView(p.hostView),Ta(this.components,p),C?.unregisterApplication(x)}),this._loadComponent(p),Ee(fe.BootstrapComponentEnd,p),p})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){Ee(fe.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Ic.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw Ee(fe.ChangeDetectionEnd),new y(101,!1);let e=N(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,N(e),this.afterTick.next(),Ee(fe.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(gt,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<kN;){Ee(fe.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{Ee(fe.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let i=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!i&&!Ia(r))continue;let o=i&&!this.zonelessEnabled?0:1;Jy(r,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>Ia(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let i=e;this._views.push(i),i.attachToAppRef(this)}detachView(e){let i=e;Ta(this._views,i),i.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(e),this._injector.get(qa,[]).forEach(r=>r(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[],this.tracingSnapshot?.dispose(),this.tracingSnapshot=null}}onDestroy(e){return this._destroyListeners.push(e),()=>Ta(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new y(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function MN(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function Ta(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function ge(t,n,e,i){let r=z(),o=ki();if(Qt(r,o,n)){let a=Oe(),s=yr();KD(s,r,t,n,e,i)}return ge}var Sf=class{destroy(n){}updateValue(n,e){}swap(n,e){let i=Math.min(n,e),r=Math.max(n,e),o=this.detach(r);if(r-i>1){let a=this.detach(i);this.attach(i,o),this.attach(r,a)}else this.attach(i,o)}move(n,e){this.attach(e,this.detach(n))}};function Wm(t,n,e,i,r){return t===e&&Object.is(n,i)?1:Object.is(r(t,n),r(e,i))?-1:0}function TN(t,n,e,i){let r,o,a=0,s=t.length-1,l=void 0;if(Array.isArray(n)){N(i);let c=n.length-1;for(N(null);a<=s&&a<=c;){let d=t.at(a),m=n[a],h=Wm(a,d,a,m,e);if(h!==0){h<0&&t.updateValue(a,m),a++;continue}let f=t.at(s),p=n[c],x=Wm(s,f,c,p,e);if(x!==0){x<0&&t.updateValue(s,p),s--,c--;continue}let C=e(a,d),F=e(s,f),B=e(a,m);if(Object.is(B,F)){let Le=e(c,p);Object.is(Le,C)?(t.swap(a,s),t.updateValue(s,p),c--,s--):t.move(s,a),t.updateValue(a,m),a++;continue}if(r??=new wc,o??=Iv(t,a,s,e),Cf(t,r,a,B))t.updateValue(a,m),a++,s++;else if(o.has(B))r.set(C,t.detach(a)),s--;else{let Le=t.create(a,n[a]);t.attach(a,Le),a++,s++}}for(;a<=c;)Dv(t,r,e,a,n[a]),a++}else if(n!=null){N(i);let c=n[Symbol.iterator],d=typeof c=="function"?c.call(n):null;if(N(null),d===null)throw new y(-957,!1);let m=d.next();for(;!m.done&&a<=s;){let h=t.at(a),f=m.value,p=Wm(a,h,a,f,e);if(p!==0)p<0&&t.updateValue(a,f),a++,m=d.next();else{r??=new wc,o??=Iv(t,a,s,e);let x=e(a,f);if(Cf(t,r,a,x))t.updateValue(a,f),a++,s++,m=d.next();else if(!o.has(x))t.attach(a,t.create(a,f)),a++,s++,m=d.next();else{let C=e(a,h);r.set(C,t.detach(a)),s--}}}for(;!m.done;)Dv(t,r,e,t.length,m.value),m=d.next()}for(;a<=s;)t.destroy(t.detach(s--));r?.forEach(c=>{t.destroy(c)})}function Cf(t,n,e,i){return n!==void 0&&n.has(i)?(t.attach(e,n.get(i)),n.delete(i),!0):!1}function Dv(t,n,e,i,r){if(Cf(t,n,i,e(i,r)))t.updateValue(i,r);else{let o=t.create(i,r);t.attach(i,o)}}function Iv(t,n,e,i){let r=new Set;for(let o=n;o<=e;o++)r.add(i(o,t.at(o)));return r}var wc=class{kvMap=new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return!1;let e=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(n,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(n),!0}get(n){return this.kvMap.get(n)}set(n,e){if(this.kvMap.has(n)){let i=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,e)}else this.kvMap.set(n,e)}forEach(n){for(let[e,i]of this.kvMap)if(n(i,e),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),n(i,e)}}};function le(t,n,e,i,r,o,a,s){En("NgControlFlow");let l=z(),c=Oe(),d=Kt(c.consts,o);return Pa(l,c,t,n,e,i,r,d,256,a,s),hh}function hh(t,n,e,i,r,o,a,s){return En("NgControlFlow"),AN(t,n,e,i,r,o,a,s),hh}function AN(t,n,e,i,r,o,a,s){let l=z(),c=Oe(),d=Kt(c.consts,o);Pa(l,c,t,n,e,i,r,d,512,a,s)}function ce(t,n){En("NgControlFlow");let e=z(),i=ki(),r=e[i]!==Tt?e[i]:-1,o=r!==-1?xc(e,Be+r):void 0,a=0;if(Qt(e,i,t)){let s=N(null);try{if(o!==void 0&&a_(o,a),t!==-1){let l=Be+t,c=xc(e,l),d=Nf(e[L],l),m=l_(c,d,e),h=$a(e,d,n,{dehydratedView:m});Ga(c,h,a,Eo(d,m))}}finally{N(s)}}else if(o!==void 0){let s=o_(o,a);s!==void 0&&(s[He]=n)}}var Ef=class{lContainer;$implicit;$index;constructor(n,e,i){this.lContainer=n,this.$implicit=e,this.$index=i}get $count(){return this.lContainer.length-$e}};function Fi(t,n){return n}var Df=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,e,i){this.hasEmptyBlock=n,this.trackByFn=e,this.liveCollection=i}};function Li(t,n,e,i,r,o,a,s,l,c,d,m,h){En("NgControlFlow");let f=z(),p=Oe(),x=l!==void 0,C=z(),F=s?a.bind(C[dt][He]):a,B=new Df(x,F);C[Be+t]=B,Pa(f,p,t+1,n,e,i,r,Kt(p.consts,o),256),x&&Pa(f,p,t+2,l,c,d,m,Kt(p.consts,h),512)}var If=class extends Sf{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(n,e,i){super(),this.lContainer=n,this.hostLView=e,this.templateTNode=i}get length(){return this.lContainer.length-$e}at(n){return this.getLView(n)[He].$implicit}attach(n,e){let i=e[Ii];this.needsIndexUpdate||=n!==this.length,Ga(this.lContainer,e,n,Eo(this.templateTNode,i)),RN(this.lContainer,n)}detach(n){return this.needsIndexUpdate||=n!==this.length-1,ON(this.lContainer,n),FN(this.lContainer,n)}create(n,e){let i=mc(this.lContainer,this.templateTNode.tView.ssrId);return $a(this.hostLView,this.templateTNode,new Ef(this.lContainer,e,n),{dehydratedView:i})}destroy(n){kc(n[L],n)}updateValue(n,e){this.getLView(n)[He].$implicit=e}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[He].$index=n}getLView(n){return LN(this.lContainer,n)}};function Pi(t){let n=N(null),e=ln();try{let i=z(),r=i[L],o=i[e],a=e+1,s=xc(i,a);if(o.liveCollection===void 0){let c=Nf(r,a);o.liveCollection=new If(s,i,c)}else o.liveCollection.reset();let l=o.liveCollection;if(TN(l,t,o.trackByFn,n),l.updateIndexes(),o.hasEmptyBlock){let c=ki(),d=l.length===0;if(Qt(i,c,d)){let m=e+2,h=xc(i,m);if(d){let f=Nf(r,m),p=l_(h,f,i),x=$a(i,f,void 0,{dehydratedView:p});Ga(h,x,0,Eo(f,p))}else r.firstUpdatePass&&yI(h),a_(h,0)}}}finally{N(n)}}function xc(t,n){return t[n]}function RN(t,n){if(t.length<=$e)return;let e=$e+n,i=t[e];i&&ID(i)}function ON(t,n){if(t.length<=$e)return;let e=$e+n,i=t[e];i&&DD(i)}function FN(t,n){return Fa(t,n)}function LN(t,n){return o_(t,n)}function Nf(t,n){return Pl(t,n)}function ve(t,n,e){let i=z(),r=ki();if(Qt(i,r,n)){let o=Oe(),a=yr();By(a,i,t,n,i[Te],e)}return ve}function kf(t,n,e,i,r){th(n,t,e,r?"class":"style",i)}function _(t,n,e,i){let r=z(),o=r[L],a=t+Be,s=o.firstCreatePass?g_(a,r,2,n,Gy,Sm(),e,i):o.data[a];if(qn(s)){let l=r[sn].tracingService;if(l&&l.componentCreate){let c=o.data[s.directiveStart+s.componentOffset];return l.componentCreate(u_(c),()=>(Nv(t,n,r,s,i),_),c.type)}}return Nv(t,n,r,s,i),_}function Nv(t,n,e,i,r){if(Wy(i,e,t,n,O_),Da(i)){let o=e[L];jy(o,e,i),uy(o,i,e)}r!=null&&Tc(e,i)}function w(){let t=Oe(),n=Je(),e=qy(n);return t.firstCreatePass&&b_(t,e),Em(e)&&Dm(),xm(),e.classesWithoutHost!=null&&fE(e)&&kf(t,e,z(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&hE(e)&&kf(t,e,z(),e.stylesWithoutHost,!1),w}function Ne(t,n,e,i){return _(t,n,e,i),w(),Ne}function rt(t,n,e,i){let r=z(),o=r[L],a=t+Be,s=o.firstCreatePass?HI(a,o,2,n,e,i):o.data[a];return Wy(s,r,t,n,O_),i!=null&&Tc(r,s),rt}function ot(){let t=Je(),n=qy(t);return Em(n)&&Dm(),xm(),ot}function At(t,n,e,i){return rt(t,n,e,i),ot(),At}var O_=(t,n,e,i,r)=>(ql(!0),yy(n[Te],i,Rm()));function Vt(){return z()}function Vi(t,n,e){let i=z(),r=ki();if(Qt(i,r,n)){let o=Oe(),a=yr();zy(a,i,t,n,i[Te],e)}return Vi}function ee(t,n,e){let i=z(),r=Oe(),o=Je();return F_(r,i,i[Te],o,t,n,e),ee}function Za(t,n,e){let i=z(),r=Oe(),o=Je();return(o.type&3||e)&&m_(o,r,i,e,i[Te],t,n,wo(o,i,n)),Za}function F_(t,n,e,i,r,o,a){let s=!0,l=null;if((i.type&3||a)&&(l??=wo(i,n,o),m_(i,t,n,a,e,r,o,l)&&(s=!1)),s){let c=i.outputs?.[r],d=i.hostDirectiveOutputs?.[r];if(d&&d.length)for(let m=0;m<d.length;m+=2){let h=d[m],f=d[m+1];l??=wo(i,n,o),hc(i,n,h,f,r,l)}if(c&&c.length)for(let m of c)l??=wo(i,n,o),hc(i,n,m,r,r,l)}}function De(t=1){return Pb(t)}function PN(t,n){let e=null,i=pD(t);for(let r=0;r<n.length;r++){let o=n[r];if(o==="*"){e=r;continue}if(i===null?Iy(t,o,!0):vD(i,o))return r}return e}function ke(t){let n=z()[dt][it];if(!n.projection){let e=t?t.length:1,i=n.projection=lb(e,null),r=i.slice(),o=n.child;for(;o!==null;){if(o.type!==128){let a=t?PN(o,t):0;a!==null&&(r[a]?r[a].projectionNext=o:i[a]=o,r[a]=o)}o=o.next}}}function P(t,n=0,e,i,r,o){let a=z(),s=Oe(),l=i?t+1:null;l!==null&&Pa(a,s,l,i,r,o,null,e);let c=Mo(s,Be+t,16,null,e||null);c.projection===null&&(c.projection=n),km();let m=!a[Ii]||Cm();a[dt][it].projection[c.projection]===null&&l!==null?VN(a,s,l):m&&!Ec(c)&&PD(s,a,c)}function VN(t,n,e){let i=Be+e,r=n.data[i],o=t[i],a=mc(o,r.tView.ssrId),s=$a(t,r,void 0,{dehydratedView:a});Ga(o,s,0,Eo(r,a))}function xt(t,n,e,i){return E_(t,n,e,i),xt}function et(t,n,e){return C_(t,n,e),et}function q(t){let n=z(),e=Oe(),i=Hl();Na(i+1);let r=ah(e,i);if(t.dirty&&vb(n)===((r.metadata.flags&2)===2)){if(r.matches===null)t.reset([]);else{let o=I_(n,i);t.reset(o,Qv),t.notifyOnChanges()}return!0}return!1}function Z(){return oh(z(),Hl())}function Bc(t,n,e,i,r){return k_(n,E_(t,e,i,r)),Bc}function zc(t,n,e,i){return k_(t,C_(n,e,i)),zc}function Uc(t=1){Na(Hl()+t)}function jt(t){let n=Db();return gm(n,Be+t)}function nc(t,n){return t<<17|n<<2}function Dr(t){return t>>17&32767}function jN(t){return(t&2)==2}function BN(t,n){return t&131071|n<<17}function Mf(t){return t|2}function No(t){return(t&131068)>>2}function qm(t,n){return t&-131069|n<<2}function zN(t){return(t&1)===1}function Tf(t){return t|1}function UN(t,n,e,i,r,o){let a=o?n.classBindings:n.styleBindings,s=Dr(a),l=No(a);t[i]=e;let c=!1,d;if(Array.isArray(e)){let m=e;d=m[1],(d===null||lo(m,d)>0)&&(c=!0)}else d=e;if(r)if(l!==0){let h=Dr(t[s+1]);t[i+1]=nc(h,s),h!==0&&(t[h+1]=qm(t[h+1],i)),t[s+1]=BN(t[s+1],i)}else t[i+1]=nc(s,0),s!==0&&(t[s+1]=qm(t[s+1],i)),s=i;else t[i+1]=nc(l,0),s===0?s=i:t[l+1]=qm(t[l+1],i),l=i;c&&(t[i+1]=Mf(t[i+1])),kv(t,d,i,!0),kv(t,d,i,!1),HN(n,d,t,i,o),a=nc(s,l),o?n.classBindings=a:n.styleBindings=a}function HN(t,n,e,i,r){let o=r?t.residualClasses:t.residualStyles;o!=null&&typeof n=="string"&&lo(o,n)>=0&&(e[i+1]=Tf(e[i+1]))}function kv(t,n,e,i){let r=t[e+1],o=n===null,a=i?Dr(r):No(r),s=!1;for(;a!==0&&(s===!1||o);){let l=t[a],c=t[a+1];$N(l,n)&&(s=!0,t[a+1]=i?Tf(c):Mf(c)),a=i?Dr(c):No(c)}s&&(t[e+1]=i?Mf(r):Tf(r))}function $N(t,n){return t===null||n==null||(Array.isArray(t)?t[1]:t)===n?!0:Array.isArray(t)&&typeof n=="string"?lo(t,n)>=0:!1}var un={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function GN(t){return t.substring(un.key,un.keyEnd)}function WN(t){return qN(t),L_(t,P_(t,0,un.textEnd))}function L_(t,n){let e=un.textEnd;return e===n?-1:(n=un.keyEnd=ZN(t,un.key=n,e),P_(t,n,e))}function qN(t){un.key=0,un.keyEnd=0,un.value=0,un.valueEnd=0,un.textEnd=t.length}function P_(t,n,e){for(;n<e&&t.charCodeAt(n)<=32;)n++;return n}function ZN(t,n,e){for(;n<e&&t.charCodeAt(n)>32;)n++;return n}function Jn(t,n,e){return V_(t,n,e,!1),Jn}function V(t,n){return V_(t,n,null,!0),V}function ei(t){YN(nk,KN,t,!0)}function KN(t,n){for(let e=WN(n);e>=0;e=L_(n,e))Rl(t,GN(n),!0)}function V_(t,n,e,i){let r=z(),o=Oe(),a=zl(2);if(o.firstUpdatePass&&B_(o,t,a,i),n!==Tt&&Qt(r,a,n)){let s=o.data[ln()];z_(o,s,r,r[Te],t,r[a+1]=rk(n,e),i,a)}}function YN(t,n,e,i){let r=Oe(),o=zl(2);r.firstUpdatePass&&B_(r,null,o,i);let a=z();if(e!==Tt&&Qt(a,o,e)){let s=r.data[ln()];if(U_(s,i)&&!j_(r,o)){let l=i?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(e=Il(l,e||"")),kf(r,s,a,e,i)}else ik(r,s,a,a[Te],a[o+1],a[o+1]=tk(t,n,e),i,o)}}function j_(t,n){return n>=t.expandoStartIndex}function B_(t,n,e,i){let r=t.data;if(r[e+1]===null){let o=r[ln()],a=j_(t,e);U_(o,i)&&n===null&&!a&&(n=!1),n=QN(r,o,n,i),UN(r,o,n,e,a,i)}}function QN(t,n,e,i){let r=Rb(t),o=i?n.residualClasses:n.residualStyles;if(r===null)(i?n.classBindings:n.styleBindings)===0&&(e=Zm(null,t,n,e,i),e=Va(e,n.attrs,i),o=null);else{let a=n.directiveStylingLast;if(a===-1||t[a]!==r)if(e=Zm(r,t,n,e,i),o===null){let l=XN(t,n,i);l!==void 0&&Array.isArray(l)&&(l=Zm(null,t,n,l[1],i),l=Va(l,n.attrs,i),JN(t,n,i,l))}else o=ek(t,n,i)}return o!==void 0&&(i?n.residualClasses=o:n.residualStyles=o),e}function XN(t,n,e){let i=e?n.classBindings:n.styleBindings;if(No(i)!==0)return t[Dr(i)]}function JN(t,n,e,i){let r=e?n.classBindings:n.styleBindings;t[Dr(r)]=i}function ek(t,n,e){let i,r=n.directiveEnd;for(let o=1+n.directiveStylingLast;o<r;o++){let a=t[o].hostAttrs;i=Va(i,a,e)}return Va(i,n.attrs,e)}function Zm(t,n,e,i,r){let o=null,a=e.directiveEnd,s=e.directiveStylingLast;for(s===-1?s=e.directiveStart:s++;s<a&&(o=n[s],i=Va(i,o.hostAttrs,r),o!==t);)s++;return t!==null&&(e.directiveStylingLast=s),i}function Va(t,n,e){let i=e?1:2,r=-1;if(n!==null)for(let o=0;o<n.length;o++){let a=n[o];typeof a=="number"?r=a:r===i&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),Rl(t,a,e?!0:n[++o]))}return t===void 0?null:t}function tk(t,n,e){if(e==null||e==="")return pt;let i=[],r=Pt(e);if(Array.isArray(r))for(let o=0;o<r.length;o++)t(i,r[o],!0);else if(r instanceof Set)for(let o of r)t(i,o,!0);else if(typeof r=="object")for(let o in r)Object.hasOwn(r,o)&&t(i,o,r[o]);else typeof r=="string"&&n(i,r);return i}function nk(t,n,e){let i=String(n);i!==""&&!i.includes(" ")&&Rl(t,i,e)}function ik(t,n,e,i,r,o,a,s){r===Tt&&(r=pt);let l=0,c=0,d=0<r.length?r[0]:null,m=0<o.length?o[0]:null;for(;d!==null||m!==null;){let h=l<r.length?r[l+1]:void 0,f=c<o.length?o[c+1]:void 0,p=null,x;d===m?(l+=2,c+=2,h!==f&&(p=m,x=f)):m===null||d!==null&&d<m?(l+=2,p=d):(c+=2,p=m,x=f),p!==null&&z_(t,n,e,i,p,x,a,s),d=l<r.length?r[l]:null,m=c<o.length?o[c]:null}}function z_(t,n,e,i,r,o,a,s){if(!(n.type&3))return;let l=t.data,c=l[s+1],d=zN(c)?Mv(l,n,e,r,No(c),a):void 0;if(!Sc(d)){Sc(o)||jN(c)&&(o=Mv(l,null,e,r,s,a));let m=pm(ln(),e);jD(i,a,m,r,o)}}function Mv(t,n,e,i,r,o){let a=n===null,s;for(;r>0;){let l=t[r],c=Array.isArray(l),d=c?l[1]:l,m=d===null,h=e[r+1];h===Tt&&(h=m?pt:void 0);let f=m?Ol(h,i):d===i?h:void 0;if(c&&!Sc(f)&&(f=Ol(l,i)),Sc(f)&&(s=f,a))return s;let p=t[r+1];r=a?Dr(p):No(p)}if(n!==null){let l=o?n.residualClasses:n.residualStyles;l!=null&&(s=Ol(l,i))}return s}function Sc(t){return t!==void 0}function rk(t,n){return t==null||t===""||(typeof n=="string"?t=Pt(t)+n:typeof t=="object"&&(t=va(Pt(t)))),t}function U_(t,n){return(t.flags&(n?8:16))!==0}function de(t,n=""){let e=z(),i=Oe(),r=t+Be,o=i.firstCreatePass?Mo(i,r,1,n,null):i.data[r],a=ok(i,e,o,n);e[r]=a,Wl()&&Yf(i,e,a,o),po(o,!1)}var ok=(t,n,e,i)=>(ql(!0),eD(n[Te],i));function ak(t,n,e,i=""){return Qt(t,ki(),e)?n+so(e)+i:Tt}function sk(t,n,e,i,r,o=""){let a=Nb(),s=EI(t,a,e,r);return zl(2),s?n+so(e)+i+so(r)+o:Tt}function Rt(t){return Ka("",t),Rt}function Ka(t,n,e){let i=z(),r=ak(i,t,n,e);return r!==Tt&&H_(i,ln(),r),Ka}function To(t,n,e,i,r){let o=z(),a=sk(o,t,n,e,i,r);return a!==Tt&&H_(o,ln(),a),To}function H_(t,n,e){let i=pm(n,t);tD(t[Te],i,e)}function Hc(t,n,e){Xl(n)&&(n=n());let i=z(),r=ki();if(Qt(i,r,n)){let o=Oe(),a=yr();By(a,i,t,n,i[Te],e)}return Hc}function ph(t,n){let e=Xl(t);return e&&t.set(n),e}function $c(t,n){let e=z(),i=Oe(),r=Je();return F_(i,e,e[Te],r,t,n),$c}function Tv(t,n,e){let i=Oe();i.firstCreatePass&&$_(n,i.data,i.blueprint,Zn(t),e)}function $_(t,n,e,i,r){if(t=ct(t),Array.isArray(t))for(let o=0;o<t.length;o++)$_(t[o],n,e,i,r);else{let o=Oe(),a=z(),s=Je(),l=dr(t)?t:ct(t.provide),c=dm(t),d=s.providerIndexes&1048575,m=s.directiveStart,h=s.providerIndexes>>20;if(dr(t)||!t.multi){let f=new Sr(c,r,ue,null),p=Ym(l,n,r?d:d+h,m);p===-1?(Jm(uc(s,a),o,l),Km(o,t,n.length),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(f),a.push(f)):(e[p]=f,a[p]=f)}else{let f=Ym(l,n,d+h,m),p=Ym(l,n,d,d+h),x=f>=0&&e[f],C=p>=0&&e[p];if(r&&!C||!r&&!x){Jm(uc(s,a),o,l);let F=dk(r?ck:lk,e.length,r,i,c,t);!r&&C&&(e[p].providerFactory=F),Km(o,t,n.length,0),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(F),a.push(F)}else{let F=G_(e[r?p:f],c,!r&&i);Km(o,t,f>-1?f:p,F)}!r&&i&&C&&e[p].componentProviders++}}}function Km(t,n,e,i){let r=dr(n),o=fb(n);if(r||o){let l=(o?ct(n.useClass):n).prototype.ngOnDestroy;if(l){let c=t.destroyHooks||(t.destroyHooks=[]);if(!r&&n.multi){let d=c.indexOf(e);d===-1?c.push(e,[i,l]):c[d+1].push(i,l)}else c.push(e,l)}}}function G_(t,n,e){return e&&t.componentProviders++,t.multi.push(n)-1}function Ym(t,n,e,i){for(let r=e;r<i;r++)if(n[r]===t)return r;return-1}function lk(t,n,e,i,r){return Af(this.multi,[])}function ck(t,n,e,i,r){let o=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=Aa(i,i[L],this.providerFactory.index,r);a=l.slice(0,s),Af(o,a);for(let c=s;c<l.length;c++)a.push(l[c])}else a=[],Af(o,a);return a}function Af(t,n){for(let e=0;e<t.length;e++){let i=t[e];n.push(i())}return n}function dk(t,n,e,i,r,o){let a=new Sr(t,e,ue,null);return a.multi=[],a.index=n,a.componentProviders=0,G_(a,r,i&&!e),a}function Ae(t,n){return e=>{e.providersResolver=(i,r)=>Tv(i,r?r(t):t,!1),n&&(e.viewProvidersResolver=(i,r)=>Tv(i,r?r(n):n,!0))}}function uk(t,n){let e=t[n];return e===Tt?void 0:e}function mk(t,n,e,i,r,o){let a=n+e;return Qt(t,a,r)?CI(t,a+1,o?i.call(o,r):i(r)):uk(t,a+1)}function ti(t,n){let e=Oe(),i,r=t+Be;e.firstCreatePass?(i=fk(n,e.pipeRegistry),e.data[r]=i,i.onDestroy&&(e.destroyHooks??=[]).push(r,i.onDestroy)):i=e.data[r];let o=i.factory||(i.factory=wi(i.type,!0)),a,s=yt(ue);try{let l=dc(!1),c=o();return dc(l),bm(e,z(),r,c),c}finally{yt(s)}}function fk(t,n){if(n)for(let e=n.length-1;e>=0;e--){let i=n[e];if(t===i.name)return i}}function ni(t,n,e){let i=t+Be,r=z(),o=gm(r,i);return hk(r,i)?mk(r,Ib(),n,o.transform,e,o):o.transform(e)}function hk(t,n){return t[L].data[n].pure}function Gc(t,n){return Ac(t,n)}var W_=(()=>{class t{applicationErrorHandler=u(Mt);appRef=u(wt);taskService=u(wn);ngZone=u(D);zonelessEnabled=u(bo);tracing=u(Cn,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new we;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(u(Yl,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.dirtyFlags!==0&&!this.appRef.destroyed&&(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null),!this.shouldScheduleTick())return;let i=this.useMicrotaskScheduler?Bb:Lm;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>i(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>i(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let e=Zone.current;for(;e;){if(e===this.innerNgZone)return!0;e=e.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.appRef.tracingSnapshot?.dispose(),this.appRef.tracingSnapshot=null,this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){this.applicationErrorHandler(i)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function q_(){return[{provide:on,useExisting:W_},{provide:D,useClass:ba},{provide:bo,useValue:!0}]}var gh=(()=>{class t{compileModuleSync(e){return new _c(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function bt(t,n){return ia(t,n?.equal)}function Q(t){return _g(t)}var pk=t=>t;function Wc(t,n){if(typeof t=="function"){let e=xu(t,pk,n?.equal);return Z_(e,void 0,n?.set)}else{let e=xu(t.source,t.computation,t.equal);return Z_(e,void 0,t.set)}}function Z_(t,n,e){let i=t[We],r=t;if(e!==void 0){let o=a=>Su(i,a);r.set=a=>e(a,o),r.update=a=>e(a(Q(t)),o)}else r.set=o=>Su(i,o),r.update=o=>yg(i,o);return r.asReadonly=Zl.bind(t),r}function tw(t,n){let e=Object.create(Fv);e.value=t,e.transformFn=n?.transform;function i(){if(On(e),e.value===Cc){let r=null;throw new y(-950,r)}return e.value}return i[We]=e,i}var Nn=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>Ba(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function wh(t){return Ak(t)?t.default:t}function Ak(t){return t&&typeof t=="object"&&"default"in t}function K_(t,n){return tw(t,n)}function Rk(t){return tw(Cc,t)}var ji=(K_.required=Rk,K_);function Y_(t,n){return sh(n)}function Ok(t,n){return lh(n)}var Ya=(Y_.required=Ok,Y_);function Q_(t,n){return sh(n)}function Fk(t,n){return lh(n)}var nw=(Q_.required=Fk,Q_);var Lk=1e4;var i5=Lk-1e3;var Ge=(()=>{class t{static __NG_ELEMENT_ID__=Pk}return t})();function Pk(t){return Vk(Je(),z(),(t&16)===16)}function Vk(t,n,e){if(qn(t)&&!e){let i=Zt(t.index,n);return new Ri(i,i)}else if(t.type&175){let i=n[dt];return new Ri(i,n)}return null}var jk=(()=>{class t{zone=u(D);changeDetectionScheduler=u(on);applicationRef=u(wt);applicationErrorHandler=u(Mt);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.applicationRef._runningTick||this.zone.run(()=>{try{this.applicationRef.dirtyFlags|=1,this.applicationRef._tick()}catch(e){this.applicationErrorHandler(e)}})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),Bk=new b("",{factory:()=>!1});function zk({ngZoneFactory:t,scheduleInRootZone:n}){return t??=()=>new D(U(g({},rw()),{scheduleInRootZone:n})),[{provide:bo,useValue:!1},{provide:D,useFactory:t},{provide:Di,multi:!0,useFactory:()=>{let e=u(jk,{optional:!0});return()=>e.initialize()}},{provide:Di,multi:!0,useFactory:()=>{let e=u(Uk);return()=>{e.initialize()}}},{provide:Yl,useValue:n??Fm}]}function iw(t){let n=t?.scheduleInRootZone,e=zk({ngZoneFactory:()=>{let i=rw(t);return i.scheduleInRootZone=n,i.shouldCoalesceEventChangeDetection&&En("NgZone_CoalesceEvent"),new D(i)},scheduleInRootZone:n});return Gt([{provide:Bk,useValue:!0},e])}function rw(t){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:t?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:t?.runCoalescing??!1}}var Uk=(()=>{class t{subscription=new we;initialized=!1;zone=u(D);pendingTasks=u(wn);initialize(){if(this.initialized)return;this.initialized=!0;let e=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(e=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{D.assertNotInAngularZone(),queueMicrotask(()=>{e!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(e),e=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{D.assertInAngularZone(),e??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var vh=new b(""),Hk=new b("");function qc(t){return!t.moduleRef}function $k(t){let n=qc(t)?t.r3Injector:t.moduleRef.injector,e=n.get(D);return e.run(()=>{qc(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let i=n.get(Mt),r;if(e.runOutsideAngular(()=>{r=e.onError.subscribe({next:i})}),qc(t)){let a=()=>n.destroy(),s=t.platformInjector.get(vh);s.add(a),n.onDestroy(()=>{r.unsubscribe(),s.delete(a)})}else{let a=()=>t.moduleRef.destroy(),s=t.platformInjector.get(vh);s.add(a),t.moduleRef.onDestroy(()=>{Ta(t.allPlatformModules,t.moduleRef),r.unsubscribe(),s.delete(a)})}let o=(a,s)=>{if(!n.destroyed){if(!n.get(Hk,!0)){s?.();return}a()}};return Wk(i,e,n,()=>{let a=n.get(wn),s=a.add(),l=n.get(uh);if(qc(t)){let c=n.get(wt);return l.runInitializers(),l.donePromise.then(()=>(o(()=>{t.rootComponent!==void 0&&c.bootstrap(t.rootComponent)}),c)).finally(()=>{a.remove(s)})}return l.runInitializers(),l.donePromise.then(()=>(o(()=>Gk?.(t.moduleRef,t.allPlatformModules),()=>t.allPlatformModules.push(t.moduleRef)),t.moduleRef)).finally(()=>{a.remove(s)})})})}var Gk;function Wk(t,n,e,i){try{let r=i();return In(r)?r.catch(o=>{throw e.destroyed||n.runOutsideAngular(()=>t(o)),o}):r}catch(r){throw e.destroyed||n.runOutsideAngular(()=>t(r)),r}}var Zc=null;function qk(t=[],n){return se.create({name:n,providers:[{provide:Sa,useValue:"platform"},{provide:vh,useValue:new Set([()=>Zc=null])},...t]})}function Zk(t=[]){if(Zc)return Zc;let n=qk(t);return Zc=n,R_(),Kk(n),n}function Kk(t){let n=t.get(Kl,null);Xe(t,()=>{n?.forEach(e=>e())})}function ow(t){let{rootComponent:n,appProviders:e,platformProviders:i,platformRef:r}=t;Ee(fe.BootstrapApplicationStart);try{let o=r?.injector??Zk(i),a=[q_(),Gb,...e||[]],s=new La({providers:a,parent:o,debugName:"",runEnvironmentInitializers:!1});if(r?.destroyed){let l=s.injector.get(wt);return s.injector.destroy(),Promise.resolve(l)}return $k({r3Injector:s.injector,platformInjector:o,rootComponent:n})}catch(o){return Promise.reject(o)}finally{Ee(fe.BootstrapApplicationEnd)}}function ae(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}function Kc(t,n=NaN){return!isNaN(parseFloat(t))&&!isNaN(Number(t))?Number(t):n}var bh=Symbol("NOT_SET"),aw=new Set,Yk=U(g({},Kr),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:bh,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(t){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==bh&&!qr(this))return this.signal;try{for(let r of this.cleanup??aw)r()}finally{this.cleanup?.clear()}let n=[];t!==void 0&&n.push(t),n.push(this.registerCleanupFn);let e=Fn(this),i;try{i=this.userFn.apply(null,n)}finally{pi(this,e)}return(this.value===bh||!this.equal(this.value,i))&&(this.value=i,this.version++),this.signal}}),yh=class extends Ra{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,e,i,r,o,a=null,s){super(n,[void 0,void 0,void 0,void 0],i,!1,o.get(Re),a),this.scheduler=r;for(let l of qf){let c=e[l];if(c===void 0)continue;let d=Object.create(Yk);d.sequence=this,d.phase=l,d.userFn=c,d.dirty=!0,d.signal=()=>(On(d),d.value),d.signal[We]=d,d.registerCleanupFn=m=>(d.cleanup??=new Set).add(m),this.nodes[l]=d,this.hooks[l]=m=>d.phaseFn(m)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let e of n.cleanup??aw)e()}finally{gi(n)}}};function xh(t,n){let e=n?.injector??u(se),i=e.get(on),r=e.get(Nc),o=e.get(Cn,null,{optional:!0});r.impl??=e.get(Zf);let a=t;typeof a=="function"&&(a={mixedReadWrite:t});let s=e.get(go,null,{optional:!0}),l=new yh(r.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,i,e,o?.snapshot(null),void 0);return r.impl.register(l),l}function sw(t,n){let e=Si(t),i=n.elementInjector||co(),o=new Io(e).create(i,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings);return n.onError&&(o.hostView._lView[fo]=n.onError),o}function lw(){return!1}var cw=null;function Xt(){return cw}function Sh(t){cw??=t}var Qa=class{},kr=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:()=>u(dw),providedIn:"platform"})}return t})();var dw=(()=>{class t extends kr{_location;_history;_doc=u(ne);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Xt().getBaseHref(this._doc)}onPopState(e){let i=Xt().getGlobalEventTarget(this._doc,"window");return i.addEventListener("popstate",e,!1),()=>i.removeEventListener("popstate",e)}onHashChange(e){let i=Xt().getGlobalEventTarget(this._doc,"window");return i.addEventListener("hashchange",e,!1),()=>i.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,i,r){this._history.pushState(e,i,r)}replaceState(e,i,r){(r===""?this.href:new URL(r,this._doc.baseURI).href)===this.href?this._history.replaceState(e,i):this._history.replaceState(e,i,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:()=>new t,providedIn:"platform"})}return t})();function fw(t,n){return t?n?t.endsWith("/")?n.startsWith("/")?t+n.slice(1):t+n:n.startsWith("/")?t+n:`${t}/${n}`:t:n}function uw(t){let n=t.search(/#|\?|$/);return t[n-1]==="/"?t.slice(0,n-1)+t.slice(n):t}function Bi(t){return t&&t[0]!=="?"?`?${t}`:t}var Ao=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:()=>u(hw),providedIn:"root"})}return t})(),Qk=new b(""),hw=(()=>{class t extends Ao{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,this._baseHref=i??this._platformLocation.getBaseHrefFromDOM()??u(ne).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return fw(this._baseHref,e)}path(e=!1){let i=this._platformLocation.pathname+Bi(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${i}${r}`:i}pushState(e,i,r,o){let a=this.prepareExternalUrl(r+Bi(o));this._platformLocation.pushState(e,i,a)}replaceState(e,i,r,o){let a=this.prepareExternalUrl(r+Bi(o));this._platformLocation.replaceState(e,i,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(i){return new(i||t)(T(kr),T(Qk,8))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Mr=(()=>{class t{_subject=new E;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let i=this._locationStrategy.getBaseHref();this._basePath=eM(uw(mw(i))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,i=""){return this.path()==this.normalize(e+Bi(i))}normalize(e){return t.stripTrailingSlash(Jk(this._basePath,mw(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,i="",r=null){this._locationStrategy.pushState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Bi(i)),r)}replaceState(e,i="",r=null){this._locationStrategy.replaceState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Bi(i)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(i=>{this._notifyUrlChangeListeners(i.url,i.state)}),()=>{let i=this._urlChangeListeners.indexOf(e);i>-1&&this._urlChangeListeners.splice(i,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",i){this._urlChangeListeners.forEach(r=>r(e,i))}subscribe(e,i,r){return this._subject.subscribe({next:e,error:i??void 0,complete:r??void 0})}static normalizeQueryParams=Bi;static joinWithSlash=fw;static stripTrailingSlash=uw;static \u0275fac=function(i){return new(i||t)(T(Ao))};static \u0275prov=G({token:t,factory:()=>Xk(),providedIn:"root"})}return t})();function Xk(){return new Mr(T(Ao))}function Jk(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function mw(t){return t.replace(/\/index\.html$/,"")}function eM(t){if(new RegExp("^(https?:)?//").test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var Dh=(()=>{class t{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=u(se);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let i=this._viewContainerRef;if(this._viewRef&&i.remove(i.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=i.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,i,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,i,r):!1,get:(e,i,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,i,r)}})}static \u0275fac=function(i){return new(i||t)(ue(Oi))};static \u0275dir=O({type:t,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Ke]})}return t})();function tM(t,n){return new y(2100,!1)}var Ch=class{createSubscription(n,e,i){return Q(()=>n.subscribe({next:e,error:i}))}dispose(n){Q(()=>n.unsubscribe())}},Eh=class{createSubscription(n,e,i){return n.then(r=>e?.(r),r=>i?.(r)),{unsubscribe:()=>{e=null,i=null}}}dispose(n){n.unsubscribe()}},nM=new Eh,iM=new Ch,Xa=(()=>{class t{_ref;_latestValue=null;markForCheckOnValueUpdate=!0;_subscription=null;_obj=null;_strategy=null;applicationErrorHandler=u(Mt);constructor(e){this._ref=e}ngOnDestroy(){this._subscription&&this._dispose(),this._ref=null}transform(e){if(!this._obj){if(e)try{this.markForCheckOnValueUpdate=!1,this._subscribe(e)}finally{this.markForCheckOnValueUpdate=!0}return this._latestValue}return e!==this._obj?(this._dispose(),this.transform(e)):this._latestValue}_subscribe(e){this._obj=e,this._strategy=this._selectStrategy(e),this._subscription=this._strategy.createSubscription(e,i=>this._updateLatestValue(e,i),i=>this.applicationErrorHandler(i))}_selectStrategy(e){if(In(e))return nM;if(Lc(e))return iM;throw tM(t,e)}_dispose(){this._strategy.dispose(this._subscription),this._latestValue=null,this._subscription=null,this._obj=null}_updateLatestValue(e,i){e===this._obj&&(this._latestValue=i,this.markForCheckOnValueUpdate&&this._ref?.markForCheck())}static \u0275fac=function(i){return new(i||t)(ue(Ge,16))};static \u0275pipe=ch({name:"async",type:t,pure:!1})}return t})();function Ja(t,n){n=encodeURIComponent(n);for(let e of t.split(";")){let i=e.indexOf("="),[r,o]=i==-1?[e,""]:[e.slice(0,i),e.slice(i+1)];if(r.trim()!==n)continue;let a=o;try{a=decodeURIComponent(o)}catch(s){}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var Ih="browser";function pw(t){return t===Ih}var es=class{_doc;constructor(n){this._doc=n}manager},Yc=(()=>{class t extends es{constructor(e){super(e)}supports(e){return!0}addEventListener(e,i,r,o){return e.addEventListener(i,r,o),()=>this.removeEventListener(e,i,r,o)}removeEventListener(e,i,r,o){return e.removeEventListener(i,r,o)}static \u0275fac=function(i){return new(i||t)(T(ne))};static \u0275prov=G({token:t,factory:t.\u0275fac})}return t})(),Jc=new b(""),Th=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,i){this._zone=i,e.forEach(a=>{a.manager=this});let r=e.filter(a=>!(a instanceof Yc));this._plugins=r.slice().reverse();let o=e.find(a=>a instanceof Yc);o&&this._plugins.push(o)}addEventListener(e,i,r,o){return this._findPluginFor(i).addEventListener(e,i,r,o)}getZone(){return this._zone}_findPluginFor(e){let i=this._eventNameToPlugin.get(e);if(i)return i;if(i=this._plugins.find(o=>o.supports(e)),!i)throw new y(-5101,!1);return this._eventNameToPlugin.set(e,i),i}static \u0275fac=function(i){return new(i||t)(T(Jc),T(D))};static \u0275prov=G({token:t,factory:t.\u0275fac})}return t})(),Nh="ng-app-id";function gw(t){for(let n of t)n.remove()}function bw(t,n){let e=n.createElement("style");return e.textContent=t,e}function cM(t,n,e,i){let r=t.head?.querySelectorAll(`style[${Nh}="${n}"],link[${Nh}="${n}"]`);if(!r||r.length===0)return!1;for(let o of r)o.removeAttribute(Nh),o instanceof HTMLLinkElement?i.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Mh(t,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",t),e}var Ah=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,i,r,o={}){this.doc=e,this.appId=i,this.nonce=r,cM(e,i,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,i){for(let r of e)this.addUsage(r,this.inline,bw);i?.forEach(r=>this.addUsage(r,this.external,Mh))}removeStyles(e,i){for(let r of e)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,i,r){let o=i.get(e);o?o.usage++:i.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,r(e,this.doc)))})}removeUsage(e,i){let r=i.get(e);r&&(r.usage--,r.usage<=0&&(gw(r.elements),i.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])gw(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(e,bw(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(e,Mh(i,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let i of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of i.elements)o.parentNode===e?o.remove():r.push(o);i.elements=r}}addElement(e,i){return this.nonce&&i.setAttribute("nonce",this.nonce),e.appendChild(i)}static \u0275fac=function(i){return new(i||t)(T(ne),T(_r),T(Ti,8),T(wr))};static \u0275prov=G({token:t,factory:t.\u0275fac})}return t})(),kh={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Rh=/%COMP%/g;var yw="%COMP%",dM=`_nghost-${yw}`,uM=`_ngcontent-${yw}`,mM=!0,fM=new b("",{factory:()=>mM}),hM=new b("");function pM(t){return uM.replace(Rh,t)}function gM(t){return dM.replace(Rh,t)}function _w(t,n){return n.map(e=>e.replace(Rh,t))}var Oh=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,i,r,o,a,s,l=null,c=null,d=null){this.eventManager=e,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=d??"",this.defaultRenderer=new ts(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,i){if(!e||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,i);return r instanceof Xc?r.applyToHost(e):r instanceof ns&&r.applyStyles(),r}getOrCreateRenderer(e,i){let r=this.rendererByCompId,o=r.get(i.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,m=this.tracingService;switch(i.encapsulation){case mn.Emulated:o=new Xc(l,c,i,this.appId,d,a,s,m,this.cssVarNamespace);break;case mn.ShadowDom:return new Qc(l,e,i,a,s,this.nonce,m,this.cssVarNamespace,c);case mn.ExperimentalIsolatedShadowDom:return new Qc(l,e,i,a,s,this.nonce,m,this.cssVarNamespace);default:o=new ns(l,c,i,d,a,s,m,this.cssVarNamespace);break}r.set(i.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(i){return new(i||t)(T(Th),T(Ir),T(_r),T(fM),T(ne),T(D),T(Ti),T(Cn,8),T(hM,8))};static \u0275prov=G({token:t,factory:t.\u0275fac})}return t})(),ts=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,i,r,o=""){this.eventManager=n,this.doc=e,this.ngZone=i,this.tracingService=r,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(kh[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(vw(n)?n.content:n).appendChild(e)}insertBefore(n,e,i){if(n){let r=vw(n)?n.content:n;try{r.insertBefore(e,i)}catch(o){throw i!=null&&i.parentNode!==r?new y(-5106,!1):o}}}removeChild(n,e){e.remove()}selectRootElement(n,e){let i=typeof n=="string"?this.doc.querySelector(n):n;if(!i)throw new y(-5104,!1);return e||(i.textContent=""),i}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,i,r){if(r){e=r+":"+e;let o=kh[r];o?n.setAttributeNS(o,e,i):n.setAttribute(e,i)}else n.setAttribute(e,i)}removeAttribute(n,e,i){if(i){let r=kh[i];r?n.removeAttributeNS(r,e):n.removeAttribute(`${i}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,i,r){let o=e.startsWith("--");o&&(e=e.replace("%NS%",this.cssVarNamespace)),o||r&(Sn.DashCase|Sn.Important)?n.style.setProperty(e,i,r&Sn.Important?"important":""):n.style[e]=i}removeStyle(n,e,i){let r=e.startsWith("--");r&&(e=e.replace("%NS%",this.cssVarNamespace)),r||i&Sn.DashCase?n.style.removeProperty(e):n.style[e]=""}setProperty(n,e,i){n!=null&&(n[e]=i)}setValue(n,e){n.nodeValue=e}listen(n,e,i,r){if(typeof n=="string"&&(n=Xt().getGlobalEventTarget(this.doc,n),!n))throw new y(-5102,!1);let o=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,r)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===!1&&e.preventDefault()}}};function vw(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var Qc=class extends ts{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,i,r,o,a,s,l,c){super(n,r,o,s,l),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=i.styles;d=_w(i.id,d).map(h=>h.replace(/%NS%/g,l));for(let h of d){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=h,this.shadowRoot.appendChild(f)}let m=i.getExternalStyles?.();if(m)for(let h of m){let f=Mh(h,r);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,i){return super.insertBefore(this.nodeOrShadowRoot(n),e,i)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},ns=class extends ts{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,i,r,o,a,s,l,c){super(n,o,a,s,l),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let d=i.styles,m=c?_w(c,d):d;this.styles=m.map(h=>h.replace(/%NS%/g,l)),this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Wf.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Xc=class extends ns{contentAttr;hostAttr;constructor(n,e,i,r,o,a,s,l,c){let d=r+"-"+i.id;super(n,e,i,o,a,s,l,c,d),this.contentAttr=pM(d),this.hostAttr=gM(d)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,e){let i=super.createElement(n,e);return super.setAttribute(i,this.contentAttr,""),i}};var ed=class t extends Qa{supportsDOMEvents=!0;static makeCurrent(){Sh(new t)}onAndCancel(n,e,i,r){return n.addEventListener(e,i,r),()=>{n.removeEventListener(e,i,r)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=bM();return e==null?null:vM(e)}resetBaseElement(){is=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return Ja(document.cookie,n)}},is=null;function bM(){return is=is||document.head.querySelector("base"),is?is.getAttribute("href"):null}function vM(t){return new URL(t,document.baseURI).pathname}var ww=["alt","control","meta","shift"],yM={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},_M={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},xw=(()=>{class t extends es{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,i,r,o){let a=t.parseEventName(i),s=t.eventCallback(a.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Xt().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let i=e.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let o=t._normalizeKey(i.pop()),a="",s=i.indexOf("code");if(s>-1&&(i.splice(s,1),a="code."),ww.forEach(c=>{let d=i.indexOf(c);d>-1&&(i.splice(d,1),a+=c+".")}),a+=o,i.length!=0||o.length===0)return null;let l={};return l.domEventName=r,l.fullKey=a,l}static matchEventFullKeyCode(e,i){let r=yM[e.key]||e.key,o="";return i.indexOf("code.")>-1&&(r=e.code,o="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),ww.forEach(a=>{if(a!==r){let s=_M[a];s(e)&&(o+=a+".")}}),o+=r,o===i)}static eventCallback(e,i,r){return o=>{t.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>i(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(i){return new(i||t)(T(ne))};static \u0275prov=G({token:t,factory:t.\u0275fac})}return t})();function Fh(t,n,e){return be(this,null,function*(){let i=g({rootComponent:t},wM(n,e));return ow(i)})}function wM(t,n){return{platformRef:n?.platformRef,appProviders:[...DM,...t?.providers??[]],platformProviders:EM}}function xM(){ed.makeCurrent()}function SM(){return new _t}function CM(){return Lf(document),document}var EM=[{provide:wr,useValue:Ih},{provide:Kl,useValue:xM,multi:!0},{provide:ne,useFactory:CM}];var DM=[{provide:Sa,useValue:"root"},{provide:_t,useFactory:SM},{provide:Jc,useClass:Yc,multi:!0},{provide:Jc,useClass:xw,multi:!0},Oh,{provide:Ir,useClass:Ah},{provide:Ah,useExisting:Ir},Th,{provide:gt,useExisting:Oh},[]];var ri=class t{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(e=>{let i=e.indexOf(":");if(i>0){let r=e.slice(0,i),o=e.slice(i+1).trim();this.addHeaderEntry(r,o)}})}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((e,i)=>{this.addHeaderEntry(i,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([e,i])=>{this.setHeaderEntries(e,i)})}:this.headers=new Map}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let e=this.headers.get(n.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,e){return this.clone({name:n,value:e,op:"a"})}set(n,e){return this.clone({name:n,value:e,op:"s"})}delete(n,e){return this.clone({name:n,value:e,op:"d"})}maybeSetNormalizedName(n,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,n)}init(){this.lazyInit&&(this.lazyInit instanceof t?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null))}copyFrom(n){n.init();for(let[e,i]of n.headers.entries())this.headers.set(e,i),this.normalizedNames.set(e,n.normalizedNames.get(e))}clone(n){let e=new t;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof t?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([n]),e}applyUpdate(n){let e=n.name.toLowerCase();switch(n.op){case"a":case"s":let i=n.value;if(typeof i=="string"&&(i=[i]),i.length===0)return;this.maybeSetNormalizedName(n.name,e);let r=n.op==="a"?(this.headers.get(e)||[]).slice():[];r.push(...i),this.headers.set(e,r);break;case"d":let o=n.value;if(o===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(e);if(!s)return;s=s.filter(l=>a.indexOf(l)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}break}}addHeaderEntry(n,e){let i=n.toLowerCase();this.maybeSetNormalizedName(n,i),this.headers.has(i)?this.headers.get(i).push(e):this.headers.set(i,[e])}setHeaderEntries(n,e){let i=(Array.isArray(e)?e:[e]).map(o=>o.toString()),r=n.toLowerCase();this.headers.set(r,i),this.maybeSetNormalizedName(n,r)}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>n(this.normalizedNames.get(e),this.headers.get(e)))}};var Ph=class{map=new Map;set(n,e){return this.map.set(n,e),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},Vh=class{encodeKey(n){return Sw(n)}encodeValue(n){return Sw(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function IM(t,n){let e=new Map;return t.length>0&&t.replace(/^\?/,"").split("&").forEach(r=>{let o=r.indexOf("="),[a,s]=o==-1?[n.decodeKey(r),""]:[n.decodeKey(r.slice(0,o)),n.decodeValue(r.slice(o+1))],l=e.get(a)||[];l.push(s),e.set(a,l)}),e}var NM=/[&+#]/g;function Sw(t){return encodeURI(t).replace(NM,encodeURIComponent)}function td(t){return`${t}`}var ii=class t{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new Vh,n.fromString){if(n.fromObject)throw new y(2805,!1);this.map=IM(n.fromString,this.encoder)}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(e=>{let i=n.fromObject[e],r=Array.isArray(i)?i.map(td):[td(i)];r.length>0&&this.map.set(e,r)})):this.map=null}has(n){return this.init(),this.map.has(n)}get(n){this.init();let e=this.map.get(n);return e?e[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,e){return this.clone({param:n,value:e,op:"a"})}appendAll(n){let e=[];return Object.keys(n).forEach(i=>{let r=n[i];Array.isArray(r)?r.forEach(o=>{e.push({param:i,value:o,op:"a"})}):e.push({param:i,value:r,op:"a"})}),this.clone(e)}set(n,e){return this.clone({param:n,value:e,op:"s"})}delete(n,e){return this.clone({param:n,value:e,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let e=this.encoder.encodeKey(n);return this.map.get(n).map(i=>e+"="+this.encoder.encodeValue(i)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let e=new t({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(n),e}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[n,e]of this.cloneFrom.map.entries())this.map.set(n,e);this.updates.forEach(n=>{switch(n.op){case"a":case"s":let e=n.op==="a"?(this.map.get(n.param)||[]).slice():[];e.push(td(n.value)),this.map.set(n.param,e);break;case"d":if(n.value!==void 0){let i=(this.map.get(n.param)||[]).slice(),r=i.indexOf(td(n.value));r!==-1&&i.splice(r,1),i.length>0?this.map.set(n.param,i):this.map.delete(n.param)}else{this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null}}};function kM(t){switch(t){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function Cw(t){return typeof ArrayBuffer<"u"&&t instanceof ArrayBuffer}function Ew(t){return typeof Blob<"u"&&t instanceof Blob}function Dw(t){return typeof FormData<"u"&&t instanceof FormData}function MM(t){return typeof URLSearchParams<"u"&&t instanceof URLSearchParams}var Lh="Content-Type",Iw="Accept",Mw="text/plain",Tw="application/json",TM=`${Tw}, ${Mw}, */*`,Ro=class t{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,e,i,r){this.url=e,this.method=n.toUpperCase();let o;if(kM(this.method)||r?(this.body=i!==void 0?i:null,o=r):o=i,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new y(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new ri,this.context??=new Ph,!this.params)this.params=new ii,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e,l="",c=e.indexOf("#");c!==-1&&(l=e.substring(c),s=e.substring(0,c));let d=s.indexOf("?"),m=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+m+a+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||Cw(this.body)||Ew(this.body)||Dw(this.body)||MM(this.body)?this.body:this.body instanceof ii?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||Dw(this.body)?null:Ew(this.body)?this.body.type||null:Cw(this.body)?null:typeof this.body=="string"?Mw:this.body instanceof ii?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?Tw:null}clone(n={}){let e=n.method||this.method,i=n.url||this.url,r=n.responseType||this.responseType,o=n.keepalive??this.keepalive,a=n.priority||this.priority,s=n.cache||this.cache,l=n.mode||this.mode,c=n.redirect||this.redirect,d=n.credentials||this.credentials,m=n.referrer??this.referrer,h=n.integrity||this.integrity,f=n.referrerPolicy||this.referrerPolicy,p=n.transferCache??this.transferCache,x=n.timeout??this.timeout,C=n.body!==void 0?n.body:this.body,F=n.withCredentials??this.withCredentials,B=n.reportProgress??this.reportProgress,Le=n.reportUploadProgress??this.reportUploadProgress,ui=n.reportDownloadProgress??this.reportDownloadProgress,pn=n.headers||this.headers,Zi=n.params||this.params,Ki=n.context??this.context;return n.setHeaders!==void 0&&(pn=Object.keys(n.setHeaders).reduce((mi,tn)=>mi.set(tn,n.setHeaders[tn]),pn)),n.setParams&&(Zi=Object.keys(n.setParams).reduce((mi,tn)=>mi.set(tn,n.setParams[tn]),Zi)),new t(e,i,C,{params:Zi,headers:pn,context:Ki,reportProgress:B,reportUploadProgress:Le,reportDownloadProgress:ui,responseType:r,withCredentials:F,transferCache:p,keepalive:o,cache:s,priority:a,timeout:x,mode:l,redirect:c,credentials:d,referrer:m,integrity:h,referrerPolicy:f})}},Ar=(function(t){return t[t.Sent=0]="Sent",t[t.UploadProgress=1]="UploadProgress",t[t.ResponseHeader=2]="ResponseHeader",t[t.DownloadProgress=3]="DownloadProgress",t[t.Response=4]="Response",t[t.User=5]="User",t})(Ar||{}),rs=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,e=200,i="OK"){this.headers=n.headers||new ri,this.status=n.status!==void 0?n.status:e,this.statusText=n.statusText||i,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300}},jh=class t extends rs{constructor(n={}){super(n)}type=Ar.ResponseHeader;clone(n={}){return new t({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},os=class t extends rs{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null}type=Ar.Response;clone(n={}){return new t({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},Tr=class extends rs{name="HttpErrorResponse";message;error;ok=!1;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null}},AM=200;var RM=/^\)\]\}',?\n/,xG=1024*1024,OM=new b("",{factory:()=>null}),FM=(()=>{class t{fetchImpl=u(Bh,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=u(D);destroyRef=u(Re);maxResponseSize=u(OM);handle(e){return new M(i=>{if(this.destroyRef.destroyed){i.unsubscribe();return}let r=new AbortController,o=!1,a={next:c=>{this.destroyRef.destroyed||(c.type===Ar.Response&&(o=!0),i.next(c))},error:c=>{this.destroyRef.destroyed||(o=!0,i.error(c))},complete:()=>{this.destroyRef.destroyed||(o=!0,i.complete())}},s=this.destroyRef.onDestroy(()=>{i.unsubscribe()});this.doRequest(e,r.signal,a).then(zh,c=>a.error(new Tr({error:c})));let l;return e.timeout&&(l=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException("signal timed out","TimeoutError"))},e.timeout))),()=>{s(),l!==void 0&&clearTimeout(l),!o&&!r.signal.aborted&&r.abort()}})}doRequest(e,i,r){return be(this,null,function*(){let o=this.createRequestInit(e),a;try{let C=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,g({signal:i},o)));LM(C),r.next({type:Ar.Sent}),a=yield C}catch(C){r.error(new Tr({error:C,status:C.status??0,statusText:C.statusText,url:e.urlWithParams,headers:C.headers}));return}if(this.destroyRef.destroyed){yield a.body?.cancel();return}let s=new ri(a.headers),l=a.statusText,c=a.url||e.urlWithParams,d=a.status,m=null,h=e.reportProgress||e.reportDownloadProgress;if(h&&r.next(new jh({headers:s,status:d,statusText:l,url:c})),a.body){let C=a.headers.get(Lh)??"",F=a.headers.get("content-length"),B=F!==null?Number(F):NaN;this.maxResponseSize!==null&&Number.isFinite(B)&&B>this.maxResponseSize&&(yield a.body.cancel(),Nw(this.maxResponseSize));let Le=[],ui=a.body.getReader(),pn=0,Zi,Ki,mi=typeof Zone<"u"&&Zone.current,tn=!1;if(yield this.ngZone.runOutsideAngular(()=>be(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield ui.cancel(),tn=!0;break}let{done:pe,value:v}=yield ui.read();if(this.destroyRef.destroyed){pe||(yield ui.cancel()),tn=!0;break}if(pe)break;if(Le.push(v),pn+=v.length,this.maxResponseSize!==null&&pn>this.maxResponseSize&&(yield ui.cancel(),Nw(this.maxResponseSize)),h){Ki=e.responseType==="text"?(Ki??"")+(Zi??=kw(C)).decode(v,{stream:!0}):void 0;let _e=()=>r.next({type:Ar.DownloadProgress,total:Number.isFinite(B)?B:void 0,loaded:pn,partialText:Ki});mi?mi.run(_e):_e()}}})),tn)return;let Y=this.concatChunks(Le,pn);try{m=this.parseBody(e,Y,C,d)}catch(pe){r.error(new Tr({error:pe,headers:new ri(a.headers),status:a.status,statusText:a.statusText,url:a.url||e.urlWithParams}));return}}d===0&&(d=m?AM:0);let f=d>=200&&d<300,p=a.redirected,x=a.type;f?(r.next(new os({body:m,headers:s,status:d,statusText:l,url:c,redirected:p,responseType:x})),r.complete()):r.error(new Tr({error:m,headers:s,status:d,statusText:l,url:c,redirected:p,responseType:x}))})}parseBody(e,i,r,o){switch(e.responseType){case"json":let a=new TextDecoder().decode(i).replace(RM,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case"text":return kw(r).decode(i);case"blob":return new Blob([i],{type:r});case"arraybuffer":return i.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new y(2824,!1);let i={},r;if(r=e.credentials,e.withCredentials&&(r="include"),e.headers.forEach((o,a)=>i[o]=a.join(",")),e.headers.has(Iw)||(i[Iw]=TM),!e.headers.has(Lh)){let o=e.detectContentTypeHeader();o!==null&&(i[Lh]=o)}return{body:e.serializeBody(),method:e.method,headers:i,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,i){let r=new Uint8Array(i),o=0;for(let a of e)r.set(a,o),o+=a.length;return r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),Bh=class{};function zh(){}function LM(t){t.then(zh,zh)}function Nw(t){throw new y(-2825,!1)}var PM=/charset=\s*["']?([^;"'\s]+)["']?/i;function kw(t){let n=t.match(PM);if(n!==null)try{return new TextDecoder(n[1])}catch(e){}return new TextDecoder}var VM=new b("",{factory:()=>!0}),jM="XSRF-TOKEN",BM=new b("",{factory:()=>jM}),zM="X-XSRF-TOKEN",UM=new b("",{factory:()=>zM}),HM=(()=>{class t{cookieName=u(BM);doc=u(ne);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=Ja(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),$M=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=T(HM),r},providedIn:"root"})}return t})();function GM(t,n){if(!u(VM)||t.method==="GET"||t.method==="HEAD"||t.method==="QUERY")return n(t);try{let r=u(kr).href,{origin:o}=new URL(r),{origin:a}=new URL(t.url,o);if(o!==a)return n(t)}catch(r){return n(t)}let e=u($M).getToken(),i=u(UM);return e!=null&&!t.headers.has(i)&&(t=t.clone({headers:t.headers.set(i,e)})),n(t)}function WM(t,n){return n(t)}function qM(t,n,e){return(i,r)=>Xe(e,()=>n(i,o=>t(o,r)))}var ZM=new b("",{factory:()=>[GM]}),Aw=new b(""),KM=new b("",{factory:()=>!0});var YM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=T(FM),r},providedIn:"root"})}return t})();var QM=(()=>{class t{backend;injector;chain=null;pendingTasks=u(vo);contributeToStability=u(KM);destroyRef=u(Re);constructor(e,i){this.backend=e,this.injector=i}handle(e){if(this.chain===null){let r=this.injector.get(Rw,null,{skipSelf:!0}),o=r!==null&&this.backend===r,a=this.injector.get(Aw,[],o?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(ZM),...a]));this.chain=s.reduceRight((l,c)=>qM(l,c,this.injector),WM)}let i=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let r=this.pendingTasks.add(),o=this.destroyRef.onDestroy(r),a=()=>{o(),r()};try{return Q(()=>i(e,s=>this.backend.handle(s))).pipe(sr(a))}catch(s){throw a(),s}}else return Q(()=>i(e,r=>this.backend.handle(r)))}static \u0275fac=function(i){return new(i||t)(T(YM),T(Ze))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Rw=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=T(QM),r},providedIn:"root"})}return t})();function nd(t,n){return g({body:n},t)}var Uh=(()=>{class t{handler;constructor(e){this.handler=e}request(e,i,r={}){let o;if(e instanceof Ro)o=e;else{let l;r.headers instanceof ri?l=r.headers:l=new ri(r.headers);let c;r.params&&(r.params instanceof ii?c=r.params:c=new ii({fromObject:r.params})),o=new Ro(e,i,r.body!==void 0?r.body:null,{headers:l,context:r.context,params:c,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||"json",withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout})}let a=R(o).pipe(no(l=>this.handler.handle(l)));if(e instanceof Ro||r.observe==="events")return a;let s=a.pipe(me(l=>l instanceof os));switch(r.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(I(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new y(2806,!1);return l.body}));case"blob":return s.pipe(I(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new y(2807,!1);return l.body}));case"text":return s.pipe(I(l=>{if(l.body!==null&&typeof l.body!="string")throw new y(2808,!1);return l.body}));default:return s.pipe(I(l=>l.body))}case"response":return s;default:throw new y(2809,!1)}}delete(e,i={}){return this.request("DELETE",e,i)}get(e,i={}){return this.request("GET",e,i)}head(e,i={}){return this.request("HEAD",e,i)}jsonp(e,i){return this.request("JSONP",e,{params:new ii().append(i,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,i={}){return this.request("OPTIONS",e,i)}patch(e,i,r={}){return this.request("PATCH",e,nd(r,i))}post(e,i,r={}){return this.request("POST",e,nd(r,i))}query(e,i,r={}){return this.request("QUERY",e,nd(r,i))}put(e,i,r={}){return this.request("PUT",e,nd(r,i))}static \u0275fac=function(i){return new(i||t)(T(Rw))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Ow=(()=>{class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(i){return new(i||t)(T(ne))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Hh=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=G({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=T(XM),r},providedIn:"root"})}return t})(),XM=(()=>{class t extends Hh{_doc=u(ne);sanitize(e,i){if(i==null)return null;switch(e){case Se.NONE:return i;case Se.HTML:return Qn(i,"HTML")?Pt(i):Uf(this._doc,String(i)).toString();case Se.STYLE:return Qn(i,"Style")?Pt(i):i;case Se.SCRIPT:if(Qn(i,"Script"))return Pt(i);throw new y(5200,!1);case Se.URL:return Qn(i,"URL")?Pt(i):za(String(i));case Se.RESOURCE_URL:if(Qn(i,"ResourceURL"))return Pt(i);throw new y(-5201,!1);default:throw new y(5202,!1)}}bypassSecurityTrustHtml(e){return Pf(e)}bypassSecurityTrustStyle(e){return Vf(e)}bypassSecurityTrustScript(e){return jf(e)}bypassSecurityTrustUrl(e){return Bf(e)}bypassSecurityTrustResourceUrl(e){return zf(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var K="primary",vs=Symbol("RouteTitle"),Kh=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function Or(t){return new Kh(t)}function $h(t,n,e){for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(r[0]===":")e[r.substring(1)]=o;else if(r!==o.path)return!1}return!0}function Uw(t,n,e){let i=e.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>t.length||e.pathMatch==="full"&&(n.hasChildren()||i.length<t.length))return null;let l={},c=t.slice(0,i.length);return $h(i,c,l)?{consumed:c,posParams:l}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),a=i.slice(r+1);if(o.length+a.length>t.length||e.pathMatch==="full"&&n.hasChildren()&&e.path!=="**")return null;let s={};return!$h(o,t.slice(0,o.length),s)||!$h(a,t.slice(t.length-a.length),s)?null:{consumed:t,posParams:s}}function ld(t){return new Promise((n,e)=>{t.pipe(zn()).subscribe({next:i=>n(i),error:i=>e(i)})})}function eT(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!Mn(t[e],n[e]))return!1;return!0}function Mn(t,n){let e=t?Yh(t):void 0,i=n?Yh(n):void 0;if(!e||!i||e.length!=i.length)return!1;let r;for(let o=0;o<e.length;o++)if(r=e[o],!Hw(t[r],n[r]))return!1;return!0}function Yh(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function Hw(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),i=[...n].sort();return e.every((r,o)=>i[o]===r)}else return t===n}function tT(t){return t.length>0?t[t.length-1]:null}function ys(t){return hl(t)?t:In(t)?Ve(Promise.resolve(t)):R(t)}function $w(t){return hl(t)?ld(t):Promise.resolve(t)}var nT={exact:qw,subset:Zw},Gw={exact:iT,subset:rT,ignored:()=>!0},Ww={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},cd={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function Qh(t,n,e){let i=g(g({},cd),e||{});return nT[i.paths](t.root,n.root,i.matrixParams)&&Gw[i.queryParams](t.queryParams,n.queryParams)&&!(i.fragment==="exact"&&t.fragment!==n.fragment)}function iT(t,n){return Mn(t,n)}function qw(t,n,e){if(!Rr(t.segments,n.segments)||!od(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let i in n.children)if(!t.children[i]||!qw(t.children[i],n.children[i],e))return!1;return!0}function rT(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>Hw(t[e],n[e]))}function Zw(t,n,e){return Kw(t,n,n.segments,e)}function Kw(t,n,e,i){if(t.segments.length>e.length){let r=t.segments.slice(0,e.length);return!(!Rr(r,e)||n.hasChildren()||!od(r,e,i))}else if(t.segments.length===e.length){if(!Rr(t.segments,e)||!od(t.segments,e,i))return!1;for(let r in n.children)if(!t.children[r]||!Zw(t.children[r],n.children[r],i))return!1;return!0}else{let r=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!Rr(t.segments,r)||!od(t.segments,r,i)||!t.children[K]?!1:Kw(t.children[K],n,o,i)}}function od(t,n,e){return n.every((i,r)=>Gw[e](t[r].parameters,i.parameters))}var Bt=class{root;queryParams;fragment;_queryParamMap;constructor(n=new ye([],{}),e={},i=null){this.root=n,this.queryParams=e,this.fragment=i}get queryParamMap(){return this._queryParamMap??=Or(this.queryParams),this._queryParamMap}toString(){return lT.serialize(this)}},ye=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return ad(this)}},zi=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=Or(this.parameters),this._parameterMap}toString(){return Qw(this)}};function oT(t,n){return Rr(t,n)&&t.every((e,i)=>Mn(e.parameters,n[i].parameters))}function Rr(t,n){return t.length!==n.length?!1:t.every((e,i)=>e.path===n[i].path)}function aT(t,n){let e=[];return Object.entries(t.children).forEach(([i,r])=>{i===K&&(e=e.concat(n(r,i)))}),Object.entries(t.children).forEach(([i,r])=>{i!==K&&(e=e.concat(n(r,i)))}),e}var Uo=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:()=>new Ui})}return t})(),Ui=class{parse(n){let e=new Jh(n);return new Bt(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){let e=`/${Oo(n.root,!0)}`;sT(e)&&(e="/");let i=mT(n.queryParams),r=typeof n.fragment=="string"?`#${dT(n.fragment)}`:"";return`${e}${i}${r}`}},Fw="http://fake";function sT(t){try{let n=new URL(t,Fw);return n.origin!==Fw||n.pathname.startsWith("//")}catch(n){return!0}}var lT=new Ui;function ad(t){return t.segments.map(n=>Qw(n)).join("/")}function Oo(t,n){if(!t.hasChildren())return ad(t);if(n){let e=t.children[K]?Oo(t.children[K],!1):"",i=[];return Object.entries(t.children).forEach(([r,o])=>{r!==K&&i.push(`${r}:${Oo(o,!1)}`)}),i.length>0?`${e}(${i.join("//")})`:e}else{if(Object.keys(t.children).length===1&&t.children[K]!=null)return`${ad(t)}/${Oo(t.children[K],!1)}`;let e=aT(t,(i,r)=>r===K?[cT(Oo(t.children[K],!1))]:[`${r}:${Oo(i,!1)}`]);return`${ad(t)}/(${e.join("//")})`}}function cT(t){return t.replace(Xw,n=>n.replace(/:/g,"%3A"))}function Yw(t){return encodeURIComponent(t).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function id(t){return Yw(t).replace(/%3B/gi,";")}function dT(t){return encodeURI(t)}function Xh(t){return Yw(t).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function sd(t){return decodeURIComponent(t)}function Lw(t){return sd(t.replace(/\+/g,"%20"))}function Qw(t){return`${Xh(t.path)}${uT(t.parameters)}`}function uT(t){return Object.entries(t).map(([n,e])=>`;${Xh(n)}=${Xh(e)}`).join("")}function mT(t){let n=Object.entries(t).map(([e,i])=>Array.isArray(i)?i.map(r=>`${id(e)}=${id(r)}`).join("&"):`${id(e)}=${id(i)}`).filter(e=>e);return n.length?`?${n.join("&")}`:""}var Gh=1073741824;function dd(t,n,e){Number(n)>=32&&!Object.hasOwn(t,Gh)&&(t[Gh]=e,delete t[Gh]),t[n]=e}var Xw=/^[^\/()?;#]+/;function Wh(t){let n=t.match(Xw);return n?n[0]:""}var fT=/^[^\/()?;=#]+/;function hT(t){let n=t.match(fT);return n?n[0]:""}var pT=/^[^=?&#]+/;function gT(t){let n=t.match(pT);return n?n[0]:""}var bT=/^[^&#]+/;function vT(t){let n=t.match(bT);return n?n[0]:""}var Jh=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new ye([],{}):new ye([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new y(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,n)),(e.length>0||Object.keys(i).length>0)&&(r[K]=new ye(e,i)),r}parseSegment(){let n=Wh(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new y(4009,!1);return this.capture(n),new zi(sd(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let e=hT(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let r=Wh(this.remaining);r&&(i=r,this.capture(i))}dd(n,sd(e),sd(i))}parseQueryParam(n){let e=gT(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let a=vT(this.remaining);a&&(i=a,this.capture(i))}let r=Lw(e),o=Lw(i);if(Object.hasOwn(n,r)){let a=n[r];Array.isArray(a)||(a=[a],n[r]=a),a.push(o)}else n[r]=o}parseParens(n,e){let i=Object.create(null);for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=Wh(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new y(4010,!1);let a;r.indexOf(":")>-1?(a=r.slice(0,r.indexOf(":")),this.capture(a),this.capture(":")):n&&(a=K);let s=this.parseChildren(e+1),l=Object.keys(s).length===1&&s[K]?s[K]:new ye([],s);dd(i,a??K,l),this.consumeOptional("//")}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new y(4011,!1)}};function Jw(t){return t.segments.length>0?new ye([],{[K]:t}):t}function ex(t){let n=Object.create(null);for(let[i,r]of Object.entries(t.children)){let o=ex(r);if(i===K&&o.segments.length===0&&o.hasChildren())for(let[a,s]of Object.entries(o.children))dd(n,a,s);else(o.segments.length>0||o.hasChildren())&&dd(n,i,o)}let e=new ye(t.segments,n);return yT(e)}function yT(t){if(t.numberOfChildren===1&&t.children[K]){let n=t.children[K];return new ye(t.segments.concat(n.segments),n.children)}return t}function Tn(t){return t instanceof Bt}function tx(t,n,e=null,i=null,r=new Ui){let o=nx(t);return ix(o,n,e,i,r)}function nx(t){let n;function e(o){let a={};for(let l of o.children){let c=e(l);a[l.outlet]=c}let s=new ye(o.url,a);return o===t&&(n=s),s}let i=e(t.root),r=Jw(i);return n??r}function ix(t,n,e,i,r){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return qh(o,o,o,e,i,r);let a=_T(n);if(a.toRoot())return qh(o,o,new ye([],{}),e,i,r);let s=wT(a,o,t),l=s.processChildren?ss(s.segmentGroup,s.index,a.commands):ox(s.segmentGroup,s.index,a.commands);return qh(o,s.segmentGroup,l,e,i,r)}function ud(t){return typeof t=="object"&&t!=null&&!t.outlets&&!t.segmentPath}function us(t){return typeof t=="object"&&t!=null&&t.outlets}function Pw(t,n,e){t||="\u0275";let i=new Bt;return i.queryParams={[t]:n},e.parse(e.serialize(i)).queryParams[t]}function qh(t,n,e,i,r,o){let a={};for(let[c,d]of Object.entries(i??{}))d!=null&&(a[c]=Array.isArray(d)?d.map(m=>Pw(c,m,o)):Pw(c,d,o));let s;t===n?s=e:s=rx(t,n,e);let l=Jw(ex(s));return new Bt(l,a,r)}function rx(t,n,e){let i=Object.create(null);return Object.entries(t.children).forEach(([r,o])=>{o===n?i[r]=e:i[r]=rx(o,n,e)}),new ye(t.segments,i)}var md=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,i){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=i,n&&i.length>0&&ud(i[0]))throw new y(4003,!1);let r=i.find(us);if(r&&r!==tT(i))throw new y(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function _T(t){if(typeof t[0]=="string"&&t.length===1&&t[0]==="/")return new md(!0,0,t);let n=0,e=!1,i=t.reduce((r,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let s={};return Object.entries(o.outlets).forEach(([l,c])=>{s[l]=typeof c=="string"?c.split("/"):c}),[...r,{outlets:s}]}if(o.segmentPath)return[...r,o.segmentPath]}return typeof o!="string"?[...r,o]:a===0?(o.split("/").forEach((s,l)=>{l==0&&s==="."||(l==0&&s===""?e=!0:s===".."?n++:s!=""&&r.push(s))}),r):[...r,o]},[]);return new md(e,n,i)}var Lo=class{segmentGroup;processChildren;index;constructor(n,e,i){this.segmentGroup=n,this.processChildren=e,this.index=i}};function wT(t,n,e){if(t.isAbsolute)return new Lo(n,!0,0);if(!e)return new Lo(n,!1,NaN);if(e.parent===null)return new Lo(e,!0,0);let i=ud(t.commands[0])?0:1,r=e.segments.length-1+i;return xT(e,r,t.numberOfDoubleDots)}function xT(t,n,e){let i=t,r=n,o=e;for(;o>r;){if(o-=r,i=i.parent,!i)throw new y(4005,!1);r=i.segments.length}return new Lo(i,!1,r-o)}function ST(t){return us(t[0])?t[0].outlets:{[K]:t}}function ox(t,n,e){if(t??=new ye([],{}),t.segments.length===0&&t.hasChildren())return ss(t,n,e);let i=CT(t,n,e),r=e.slice(i.commandIndex);if(i.match&&i.pathIndex<t.segments.length){let o=new ye(t.segments.slice(0,i.pathIndex),{});return o.children[K]=new ye(t.segments.slice(i.pathIndex),t.children),ss(o,0,r)}else return i.match&&r.length===0?new ye(t.segments,{}):i.match&&!t.hasChildren()?ep(t,n,e):i.match?ss(t,0,r):ep(t,n,e)}function ss(t,n,e){if(e.length===0)return new ye(t.segments,{});{let i=ST(e),r=Object.create(null);if(Object.keys(i).some(o=>o!==K)&&t.children[K]&&t.numberOfChildren===1&&t.children[K].segments.length===0){let o=ss(t.children[K],n,e);return new ye(t.segments,o.children)}return Object.entries(i).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(r[o]=ox(t.children[o],n,a))}),Object.entries(t.children).forEach(([o,a])=>{i[o]===void 0&&(r[o]=a)}),new ye(t.segments,r)}}function CT(t,n,e){let i=0,r=n,o={match:!1,pathIndex:0,commandIndex:0};for(;r<t.segments.length;){if(i>=e.length)return o;let a=t.segments[r],s=e[i];if(us(s))break;let l=`${s}`,c=i<e.length-1?e[i+1]:null;if(r>0&&l===void 0)break;if(l&&c&&typeof c=="object"&&c.outlets===void 0){if(!jw(l,c,a))return o;i+=2}else{if(!jw(l,{},a))return o;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function ep(t,n,e){let i=t.segments.slice(0,n),r=0;for(;r<e.length;){let o=e[r];if(us(o)){let l=ET(o.outlets);return new ye(i,l)}if(r===0&&ud(e[0])){let l=t.segments[n];i.push(new zi(l.path,Vw(e[0]))),r++;continue}let a=us(o)?o.outlets[K]:`${o}`,s=r<e.length-1?e[r+1]:null;a&&s&&ud(s)?(i.push(new zi(a,Vw(s))),r+=2):(i.push(new zi(a,{})),r++)}return new ye(i,{})}function ET(t){let n={};return Object.entries(t).forEach(([e,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[e]=ep(new ye([],{}),0,i))}),n}function Vw(t){let n={};return Object.entries(t).forEach(([e,i])=>n[e]=`${i}`),n}function jw(t,n,e){return t==e.path&&Mn(n,e.parameters)}var ax=new b(""),fd=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new Fr(this.rootInjector)}resetChildren(){this.children=new Fr(this.rootInjector)}},Fr=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,i){let r=this.getOrCreateContext(e);r.outlet=i,this.contexts.set(e,r)}onChildOutletDestroyed(e){let i=this.getContext(e);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let i=this.getContext(e);return i||(i=new fd(this.rootInjector),this.contexts.set(e,i)),i}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(i){return new(i||t)(T(Ze))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),hd=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=tp(n,this._root);return e?e.children.map(i=>i.value):[]}firstChild(n){let e=tp(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=np(n,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return np(n,this._root).map(e=>e.value)}};function tp(t,n){if(t===n.value)return n;for(let e of n.children){let i=tp(t,e);if(i)return i}return null}function np(t,n){if(t===n.value)return[n];for(let e of n.children){let i=np(t,e);if(i.length)return i.unshift(n),i}return[]}var St=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function Fo(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var ms=class extends hd{snapshot;constructor(n,e){super(n),this.snapshot=e}toString(){return this.snapshot.toString()}};function sx(t,n){let e=DT(t,n),i=new Pe([new zi("",{})]),r=new Pe({}),o=new Pe({}),a=new Pe({}),s=new Pe(""),l=new oi(i,r,a,s,o,K,t,e.root);l.snapshot=e.root;let c=new St(l,[]),d=new ms(c,e);return Id(d,c),d}function DT(t,n){let e={},i={},r={},a=new Vo([],e,r,"",i,K,t,null,{},n);return new fs("",new St(a,[]))}var oi=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;_ownResources;_ownRawResourcesSignal;_resourceContextSignal;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,i,r,o,a,s,l){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=a,this.component=s,this._futureSnapshot=l,this.title=this.dataSubject?.pipe(I(c=>c[vs]))??R(void 0),this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(I(n=>Or(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(I(n=>Or(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}},IT="always";function dp(t,n,e){let i,{routeConfig:r}=t;return n!==null&&(e==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:Object.keys(t.params).length===0?n.params:Object.freeze(g(g({},n.params),t.params)),data:Object.freeze(g(g({},n.data),t.data)),resolve:g(g(g(g({},t.data),n.data),r?.data),t._resolvedData)}:i={params:Object.freeze(g({},t.params)),data:Object.freeze(g({},t.data)),resolve:g(g({},t.data),t._resolvedData??{})},r&&cx(r)&&(i.resolve[vs]=r.title),i}var Vo=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[vs]}constructor(n,e,i,r,o,a,s,l,c,d){this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=a,this.component=s,this.routeConfig=l,this._resolve=c,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=Or(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=Or(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${n}', path:'${e}')`}},fs=class extends hd{url;constructor(n,e){super(e),this.url=n,Id(this,e)}toString(){return lx(this._root)}};function Id(t,n){n.value._routerState=t,n.children.forEach(e=>Id(t,e))}function lx(t){let n=t.children.length>0?` { ${t.children.map(lx).join(", ")} } `:"";return`${t.value}${n}`}function Zh(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,Mn(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),Mn(n.params,e.params)||t.paramsSubject.next(e.params),eT(n.url,e.url)||t.urlSubject.next(e.url),Mn(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function ip(t,n){let e=Mn(t.params,n.params)&&oT(t.url,n.url),i=!t.parent!=!n.parent;return e&&!i&&(!t.parent||ip(t.parent,n.parent))}function cx(t){return typeof t.title=="string"||t.title===null}var dx=new b(""),_s=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;isErrorComponentActive=!1;name=K;activateEvents=new J;deactivateEvents=new J;attachEvents=new J;detachEvents=new J;routerOutletData=ji();parentContexts=u(Fr);location=u(Oi);changeDetector=u(Ge);inputBinder=u(Nd,{optional:!0});errorBoundaryHandler=u(ax,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:i,previousValue:r}=e.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new y(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new y(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new y(4012,!1);this.isErrorComponentActive=!1,this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,i){this.activated=e,this._activatedRoute=i,this.isErrorComponentActive=!1,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){this._activatedRoute=null,this.destroyActivatedComponent()}activateWith(e,i){if(this.isActivated)throw new y(4013,!1);this._activatedRoute=e,this.isErrorComponentActive=!1;let o=e.snapshot.component,a=this.parentContexts.getOrCreateContext(this.name).children,s=this.errorBoundaryHandler,l=s?(d,m)=>{s.handleError(d,m,this,e,i,a)}:void 0,c;try{c=this.activateComponent(o,e,i,a,l)}catch(d){if(!s)throw d;s.handleActivationError(d,this.location,this,e,i,a),this.activated||(this._activatedRoute=null);return}this.changeDetector.markForCheck(),this.activateEvents.emit(c.instance)}destroyActivatedComponent(){if(!this.activated)return;let e=this.component,i=this.isErrorComponentActive;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this.isErrorComponentActive=!1,i||this.deactivateEvents.emit(e)}activateComponent(e,i,r,o,a){let s=this.location.createComponent(e,{index:this.location.length,injector:new rp(i,o,this.location.injector,this.routerOutletData),environmentInjector:r,onError:a});return this.activated=s,this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),s}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[Ke]})}return t})(),rp=class{route;childContexts;parent;outletData;constructor(n,e,i,r){this.route=n,this.childContexts=e,this.parent=i,this.outletData=r}get(n,e){return n===oi?this.route:n===Fr?this.childContexts:n===dx?this.outletData:this.parent.get(n,e)}},Nd=new b("");var up=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&Ne(0,"router-outlet")},dependencies:[_s],encapsulation:2,changeDetection:1})}return t})();function mp(t){let n=t.children&&t.children.map(mp),e=n?U(g({},t),{children:n}):g({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==K&&(e.component=up),e}var ls="imperative",at=(function(t){return t[t.NavigationStart=0]="NavigationStart",t[t.NavigationEnd=1]="NavigationEnd",t[t.NavigationCancel=2]="NavigationCancel",t[t.NavigationError=3]="NavigationError",t[t.RoutesRecognized=4]="RoutesRecognized",t[t.ResolveStart=5]="ResolveStart",t[t.ResolveEnd=6]="ResolveEnd",t[t.GuardsCheckStart=7]="GuardsCheckStart",t[t.GuardsCheckEnd=8]="GuardsCheckEnd",t[t.RouteConfigLoadStart=9]="RouteConfigLoadStart",t[t.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",t[t.ChildActivationStart=11]="ChildActivationStart",t[t.ChildActivationEnd=12]="ChildActivationEnd",t[t.ActivationStart=13]="ActivationStart",t[t.ActivationEnd=14]="ActivationEnd",t[t.Scroll=15]="Scroll",t[t.NavigationSkipped=16]="NavigationSkipped",t})(at||{}),zt=class{id;url;constructor(n,e){this.id=n,this.url=e}},Lr=class extends zt{type=at.NavigationStart;navigationTrigger;restoredState;constructor(n,e,i="imperative",r=null){super(n,e),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},Rn=class extends zt{urlAfterRedirects;type=at.NavigationEnd;constructor(n,e,i){super(n,e),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},ft=(function(t){return t[t.Redirect=0]="Redirect",t[t.SupersededByNewNavigation=1]="SupersededByNewNavigation",t[t.NoDataFromResolver=2]="NoDataFromResolver",t[t.GuardRejected=3]="GuardRejected",t[t.Aborted=4]="Aborted",t})(ft||{}),hs=(function(t){return t[t.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",t[t.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",t})(hs||{}),Jt=class extends zt{reason;code;type=at.NavigationCancel;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function ux(t){return t instanceof Jt&&(t.code===ft.Redirect||t.code===ft.SupersededByNewNavigation)}var ai=class extends zt{reason;code;type=at.NavigationSkipped;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}},Pr=class extends zt{error;target;type=at.NavigationError;constructor(n,e,i,r){super(n,e),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},ps=class extends zt{urlAfterRedirects;state;type=at.RoutesRecognized;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},pd=class extends zt{urlAfterRedirects;state;type=at.GuardsCheckStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},gd=class extends zt{urlAfterRedirects;state;shouldActivate;type=at.GuardsCheckEnd;constructor(n,e,i,r,o){super(n,e),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},bd=class extends zt{urlAfterRedirects;state;type=at.ResolveStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},vd=class extends zt{urlAfterRedirects;state;type=at.ResolveEnd;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},yd=class{route;type=at.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},_d=class{route;type=at.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},wd=class{snapshot;type=at.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},xd=class{snapshot;type=at.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Sd=class{snapshot;type=at.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Cd=class{snapshot;type=at.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var jo=class{},gs=class{},Bo=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function NT(t){return!(t instanceof jo)&&!(t instanceof Bo)&&!(t instanceof gs)}function kT(t,n,e){let i=new Set,r=bs(t,n._root,e?e._root:void 0,i);return{newlyCreatedRoutes:i,state:new ms(r,n)}}function bs(t,n,e,i){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let r=e.value;r._setPending(n.value);let o=MT(t,n,e,i);return new St(r,o)}else{if(t.shouldAttach(n.value)){let a=t.retrieve(n.value);if(a!==null){let s=a.route;return s.value._setPending(n.value),s.children=n.children.map(l=>bs(t,l,void 0,i)),s}}let r=TT(n.value);r._setPending(n.value),i.add(r);let o=n.children.map(a=>bs(t,a,void 0,i));return new St(r,o)}}function MT(t,n,e,i){return n.children.map(r=>{for(let o of e.children)if(t.shouldReuseRoute(r.value,o.value.snapshot))return bs(t,r,o,i);return bs(t,r,void 0,i)})}function TT(t){return new oi(new Pe(t.url),new Pe(t.params),new Pe(t.queryParams),new Pe(t.fragment),new Pe(t.data),t.outlet,t.component,t)}var si=class t extends Error{redirectTo;navigationBehaviorOptions;constructor(n,e){super(),this.redirectTo=n,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,t.prototype)}},mx="ngNavigationCancelingError";function cs(t,n){let e=Tn(n)?n:n.redirectTo,i=Tn(e)?e:t.parse(e),r=fx(!1,ft.Redirect);return r.url=i,r.navigationBehaviorOptions=Tn(n)?void 0:n.navigationBehaviorOptions,r}function fx(t,n){let e=new Error(`NavigationCancelingError: ${t||""}`);return e[mx]=!0,e.cancellationCode=n,e}function AT(t){return hx(t)&&Tn(t.url)}function hx(t){return!!t&&t[mx]}var op=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,i,r,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o}activate(n){Id(this.futureState,this.futureState._root);let e=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,i,n),Zh(this.futureState.root),this.activateChildRoutes(e,i,n)}deactivateChildRoutes(n,e,i){let r=Fo(e);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,r[a],i),delete r[a]}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i)})}deactivateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(r===o)if(r.component){let a=i.getContext(r.outlet);a&&this.deactivateChildRoutes(n,e,a.children)}else this.deactivateChildRoutes(n,e,i);else o&&this.deactivateRouteAndItsChildren(e,i)}deactivateRouteAndItsChildren(n,e){!e.getContext(n.value.outlet)?.outlet?.isErrorComponentActive&&n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=Fo(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);if(i&&i.outlet){let a=i.outlet.detach(),s=i.children.contexts;i.resetChildren(),this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:s})}}deactivateRouteAndOutlet(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=Fo(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,i){let r=Fo(e);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new Cd(o.value.snapshot))}),n.children.length&&this.forwardEvent(new xd(n.value.snapshot))}activateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(Zh(r),r===o)if(r.component){let a=i.getOrCreateContext(r.outlet);a.outlet?.isErrorComponentActive&&(a.outlet.deactivate(),a.outlet.activateWith(r,a.injector)),this.activateChildRoutes(n,e,a.children)}else this.activateChildRoutes(n,e,i);else if(r.component){let a=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),Zh(s.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=r,a.outlet&&a.outlet.activateWith(r,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,i)}},Ed=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}},Po=class{component;route;constructor(n,e){this.component=n,this.route=e}};function RT(t,n,e){let i=t._root,r=n?n._root:null;return as(i,r,e,[i.value])}function OT(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function Ho(t,n){let e=Symbol(),i=n.get(t,e);return i===e?typeof t=="function"&&!Ju(t)?t:n.get(t):i}function as(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=Fo(n);return t.children.forEach(a=>{FT(a,o[a.value.outlet],e,i.concat([a.value]),r),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,s])=>ds(s,e.getContext(a),e,r)),r}function FT(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=n?n.value:null,s=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let l=LT(a,o,o.routeConfig.runGuardsAndResolvers);l?r.canActivateChecks.push(new Ed(i)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?as(t,n,s?s.children:null,i,r):as(t,n,e,i,r),l&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new Po(s.outlet.component,a))}else a&&ds(n,s,e,r),r.canActivateChecks.push(new Ed(i)),o.component?as(t,null,s?s.children:null,i,r):as(t,null,e,i,r);return r}function LT(t,n,e){if(typeof e=="function")return Xe(n._environmentInjector,()=>e(t,n));switch(e){case"pathParamsChange":return!Rr(t.url,n.url);case"pathParamsOrQueryParamsChange":return!Rr(t.url,n.url)||!Mn(t.queryParams,n.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!ip(t,n)||!Mn(t.queryParams,n.queryParams);default:return!ip(t,n)}}function ds(t,n,e,i){let r=Fo(t),o=t.value;Object.entries(r).forEach(([a,s])=>{o.component?n?ds(s,n.children.getContext(a),n.children,i):ds(s,null,null,i):ds(s,e?e.getContext(a):null,e,i)}),o.component?n&&n.outlet&&n.outlet.isActivated?i.canDeactivateChecks.push(new Po(n.outlet.component,o)):i.canDeactivateChecks.push(new Po(null,o)):i.canDeactivateChecks.push(new Po(null,o))}function ws(t){return typeof t=="function"}function PT(t){return typeof t=="boolean"}function VT(t){return t&&ws(t.canLoad)}function jT(t){return t&&ws(t.canActivate)}function BT(t){return t&&ws(t.canActivateChild)}function zT(t){return t&&ws(t.canDeactivate)}function UT(t){return t&&ws(t.canMatch)}function px(t){return t instanceof ir||t?.name==="EmptyError"}var rd=Symbol("INITIAL_VALUE");function zo(){return Fe(t=>vi(t.map(n=>n.pipe(je(1),yi(e=>{if(e instanceof si)return R(e);throw e}),rn(rd)))).pipe(I(n=>{for(let e of n)if(e!==!0){if(e===rd)return rd;if(e===!1||HT(e))return e}return!0}),me(n=>n!==rd),je(1)))}function HT(t){return Tn(t)||t instanceof si}function gx(t){return new M(n=>{if(t.aborted){n.next(),n.complete();return}let e=()=>{n.next(),n.complete()};return t.addEventListener("abort",e),()=>t.removeEventListener("abort",e)})}function bx(t){return xe(gx(t))}function $T(t){return lt(n=>{let{targetSnapshot:e,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?R(U(g({},n),{guardsResult:!0})):GT(o,e,i).pipe(lt(a=>a&&PT(a)?WT(e,r,t):R(a)),I(a=>U(g({},n),{guardsResult:a})))})}function GT(t,n,e){return Ve(t).pipe(lt(i=>QT(i.component,i.route,e,n)),zn(i=>i!==!0,!0))}function WT(t,n,e){return Ve(n).pipe(no(i=>vn(ZT(i.route.parent,e),qT(i.route,e),YT(t,i.path),KT(t,i.route))),zn(i=>i!==!0,!0))}function qT(t,n){return t!==null&&n&&n(new Sd(t)),R(!0)}function ZT(t,n){return t!==null&&n&&n(new wd(t)),R(!0)}function KT(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return R(!0);let i=e.map(r=>la(()=>{let o=n._environmentInjector,a=Ho(r,o),s=jT(a)?a.canActivate(n,t):Xe(o,()=>a(n,t));return ys(s).pipe(zn())}));return R(i).pipe(zo())}function YT(t,n){let e=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>OT(o)).filter(o=>o!==null).map(o=>la(()=>{let a=o.guards.map(s=>{let l=o.node._environmentInjector,c=Ho(s,l),d=BT(c)?c.canActivateChild(e,t):Xe(l,()=>c(e,t));return ys(d).pipe(zn())});return R(a).pipe(zo())}));return R(r).pipe(zo())}function QT(t,n,e,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return R(!0);let o=r.map(a=>{let s=n._environmentInjector,l=Ho(a,s);return fp(()=>zT(l)?l.canDeactivate(t,n,e,i):Xe(s,()=>l(t,n,e,i))).pipe(zn())});return R(o).pipe(zo())}function XT(t,n,e,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return R(!0);let a=o.map(s=>{let l=Ho(s,t),c=fp(()=>VT(l)?l.canLoad(n,e):Xe(t,()=>l(n,e)));return r?c.pipe(bx(r)):c});return R(a).pipe(zo(),vx(i))}function fp(t){try{return ys(t())}catch(n){return new M(e=>e.error(n))}}function vx(t){return Ks(ht(n=>{if(typeof n!="boolean")throw cs(t,n)}),I(n=>n===!0))}function JT(t,n,e,i,r,o){let a=n.canMatch;if(!a||a.length===0)return R(!0);let s=a.map(l=>{let c=Ho(l,t);return fp(()=>UT(c)?c.canMatch(n,e,r):Xe(t,()=>c(n,e,r))).pipe(bx(o))});return R(s).pipe(zo(),vx(i))}function eA(t){return Fe(n=>{let e=yx(n.targetRouterState._root,t);return e.length===0?R(n):Ve(Promise.all(e).then(()=>n))})}function yx(t,n){let e=[],i=t.value,r=i._futureSnapshot;if(r.routeConfig?._loadedComponent)r.component=r.routeConfig._loadedComponent,i.component=r.routeConfig._loadedComponent;else if(r.routeConfig?.loadComponent){let o=r._environmentInjector;e.push(n.loadComponent(o,r.routeConfig).then(a=>{r.component=a,i.component=a}))}for(let o of t.children)e.push(...yx(o,n));return e}var kn=class{urlTree;constructor(n){this.urlTree=n}};function tA(t){throw new y(4e3,!1)}function nA(t){throw fx(!1,ft.GuardRejected)}var ap=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}lineralizeSegments(n,e){return be(this,null,function*(){let i=[],r=e.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[K])throw tA(`${n.redirectTo}`);r=r.children[K]}})}applyRedirectCommands(n,e,i,r,o){return be(this,null,function*(){let a=yield iA(e,r,o);if(a instanceof Bt)return new kn(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,i);return a[0]==="/"?new kn(s):s})}applyRedirectCreateUrlTree(n,e,i,r){let o=this.createSegmentGroup(n,e.root,i,r);return new Bt(o,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let s=o.substring(1);i[r]=e[s]}else i[r]=o}),i}createSegmentGroup(n,e,i,r){let o=this.createSegments(n,e.segments,i,r),a=Object.create(null);return Object.entries(e.children).forEach(([s,l])=>{a[s]=this.createSegmentGroup(n,l,i,r)}),new ye(o,a)}createSegments(n,e,i,r){return e.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,e,i){let r=i[e.path.substring(1)];if(!r)throw new y(4001,!1);return r}findOrReturn(n,e){let i=0;for(let r of e){if(r.path===n.path)return e.splice(i),r;i++}return n}};function iA(t,n,e){if(typeof t=="string")return Promise.resolve(t);let i=t;return ld(ys(Xe(e,()=>i(n))))}function _x(t,n){return t.providers&&!t._injector&&(t._injector=Wa(t.providers,n,`Route: ${t.path}`)),t._injector??n}function An(t){return t.outlet||K}function rA(t,n){let e=t.filter(i=>An(i)===n);return e.push(...t.filter(i=>An(i)!==n)),e}var sp={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function wx(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function oA(t,n,e,i,r,o,a){let s=xx(t,n,e);if(!s.matched)return R(s);let l=wx(o(s));return i=_x(n,i),JT(i,n,e,r,l,a).pipe(I(c=>c===!0?s:g({},sp)))}function xx(t,n,e){if(n.path==="")return n.pathMatch==="full"&&(t.hasChildren()||e.length>0)?g({},sp):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(n.matcher||Uw)(e,t,n);if(!r)return g({},sp);let o={};Object.entries(r.posParams??{}).forEach(([s,l])=>{o[s]=l.path});let a=r.consumed.length>0?g(g({},o),r.consumed[r.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:a,positionalParamSegments:r.posParams??{}}}function Bw(t,n,e,i){return e.length>0&&lA(t,e,i)?{segmentGroup:new ye(n,sA(i,new ye(e,t.children))),slicedSegments:[]}:e.length===0&&cA(t,e,i)?{segmentGroup:new ye(t.segments,aA(t,e,i,t.children)),slicedSegments:e}:{segmentGroup:new ye(t.segments,t.children),slicedSegments:e}}function aA(t,n,e,i){let r={};for(let o of e)if(kd(t,n,o)&&!i[An(o)]){let a=new ye([],{});r[An(o)]=a}return g(g({},i),r)}function sA(t,n){let e={};e[K]=n;for(let i of t)if(i.path===""&&An(i)!==K){let r=new ye([],{});e[An(i)]=r}return e}function lA(t,n,e){return e.some(i=>kd(t,n,i)&&An(i)!==K)}function cA(t,n,e){return e.some(i=>kd(t,n,i))}function kd(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch==="full"?!1:e.path===""}function dA(t,n,e){return n.length===0&&!t.hasChildren()}var lp=class{},Ot=class{segmentGroup;constructor(n=null){this.segmentGroup=n}};function uA(t,n,e,i,r,o,a,s){return be(this,null,function*(){return new cp(t,n,e,i,r,a,o,s).recognize()})}var mA=31,cp=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(n,e,i,r,o,a,s,l){this.injector=n,this.configLoader=e,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=l,this.applyRedirects=new ap(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(g({},this.urlTree.queryParams))}noMatchError(n){return new y(4002,`'${n.segmentGroup}'`)}recognize(){return be(this,null,function*(){let n=Bw(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:i}=yield this.match(n),r=new St(i,e),o=new fs("",r),a=tx(i,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}})}match(n){return be(this,null,function*(){let e=new Vo([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),K,this.rootComponentType,null,{},this.injector),i=yield this.processSegmentGroup(this.injector,this.config,n,K,e);if(i instanceof kn)return this.absoluteRedirectCount++,this.absoluteRedirectCount>mA&&(this.allowRedirects=!1),this.urlTree=i.urlTree,this.queryParams=Object.freeze(g({},this.urlTree.queryParams)),this.match(i.urlTree.root);if(i instanceof Ot)throw this.noMatchError(i);return{children:i,rootSnapshot:e}})}processSegmentGroup(n,e,i,r,o){return be(this,null,function*(){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,e,i,o);let a=yield this.processSegment(n,e,i,i.segments,r,!0,o);return a instanceof Ot||a instanceof kn?a:a instanceof St?[a]:[]})}processChildren(n,e,i,r){return be(this,null,function*(){let o=[];for(let l of Object.keys(i.children))l==="primary"?o.unshift(l):o.push(l);let a=[];for(let l of o){let c=i.children[l],d=rA(e,l),m=yield this.processSegment(n,d,c,c.segments,l,!0,r);if(m instanceof Ot||m instanceof kn)return m;m instanceof St&&a.push(m)}let s=Sx(a);return fA(s),s})}processSegment(n,e,i,r,o,a,s){return be(this,null,function*(){for(let l of e)try{let c=yield this.processSegmentAgainstRoute(l._injector??n,e,l,i,r,o,a,s);if(c instanceof Ot)continue;return c}catch(c){if(px(c))continue;throw c}return dA(i,r)?new lp:new Ot(i)})}processSegmentAgainstRoute(n,e,i,r,o,a,s,l){return be(this,null,function*(){return An(i)!==a&&(a===K||!kd(r,o,i)||!i.children?.length&&!i.loadChildren||o.length===0&&!r.hasChildren())?new Ot:i.redirectTo===void 0?this.matchSegmentAgainstRoute(n,r,i,o,a,l):this.allowRedirects&&s?this.expandSegmentAgainstRouteUsingRedirect(n,r,e,i,o,a,l):new Ot})}expandSegmentAgainstRouteUsingRedirect(n,e,i,r,o,a,s){return be(this,null,function*(){let{matched:l,parameters:c,consumedSegments:d,positionalParamSegments:m,remainingSegments:h}=xx(e,r,o);if(!l)return new Ot;let f=this.createSnapshot(n,r,o,c,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let p=yield this.applyRedirects.applyRedirectCommands(d,r.redirectTo,m,wx(f),n);if(p instanceof kn)return p;let x=yield this.applyRedirects.lineralizeSegments(r,p);return this.processSegment(n,i,e,x.concat(h),a,!1,s)})}createSnapshot(n,e,i,r,o){let a=new Vo(i,r,this.queryParams,this.urlTree.fragment,gA(e),An(e),e.component??e._loadedComponent??null,e,bA(e),n),s=dp(a,o,this.paramsInheritanceStrategy);return a.params=s.params,a.data=s.data,a}matchSegmentAgainstRoute(n,e,i,r,o,a){return be(this,null,function*(){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=Le=>this.createSnapshot(n,i,Le.consumedSegments,Le.parameters,a),l=yield ld(oA(e,i,r,n,this.urlSerializer,s,this.abortSignal));if(i.path==="**"&&(e.children={}),!l?.matched)return new Ot;n=_x(i,n);let{routes:c}=yield this.getChildConfig(n,i,r),d=i._loadedInjector??n,{parameters:m,consumedSegments:h,remainingSegments:f}=l,p=this.createSnapshot(n,i,h,m,a),x=An(i)===o,{segmentGroup:C,slicedSegments:F}=x?Bw(e,h,f,c):{segmentGroup:e,slicedSegments:f};if(x&&F.length===0&&C.hasChildren()){let Le=yield this.processChildren(d,c,C,p);return Le instanceof Ot||Le instanceof kn?Le:new St(p,Le)}if(x&&c.length===0&&F.length===0)return new St(p,[]);let B=yield this.processSegment(d,c,C,F,x?K:o,!0,p);return B instanceof Ot||B instanceof kn?B:!x&&!(B instanceof St)?new Ot:new St(p,B instanceof St?[B]:[])})}getChildConfig(n,e,i){return be(this,null,function*(){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(yield ld(XT(n,e,i,this.urlSerializer,this.abortSignal))){let o=yield this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw nA(e)}return{routes:[],injector:n}})}};function fA(t){t.sort((n,e)=>n.value.outlet===K?-1:e.value.outlet===K?1:n.value.outlet.localeCompare(e.value.outlet))}function hA(t){let n=t.value.routeConfig;return n&&n.path===""}function Sx(t){let n=[],e=new Set;for(let r of t){if(!hA(r)){n.push(r);continue}let o=n.find(a=>r.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...r.children),e.add(o)):n.push(r)}for(let r of e){let o=Sx(r.children);n.push(new St(r.value,o))}let i=n.filter(r=>!e.has(r));return pA(i),i}function pA(t){let n=Object.create(null);t.forEach(e=>{let i=n[e.value.outlet];if(i){let r=i.url.map(a=>a.toString()).join("/"),o=e.value.url.map(a=>a.toString()).join("/");throw new y(4006,!1)}n[e.value.outlet]=e.value})}function gA(t){return t.data||{}}function bA(t){return t.resolve||{}}function vA(t,n,e,i,r,o,a){return lt(s=>be(null,null,function*(){let{state:l,tree:c}=yield uA(t,n,e,i,s.extractedUrl,r,o,a);return U(g({},s),{targetSnapshot:l,urlAfterRedirects:c})}))}function yA(t){return lt(n=>{let{targetSnapshot:e,guards:{canActivateChecks:i}}=n;if(!i.length)return R(n);let r=new Set(i.map(s=>s.route)),o=new Set;for(let s of r)if(!o.has(s))for(let l of Cx(s))o.add(l);let a=0;return Ve(o).pipe(no(s=>r.has(s)?_A(s,e,t):(s.data=dp(s,s.parent,t).resolve,R(void 0))),ht(()=>a++),_l(1),lt(s=>a===o.size?R(n):qe))})}function Cx(t){let n=t.children.map(e=>Cx(e)).flat();return[t,...n]}function _A(t,n,e){let i=t.routeConfig,r=i?.title!==void 0&&!cx(i)?U(g({},t._resolve),{[vs]:i.title}):t._resolve;return la(()=>(t.data=dp(t,t.parent,e).resolve,wA(r,t,n).pipe(I(o=>(t._resolvedData=o,t.data=g(g({},t.data),o),null)))))}function wA(t,n,e){let i=Yh(t);if(i.length===0)return R({});let r={};return Ve(i).pipe(lt(o=>xA(t[o],n,e).pipe(zn(),ht(a=>{if(a instanceof si)throw cs(new Ui,a);r[o]=a}))),_l(1),I(()=>r),yi(o=>px(o)?qe:sa(o)))}function xA(t,n,e){let i=n._environmentInjector,r=Ho(t,i),o=r.resolve?r.resolve(n,e):Xe(i,()=>r(n,e));return ys(o)}var Ex=new b("");function Dx(t){return Fe(n=>{let e=t(n);return e?Ve(e).pipe(I(()=>n)):R(n)})}var hp=(()=>{class t{buildTitle(e){let i,r=e.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===K);return i}getResolvedTitleForRoute(e){return e.data[vs]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:()=>u(Ix)})}return t})(),Ix=(()=>{class t extends hp{title;constructor(e){super(),this.title=e}updateTitle(e){let i=this.buildTitle(e);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||t)(T(Ow))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),$o=new b("",{factory:()=>({})}),xs=new b(""),Nx=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=u(gh);loadComponent(e,i){return be(this,null,function*(){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=be(this,null,function*(){try{let o=yield $w(Xe(e,()=>i.loadComponent())),a=yield Mx(wh(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=a,a}finally{this.componentLoaders.delete(i)}});return this.componentLoaders.set(i,r),r})}loadChildren(e,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=be(this,null,function*(){try{let o=yield kx(i,this.compiler,e,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i)}});return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function kx(t,n,e,i){return be(this,null,function*(){let r=yield $w(Xe(e,()=>t.loadChildren())),o=yield Mx(wh(r)),a;o instanceof Pc||Array.isArray(o)?a=o:a=yield n.compileModuleAsync(o),i&&i(t);let s,l,c=!1,d;return Array.isArray(a)?(l=a,c=!0):(s=a.create(e).injector,d=a,l=s.get(xs,[],{optional:!0,self:!0}).flat()),{routes:l.map(mp),injector:s,factory:d}})}function Mx(t){return be(this,null,function*(){return t})}var Md=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:()=>u(SA)})}return t})(),SA=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,i){return e}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),Tx=new b("");var CA=()=>{},Ax=new b(""),Rx=(()=>{class t{currentNavigation=W(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=W(null);events=new E;transitionAbortWithErrorSubject=new E;configLoader=u(Nx);environmentInjector=u(Ze);destroyRef=u(Re);urlSerializer=u(Uo);rootContexts=u(Fr);location=u(Mr);inputBindingEnabled=u(Nd,{optional:!0})!==null;titleStrategy=u(hp);options=u($o,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||IT;urlHandlingStrategy=u(Md);createViewTransition=u(Tx,{optional:!0});navigationErrorHandler=u(Ax,{optional:!0});routerResourcesFeature=u(Ex,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>R(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new yd(r)),i=r=>this.events.next(new _d(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.destroyed=!0,this.transitions?.complete()}handleNavigationRequest(e){let i=++this.navigationId;Q(()=>{this.transitions?.next(U(g({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Pe(null),this.transitions.pipe(me(i=>i!==null),Fe(i=>{let r=!0,o=!1,a=new AbortController,s=()=>!o&&this.currentTransition?.id===i.id;return R(i).pipe(Fe(l=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",ft.SupersededByNewNavigation),qe;this.currentTransition=i;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:l.id,initialUrl:l.rawUrl,extractedUrl:l.extractedUrl,targetBrowserUrl:typeof l.extras.browserUrl=="string"?this.urlSerializer.parse(l.extras.browserUrl):l.extras.browserUrl,trigger:l.source,extras:l.extras,previousNavigation:c?U(g({},c),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:l.routesRecognizeHandler,beforeActivateHandler:l.beforeActivateHandler});let d=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),m=l.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!d&&m!=="reload")return this.events.next(new ai(l.id,this.urlSerializer.serialize(l.rawUrl),"",hs.IgnoredSameUrlNavigation)),l.resolve(!1),qe;if(this.urlHandlingStrategy.shouldProcessUrl(l.rawUrl))return R(l).pipe(Fe(h=>(this.events.next(new Lr(h.id,this.urlSerializer.serialize(h.extractedUrl),h.source,h.restoredState)),h.id!==this.navigationId?qe:Promise.resolve(h))),vA(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),ht(h=>{i.targetSnapshot=h.targetSnapshot,i.urlAfterRedirects=h.urlAfterRedirects,this.currentNavigation.update(f=>(f.finalUrl=h.urlAfterRedirects,f)),this.events.next(new gs)}),Fe(h=>Ve(i.routesRecognizeHandler.deferredHandle??R(void 0)).pipe(I(()=>h))),ht(()=>{let h=new ps(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(h)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(l.currentRawUrl)){let{id:h,extractedUrl:f,source:p,restoredState:x,extras:C}=l,F=new Lr(h,this.urlSerializer.serialize(f),p,x);this.events.next(F);let B=sx(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=U(g({},l),{targetSnapshot:B,urlAfterRedirects:f,extras:U(g({},C),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(Le=>(Le.finalUrl=f,Le)),R(i)}else return this.events.next(new ai(l.id,this.urlSerializer.serialize(l.extractedUrl),"",hs.IgnoredByUrlHandlingStrategy)),l.resolve(!1),qe}),I(l=>{let c=new pd(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);return this.events.next(c),this.currentTransition=i=U(g({},l),{guards:RT(l.targetSnapshot,l.currentSnapshot,this.rootContexts)}),i}),$T(l=>this.events.next(l)),Fe(l=>{if(i.guardsResult=l.guardsResult,l.guardsResult&&typeof l.guardsResult!="boolean")throw cs(this.urlSerializer,l.guardsResult);let c=new gd(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot,!!l.guardsResult);if(this.events.next(c),!s())return qe;if(!l.guardsResult)return this.cancelNavigationTransition(l,"",ft.GuardRejected),qe;if(l.guards.canActivateChecks.length===0)return R(l);let d=new bd(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);if(this.events.next(d),!s())return qe;let m=!1;return R(l).pipe(yA(this.paramsInheritanceStrategy),ht({next:()=>{m=!0;let h=new vd(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(h)},complete:()=>{m||this.cancelNavigationTransition(l,"",ft.NoDataFromResolver)}}))}),Fe(l=>{let{newlyCreatedRoutes:c,state:d}=kT(e.routeReuseStrategy,l.targetSnapshot,l.currentRouterState);return this.currentTransition=i=l=U(g({},l),{targetRouterState:d,newlyCreatedRoutes:c}),this.currentNavigation.update(m=>(m.targetRouterState=d,m)),R(l)}),Fe(l=>{let c=R(l).pipe(eA(this.configLoader));if(!this.routerResourcesFeature)return c;let d=R(l).pipe(this.routerResourcesFeature.setupAndRunResources(a.signal));return vi([c,d]).pipe(I(()=>l))}),Dx(()=>this.afterPreactivation()),Fe(()=>{let{currentSnapshot:l,targetSnapshot:c}=i,d=this.createViewTransition?.(this.environmentInjector,l.root,c.root,i.hasUAVisualTransition);return d?Ve(d).pipe(I(()=>i)):R(i)}),je(1),Fe(l=>{r=!1,this.events.next(new jo);let c=i.beforeActivateHandler.deferredHandle;return c?Ve(c.then(()=>l)):R(l)}),ht(l=>{new op(e.routeReuseStrategy,i.targetRouterState,i.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),l.newlyCreatedRoutes?.clear(),s()&&(Ox(l.targetRouterState),o=!0,this.currentNavigation.update(c=>(c.abort=CA,c)),this.lastSuccessfulNavigation.set(Q(this.currentNavigation)),this.events.next(new Rn(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects))),this.titleStrategy?.updateTitle(l.targetRouterState.snapshot),l.resolve(!0))}),xe(gx(a.signal).pipe(me(()=>!o&&r),ht(()=>{this.cancelNavigationTransition(i,a.signal.reason+"",ft.Aborted)}))),ht({complete:()=>{o=!0}}),xe(this.transitionAbortWithErrorSubject.pipe(ht(l=>{throw l}))),sr(()=>{a.abort(),o||this.cancelNavigationTransition(i,"",ft.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),yi(l=>{if(o=!0,zw(i),this.destroyed||this.environmentInjector.destroyed)return i.resolve(!1),qe;if(l instanceof si&&(l=cs(this.urlSerializer,l)),hx(l))this.events.next(new Jt(i.id,this.urlSerializer.serialize(i.extractedUrl),l.message,l.cancellationCode)),AT(l)?this.events.next(new Bo(l.url,l.navigationBehaviorOptions)):i.resolve(!1);else{let c=new Pr(i.id,this.urlSerializer.serialize(i.extractedUrl),l,i.targetSnapshot??void 0);try{let d=Xe(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(d instanceof si){let{url:m,message:h,cancellationCode:f,navigationBehaviorOptions:p}=cs(this.urlSerializer,d);this.events.next(new Jt(i.id,this.urlSerializer.serialize(i.extractedUrl),h,f)),this.events.next(new Bo(m,p))}else throw this.events.next(c),l}catch(d){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(d)}}return qe}))}))}cancelNavigationTransition(e,i,r){if(zw(e),!this.destroyed&&!this.environmentInjector.destroyed){let o=new Jt(e.id,this.urlSerializer.serialize(e.extractedUrl),i,r);this.events.next(o)}e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=Q(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return e.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function EA(t){return t!==ls}function zw(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;Ox(t.targetRouterState)}function Ox(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var Fx=new b("");var Lx=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:()=>u(DA)})}return t})(),Dd=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}},DA=(()=>{class t extends Dd{static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),Td=(()=>{class t{urlSerializer=u(Uo);options=u($o,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=u(Mr);urlHandlingStrategy=u(Md);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new Bt;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:i,targetBrowserUrl:r}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,i):i,a=r??o;return a instanceof Bt?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:i,initialUrl:r}){i&&e?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=e):this.rawUrlTree=r}routerState=sx(null,u(Ze));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:()=>u(IA)})}return t})(),IA=(()=>{class t extends Td{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{e(i.url,i.state,"popstate",{replaceUrl:!0},i.hasUAVisualTransition)})})}handleRouterEvent(e,i){e instanceof Lr?this.updateStateMemento():e instanceof ai?this.commitTransition(i):e instanceof ps?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof jo?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof Jt?ux(e)?e.code===ft.Redirect&&this.routerState===i.targetRouterState&&this.resetInternalState(i):this.restoreHistory(i):e instanceof Pr?this.restoreHistory(i,!0):e instanceof Rn&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,i){let{extras:r,id:o}=i,{replaceUrl:a,state:s}=r;if(this.location.isCurrentPathEqualTo(e)||a){let l=this.browserPageId,c=g(g({},s),this.generateNgRouterState(o,l,i));this.location.replaceState(e,"",c)}else{let l=g(g({},s),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(e,"",l)}}restoreHistory(e,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0&&this.lastSuccessfulId!==-1?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,i,r){return this.canceledNavigationResolution==="computed"?g({navigationId:e,\u0275routerPageId:i},this.routerUrlState(r)):g({navigationId:e},this.routerUrlState(r))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function pp(t,n){t.events.pipe(me(e=>e instanceof Rn||e instanceof Jt||e instanceof Pr||e instanceof ai),I(e=>e instanceof Rn||e instanceof ai?0:(e instanceof Jt?e.code===ft.Redirect||e.code===ft.SupersededByNewNavigation:!1)?2:1),me(e=>e!==2),je(1)).subscribe(()=>{n()})}var Go=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=u(jc);stateManager=u(Td);options=u($o,{optional:!0})||{};pendingTasks=u(wn);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=u(Rx);urlSerializer=u(Uo);location=u(Mr);urlHandlingStrategy=u(Md);injector=u(Ze);_events=new E;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=u(Lx);injectorCleanup=u(Fx,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=u(xs,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!u(Nd,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.subscribeToNavigationEvents(),this.eventsSubscription.add(this.navigationTransitions.setupNavigations(this).subscribe({error:()=>{}}))}eventsSubscription=new we;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=Q(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof Jt&&i.code!==ft.Redirect&&i.code!==ft.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof Rn)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof Bo){let a=i.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),l=g({scroll:r.extras.scroll,focusReset:r.extras.focusReset,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||EA(r.source)},a);this.scheduleNavigation(s,ls,null,l,r.hasUAVisualTransition,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}NT(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),ls,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,i,r,o,a)=>{this.navigateToSyncWithBrowser(e,r,i,o,a)})}navigateToSyncWithBrowser(e,i,r,o,a){let s=r?.navigationId?r:null,l=r?.\u0275routerUrl??e;if(r?.\u0275routerUrl&&(o=U(g({},o),{browserUrl:e})),r){let d=g({},r);delete d.navigationId,delete d.\u0275routerPageId,delete d.\u0275routerUrl,Object.keys(d).length!==0&&(o.state=d)}let c=this.parseUrl(l);this.scheduleNavigation(c,i,s,o,a).catch(d=>{this.disposed||this.injector.get(Mt)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return Q(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(mp),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,i={}){let{relativeTo:r,queryParams:o,fragment:a,queryParamsHandling:s,preserveFragment:l}=i,c=l?this.currentUrlTree.fragment:a,d=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":d=g(g({},this.currentUrlTree.queryParams),o);break;case"preserve":d=this.currentUrlTree.queryParams;break;default:d=o||null}let m;try{let h=r?r.snapshot:this.routerState.snapshot.root;m=nx(h)}catch(h){(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),m=this.currentUrlTree.root}return ix(m,e,d,c??null,this.urlSerializer)}navigateByUrl(e,i={skipLocationChange:!1}){let r=Tn(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,ls,null,i)}navigate(e,i={skipLocationChange:!1}){return NA(e),this.navigateByUrl(this.createUrlTree(e,i),i)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch(i){return this.console.warn($t(4018,!1)),this.urlSerializer.parse("/")}}isActive(e,i){let r;if(i===!0?r=g({},Ww):i===!1?r=g({},cd):r=g(g({},cd),i),Tn(e))return Qh(this.currentUrlTree,e,r);let o=this.parseUrl(e);return Qh(this.currentUrlTree,o,r)}scheduleNavigation(e,i,r,o,a,s){if(this.disposed)return Promise.resolve(!1);let l,c,d;s?(l=s.resolve,c=s.reject,d=s.promise):d=new Promise((h,f)=>{l=h,c=f});let m=this.pendingTasks.add();return pp(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(m))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,hasUAVisualTransition:a,resolve:l,reject:c,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function NA(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new y(4008,!1)}var TA=(()=>{class t{router=u(Go);stateManager=u(Td);fragment=W("");queryParams=W({});path=W("");serializer=u(Uo);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof Rn&&this.updateState()})}updateState(){let{fragment:e,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new Bt(i)))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),Ad=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=u(new Nn("href"),{optional:!0});reactiveHref=Wc(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=i=>i==="preserve"||i==="merge";return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return Q(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return Q(this._target)}_target=W(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return Q(this._queryParams)}_queryParams=W(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return Q(this._fragment)}_fragment=W(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return Q(this._queryParamsHandling)}_queryParamsHandling=W(void 0);set state(e){this._state.set(e)}get state(){return Q(this._state)}_state=W(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return Q(this._info)}_info=W(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return Q(this._relativeTo)}_relativeTo=W(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return Q(this._preserveFragment)}_preserveFragment=W(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return Q(this._skipLocationChange)}_skipLocationChange=W(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return Q(this._replaceUrl)}_replaceUrl=W(!1);browserUrl=ji(void 0);scroll=ji(void 0);isAnchorElement;onChanges=new E;applicationErrorHandler=u(Mt);options=u($o,{optional:!0});reactiveRouterState=u(TA);constructor(e,i,r,o,a,s){this.router=e,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=a,this.locationStrategy=s;let l=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=l==="a"||l==="area"||!!(typeof customElements=="object"&&customElements.get(l)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=W(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(Tn(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(e,i,r,o,a){let s=this.urlTree;if(s===null||this.isAnchorElement&&(e!==0||i||r||o||a||typeof this.target=="string"&&this.target!="_self"))return!0;let l=this.browserUrl(),c=this.scroll(),d=g(g({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},l!==void 0&&{browserUrl:l}),c!==void 0&&{scroll:c});return this.router.navigateByUrl(s,d)?.catch(m=>{this.applicationErrorHandler(m)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,e,i):r.removeAttribute(o,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:Tn(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return Q(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??"":null}static \u0275fac=function(i){return new(i||t)(ue(Go),ue(oi),Ba("tabindex"),ue(ze),ue($),ue(Ao))};static \u0275dir=O({type:t,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&ee("click",function(a){return r.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),i&2&&ge("href",r.reactiveHref(),Hf)("target",r._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",ae],skipLocationChange:[2,"skipLocationChange","skipLocationChange",ae],replaceUrl:[2,"replaceUrl","replaceUrl",ae],browserUrl:[1,"browserUrl"],scroll:[1,"scroll"],routerLink:"routerLink"},features:[Ke]})}return t})();var AA=new b("");function gp(t,...n){return Gt([{provide:xs,multi:!0,useValue:t},{provide:oi,useFactory:RA},{provide:qa,multi:!0,useFactory:OA},n.map(e=>e.\u0275providers)])}function RA(){return u(Go).routerState.root}function OA(){let t=u(se);return n=>{let e=t.get(wt);if(n!==e.components[0])return;let i=t.get(Go),r=t.get(FA);t.get(LA)===1&&i.initialNavigation(),t.get(PA,null,{optional:!0})?.setUpPreloading(),t.get(AA,null,{optional:!0})?.init(),i.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var FA=new b("",{factory:()=>new E}),LA=new b("",{factory:()=>1});var PA=new b("");var bp="Service workers are disabled or not supported by this browser",Wo=class{serviceWorker;worker;registration;events;constructor(n,e){if(this.serviceWorker=n,!n)this.worker=this.events=this.registration=new M(i=>i.error(new y(5601,!1)));else{let i=null,r=new E;this.worker=new M(c=>(i!==null&&c.next(i),r.subscribe(d=>c.next(d))));let o=()=>{let{controller:c}=n;c!==null&&(i=c,r.next(i))};n.addEventListener("controllerchange",o),o(),this.registration=this.worker.pipe(Fe(()=>n.getRegistration().then(c=>{if(!c)throw new y(5601,!1);return c})));let a=new E;this.events=a.asObservable();let s=c=>{let{data:d}=c;d?.type&&a.next(d)};n.addEventListener("message",s),e?.get(wt,null,{optional:!0})?.onDestroy(()=>{n.removeEventListener("controllerchange",o),n.removeEventListener("message",s)})}}postMessage(n,e){return new Promise(i=>{this.worker.pipe(je(1)).subscribe(r=>{r.postMessage(g({action:n},e)),i()})})}postMessageWithOperation(n,e,i){let r=this.waitForOperationCompleted(i),o=this.postMessage(n,e);return Promise.all([o,r]).then(([,a])=>a)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(n){let e;return typeof n=="string"?e=i=>i.type===n:e=i=>n.includes(i.type),this.events.pipe(me(e))}nextEventOfType(n){return this.eventsOfType(n).pipe(je(1))}waitForOperationCompleted(n){return new Promise((e,i)=>{this.eventsOfType("OPERATION_COMPLETED").pipe(me(r=>r.nonce===n),je(1),I(r=>{if(r.result!==void 0)return r.result;throw new Error(r.error)})).subscribe({next:e,error:i})})}get isEnabled(){return!!this.serviceWorker}},VA=(()=>{class t{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new E;constructor(e){if(this.sw=e,!e.isEnabled){this.messages=Bn,this.notificationClicks=Bn,this.notificationCloses=Bn,this.pushSubscriptionChanges=Bn,this.subscription=Bn;return}this.messages=this.sw.eventsOfType("PUSH").pipe(I(r=>r.data)),this.notificationClicks=this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(I(r=>r.data)),this.notificationCloses=this.sw.eventsOfType("NOTIFICATION_CLOSE").pipe(I(r=>r.data)),this.pushSubscriptionChanges=this.sw.eventsOfType("PUSH_SUBSCRIPTION_CHANGE").pipe(I(r=>r.data)),this.pushManager=this.sw.registration.pipe(I(r=>r.pushManager));let i=this.pushManager.pipe(Fe(r=>r.getSubscription()));this.subscription=new M(r=>{let o=i.subscribe(r),a=this.subscriptionChanges.subscribe(r);return()=>{o.unsubscribe(),a.unsubscribe()}})}requestSubscription(e){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(bp));let i={userVisibleOnly:!0},r=this.decodeBase64(e.serverPublicKey.replace(/_/g,"/").replace(/-/g,"+")),o=new Uint8Array(new ArrayBuffer(r.length));for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return i.applicationServerKey=o,new Promise((a,s)=>{this.pushManager.pipe(Fe(l=>l.subscribe(i)),je(1)).subscribe({next:l=>{this.subscriptionChanges.next(l),a(l)},error:s})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(bp));let e=i=>{if(i===null)throw new y(5602,!1);return i.unsubscribe().then(r=>{if(!r)throw new y(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((i,r)=>{this.subscription.pipe(je(1),Fe(e)).subscribe({next:i,error:r})})}decodeBase64(e){return atob(e)}static \u0275fac=function(i){return new(i||t)(T(Wo))};static \u0275prov=G({token:t,factory:t.\u0275fac})}return t})(),vp=(()=>{class t{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(e){if(this.sw=e,!e.isEnabled){this.versionUpdates=Bn,this.unrecoverable=Bn;return}this.versionUpdates=this.sw.eventsOfType(["VERSION_DETECTED","VERSION_INSTALLATION_FAILED","VERSION_READY","NO_NEW_VERSION_DETECTED"]),this.unrecoverable=this.sw.eventsOfType("UNRECOVERABLE_STATE")}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(bp));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let e=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation("CHECK_FOR_UPDATES",{nonce:e},e).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new y(5601,!1));let e=this.sw.generateNonce();return this.sw.postMessageWithOperation("ACTIVATE_UPDATE",{nonce:e},e)}static \u0275fac=function(i){return new(i||t)(T(Wo))};static \u0275prov=G({token:t,factory:t.\u0275fac})}return t})(),Vx=new b("");function jA(){let t=u(Ss);if(!("serviceWorker"in navigator&&t.enabled!==!1))return;let n=u(Vx),e=u(D),i=u(wt);e.runOutsideAngular(()=>{let r=navigator.serviceWorker,o=()=>r.controller?.postMessage({action:"INITIALIZE"});r.addEventListener("controllerchange",o),i.onDestroy(()=>{r.removeEventListener("controllerchange",o)})}),e.runOutsideAngular(()=>{let r,{registrationStrategy:o}=t;if(typeof o=="function")r=new Promise(a=>o().subscribe(()=>a()));else{let[a,...s]=(o||"registerWhenStable:30000").split(":");switch(a){case"registerImmediately":r=Promise.resolve();break;case"registerWithDelay":r=Px(+s[0]||0);break;case"registerWhenStable":r=Promise.race([i.whenStable(),Px(+s[0])]);break;default:throw new y(5600,!1)}}r.then(()=>{i.destroyed||navigator.serviceWorker.register(n,{scope:t.scope,updateViaCache:t.updateViaCache,type:t.type}).catch(a=>console.error($t(5604,!1)))})})}function Px(t){return new Promise(n=>setTimeout(n,t))}function BA(){let t=u(Ss),n=u(se),e=!0;return new Wo(e&&t.enabled!==!1?navigator.serviceWorker:void 0,n)}var Ss=class{enabled;updateViaCache;type;scope;registrationStrategy};function jx(t,n={}){return Gt([VA,vp,{provide:Vx,useValue:t},{provide:Ss,useValue:n},{provide:Wo,useFactory:BA},Vc(jA)])}var yp;try{yp=typeof Intl<"u"&&Intl.v8BreakIterator}catch(t){yp=!1}var Me=(()=>{class t{_platformId=u(wr);isBrowser=this._platformId?pw(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||yp)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function _p(t){return Array.isArray(t)?t:[t]}var Bx=new Set,Vr,Rd=(()=>{class t{_platform=u(Me);_nonce=u(Ti,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):UA}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&zA(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function zA(t,n){if(!Bx.has(t))try{Vr||(Vr=document.createElement("style"),n&&Vr.setAttribute("nonce",n),Vr.setAttribute("type","text/css"),document.head.appendChild(Vr)),Vr.sheet&&(Vr.sheet.insertRule(`@media ${t.replace(/[{}]/g,"")} {body{ }}`,0),Bx.add(t))}catch(e){console.error(e)}}function UA(t){return{matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}var wp=(()=>{class t{_mediaMatcher=u(Rd);_zone=u(D);_queries=new Map;_destroySubject=new E;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return zx(_p(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let r=zx(_p(e)).map(a=>this._registerQuery(a).observable),o=vi(r);return o=vn(o.pipe(je(1)),o.pipe(ma(1),or(0))),o.pipe(I(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:c})=>{s.matches=s.matches||l,s.breakpoints[c]=l}),s}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let i=this._mediaMatcher.matchMedia(e),o={observable:new M(a=>{let s=l=>this._zone.run(()=>a.next(l));return i.addListener(s),()=>{i.removeListener(s)}}).pipe(rn(i),I(({matches:a})=>({query:e,matches:a})),xe(this._destroySubject)),mql:i};return this._queries.set(e,o),o}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function zx(t){return t.map(n=>n.split(",")).reduce((n,e)=>n.concat(e)).map(n=>n.trim())}function Ux(t){t||(t=u(Re));let n=new M(e=>{if(t.destroyed){e.next();return}return t.onDestroy(e.next.bind(e))});return e=>e.pipe(xe(n))}var HA=360*60*1e3,Hx=(()=>{class t{constructor(){this.updates=u(vp)}checkForUpdates(){this.updates.isEnabled&&(this.updateSubscription=da(HA).subscribe(()=>this.updates.checkForUpdate()),this.availableSubscription=this.updates.versionUpdates.pipe(me(e=>e.type==="VERSION_READY")).subscribe(()=>{this.updates.activateUpdate().then(()=>document.location.reload())}))}ngOnDestroy(){this.updateSubscription?.unsubscribe(),this.updateSubscription=void 0,this.availableSubscription?.unsubscribe(),this.availableSubscription=void 0}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}}return t})();var fn=(function(t){return t[t.NORMAL=0]="NORMAL",t[t.NEGATED=1]="NEGATED",t[t.INVERTED=2]="INVERTED",t})(fn||{}),Od,jr;function $x(){if(jr==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return jr=!1,jr;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)jr=!0;else{let t=Element.prototype.scrollTo;t?jr=!/\{\s*\[native code\]\s*\}/.test(t.toString()):jr=!1}}return jr}function qo(){if(typeof document!="object"||!document)return fn.NORMAL;if(Od==null){let t=document.createElement("div"),n=t.style;t.dir="rtl",n.width="1px",n.overflow="auto",n.visibility="hidden",n.pointerEvents="none",n.position="absolute";let e=document.createElement("div"),i=e.style;i.width="2px",i.height="1px",t.appendChild(e),document.body.appendChild(t),Od=fn.NORMAL,t.scrollLeft===0&&(t.scrollLeft=1,Od=t.scrollLeft===0?fn.NEGATED:fn.INVERTED),t.remove()}return Od}var xp;function Gx(){if(xp==null){let t=typeof document<"u"?document.head:null;xp=!!(t&&(t.createShadowRoot||t.attachShadow))}return xp}function Sp(t){if(Gx()){let n=t.getRootNode?t.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function hn(t){if(t.composedPath)try{return t.composedPath()[0]}catch(n){}return t.target}var Cs;function Wx(){if(Cs==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>Cs=!0}))}finally{Cs=Cs||!1}return Cs}function Zo(t){return Wx()?t:!!t.capture}var Ko,qx=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function Cp(){if(Ko)return Ko;if(typeof document!="object"||!document)return Ko=new Set(qx),Ko;let t=document.createElement("input");return Ko=new Set(qx.filter(n=>(t.setAttribute("type",n),t.type===n))),Ko}var GA=new b("cdk-dir-doc",{providedIn:"root",factory:()=>u(ne)}),WA=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Zx(t){let n=t?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?WA.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var li=(()=>{class t{get value(){return this.valueSignal()}valueSignal=W("ltr");change=new J;constructor(){let e=u(GA,{optional:!0});if(e){let i=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(Zx(i||r||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var qA=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return t})(),Kx=(()=>{class t{_elementRef=u($);_platform=u(Me);_document=u(ne);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["mat-toolbar-row"]]];return A({type:t,selectors:[["mat-toolbar"]],contentQueries:function(o,a,s){if(o&1&&xt(s,qA,5),o&2){let l;q(l=Z())&&(a._toolbarRows=l)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(o,a){o&2&&(ei(a.color?"mat-"+a.color:""),V("mat-toolbar-multiple-rows",a._toolbarRows.length>0)("mat-toolbar-single-row",a._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:["*","mat-toolbar-row"],decls:2,vars:0,template:function(o,a){o&1&&(ke(e),P(0),P(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return t})();function Es(t){return t.buttons===0||t.detail===0}function Ds(t){let n=t.touches&&t.touches[0]||t.changedTouches&&t.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}function Ct(t){return t instanceof $?t.nativeElement:t}var Yx=new b("cdk-input-modality-detector-options"),Qx={ignoreKeys:[18,17,224,91,16]},Xx=650,Ep={passive:!0,capture:!0},Jx=(()=>{class t{_platform=u(Me);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Pe(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(i=>i===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=hn(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<Xx||(this._modality.next(Es(e)?"keyboard":"mouse"),this._mostRecentTarget=hn(e))};_onTouchstart=e=>{if(Ds(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=hn(e)};constructor(){let e=u(D),i=u(ne),r=u(Yx,{optional:!0});if(this._options=g(g({},Qx),r),this.modalityDetected=this._modality.pipe(ma(1)),this.modalityChanged=this.modalityDetected.pipe(ar()),this._platform.isBrowser){let o=u(gt).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(i,"keydown",this._onKeydown,Ep),o.listen(i,"mousedown",this._onMousedown,Ep),o.listen(i,"touchstart",this._onTouchstart,Ep)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),Is=(function(t){return t[t.IMMEDIATE=0]="IMMEDIATE",t[t.EVENTUAL=1]="EVENTUAL",t})(Is||{}),e0=new b("cdk-focus-monitor-default-options"),Fd=Zo({passive:!0,capture:!0}),ci=(()=>{class t{_ngZone=u(D);_platform=u(Me);_inputModalityDetector=u(Jx);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=u(ne);_stopInputModalityDetector=new E;constructor(){let e=u(e0,{optional:!0});this._detectionMode=e?.detectionMode||Is.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let i=hn(e);for(let r=i;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,i=!1){let r=Ct(e);if(!this._platform.isBrowser||r.nodeType!==1)return R();let o=Sp(r)||this._document,a=this._elementInfo.get(r);if(a)return i&&(a.checkChildren=!0),a.subject;let s={checkChildren:i,subject:new E,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let i=Ct(e),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r))}focusVia(e,i,r){let o=Ct(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,i,l)):(this._setOrigin(i),typeof o.focus=="function"&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,i)=>this.stopMonitoring(i))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===Is.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,i){e.classList.toggle("cdk-focused",!!i),e.classList.toggle("cdk-touch-focused",i==="touch"),e.classList.toggle("cdk-keyboard-focused",i==="keyboard"),e.classList.toggle("cdk-mouse-focused",i==="mouse"),e.classList.toggle("cdk-program-focused",i==="program")}_setOrigin(e,i=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&i,this._detectionMode===Is.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?Xx:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,i){let r=this._elementInfo.get(i),o=hn(e);!r||!r.checkChildren&&i!==o||this._originChanged(i,this._getFocusOrigin(o),r)}_onBlur(e,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&e.relatedTarget instanceof Node&&i.contains(e.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null))}_emitOrigin(e,i){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(i))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let i=e.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener("focus",this._rootNodeFocusAndBlurListener,Fd),i.addEventListener("blur",this._rootNodeFocusAndBlurListener,Fd)}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(xe(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let i=e.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener("focus",this._rootNodeFocusAndBlurListener,Fd),i.removeEventListener("blur",this._rootNodeFocusAndBlurListener,Fd),this._rootNodeFocusListenerCount.delete(i))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,i,r){this._setClasses(e,i),this._emitOrigin(r,i),this._lastFocusOrigin=i}_getClosestElementsInfo(e){let i=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&i.push([o,r])}),i}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!i||i===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(i))return!0}return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var Ld=new WeakMap,Et=(()=>{class t{_appRef;_injector=u(se);_environmentInjector=u(Ze);load(e){let i=this._appRef=this._appRef||this._injector.get(wt),r=Ld.get(i);r||(r={loaders:new Set,refs:[]},Ld.set(i,r),i.onDestroy(()=>{Ld.get(i)?.refs.forEach(o=>o.destroy()),Ld.delete(i)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(sw(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var t0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return t})();var Vd=(()=>{class t{_platform=u(Me);isDisabled(e){return e.hasAttribute("disabled")}isVisible(e){return KA(e)&&getComputedStyle(e).visibility==="visible"}isTabbable(e){if(!this._platform.isBrowser)return!1;let i=ZA(iR(e));if(i&&(n0(i)===-1||!this.isVisible(i)))return!1;let r=e.nodeName.toLowerCase(),o=n0(e);return e.hasAttribute("contenteditable")?o!==-1:r==="iframe"||r==="object"||this._platform.WEBKIT&&this._platform.IOS&&!tR(e)?!1:r==="audio"?e.hasAttribute("controls")?o!==-1:!1:r==="video"?o===-1?!1:o!==null?!0:this._platform.FIREFOX||e.hasAttribute("controls"):e.tabIndex>=0}isFocusable(e,i){return nR(e)&&!this.isDisabled(e)&&(i?.ignoreInert||!e.closest?.("[inert]"))&&(i?.ignoreVisibility||this.isVisible(e))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function ZA(t){try{return t.frameElement}catch(n){return null}}function KA(t){return!!(t.offsetWidth||t.offsetHeight||typeof t.getClientRects=="function"&&t.getClientRects().length)}function YA(t){let n=t.nodeName.toLowerCase();return n==="input"||n==="select"||n==="button"||n==="textarea"}function QA(t){return JA(t)&&t.type=="hidden"}function XA(t){return eR(t)&&t.hasAttribute("href")}function JA(t){return t.nodeName.toLowerCase()=="input"}function eR(t){return t.nodeName.toLowerCase()=="a"}function i0(t){if(!t.hasAttribute("tabindex")||t.tabIndex===void 0)return!1;let n=t.getAttribute("tabindex");return!!(n&&!isNaN(parseInt(n,10)))}function n0(t){if(!i0(t))return null;let n=parseInt(t.getAttribute("tabindex")||"",10);return isNaN(n)?-1:n}function tR(t){let n=t.nodeName.toLowerCase(),e=n==="input"&&t.type;return e==="text"||e==="password"||n==="select"||n==="textarea"}function nR(t){return QA(t)?!1:YA(t)||XA(t)||t.hasAttribute("contenteditable")||i0(t)}function iR(t){return t.ownerDocument&&t.ownerDocument.defaultView||window}var Pd=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(n){this._enabled=n,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_enabled=!0;constructor(n,e,i,r,o=!1,a){this._element=n,this._checker=e,this._ngZone=i,this._document=r,this._injector=a,o||this.attachAnchors()}destroy(){let n=this._startAnchor,e=this._endAnchor;n&&(n.removeEventListener("focus",this.startAnchorListener),n.remove()),e&&(e.removeEventListener("focus",this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(n)))})}focusFirstTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(n)))})}focusLastTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(n)))})}_getRegionBoundary(n){let e=this._element.querySelectorAll(`[cdk-focus-region-${n}], [cdkFocusRegion${n}], [cdk-focus-${n}]`);return n=="start"?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(n){let e=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(e){if(!this._checker.isFocusable(e)){let i=this._getFirstTabbableElement(e);return i?.focus(n),!!i}return e.focus(n),!0}return this.focusFirstTabbableElement(n)}focusFirstTabbableElement(n){let e=this._getRegionBoundary("start");return e&&e.focus(n),!!e}focusLastTabbableElement(n){let e=this._getRegionBoundary("end");return e&&e.focus(n),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let i=0;i<e.length;i++){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[i]):null;if(r)return r}return null}_getLastTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let i=e.length-1;i>=0;i--){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[i]):null;if(r)return r}return null}_createAnchor(){let n=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,n),n.classList.add("cdk-visually-hidden"),n.classList.add("cdk-focus-trap-anchor"),n.setAttribute("aria-hidden","true"),n}_toggleAnchorTabIndex(n,e){n?e.setAttribute("tabindex","0"):e.removeAttribute("tabindex")}toggleAnchors(n){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_executeOnStable(n){Dn(n,{injector:this._injector})}},Dp=(()=>{class t{_checker=u(Vd);_ngZone=u(D);_document=u(ne);_injector=u(se);constructor(){u(Et).load(t0)}create(e,i=!1){return new Pd(e,this._checker,this._ngZone,this._document,i,this._injector)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();function Hi(t,n=0){return r0(t)?Number(t):arguments.length===2?n:0}function r0(t){return!isNaN(parseFloat(t))&&!isNaN(Number(t))}function rR(t){if(t.type==="characterData"&&t.target instanceof Comment)return!0;if(t.type==="childList"){for(let n=0;n<t.addedNodes.length;n++)if(!(t.addedNodes[n]instanceof Comment))return!1;for(let n=0;n<t.removedNodes.length;n++)if(!(t.removedNodes[n]instanceof Comment))return!1;return!0}return!1}var oR=(()=>{class t{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),aR=(()=>{class t{_mutationObserverFactory=u(oR);_observedElements=new Map;_ngZone=u(D);ngOnDestroy(){this._observedElements.forEach((e,i)=>this._cleanupObserver(i))}observe(e){let i=Ct(e);return new M(r=>{let a=this._observeElement(i).pipe(I(s=>s.filter(l=>!rR(l))),me(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{a.unsubscribe(),this._unobserveElement(i)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let i=new E,r=this._mutationObserverFactory.create(o=>i.next(o));r&&r.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:r,stream:i,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:i,stream:r}=this._observedElements.get(e);i&&i.disconnect(),r.complete(),this._observedElements.delete(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),o0=(()=>{class t{_contentObserver=u(aR);_elementRef=u($);event=new J;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=Hi(e),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(or(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",ae],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return t})();var jd;function sR(){if(jd===void 0&&(jd=null,typeof window<"u")){let t=window;if(t.trustedTypes!==void 0)try{jd=t.trustedTypes.createPolicy("angular#components",{createHTML:n=>n})}catch(n){console.error(n)}}return jd}function Yo(t){return sR()?.createHTML(t)||t}function Bd(t,...n){return n.length?n.some(e=>t[e]):t.altKey||t.shiftKey||t.ctrlKey||t.metaKey}var a0=new Map,Ut=class t{_appId=u(_r);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){this._appId!=="ng"&&(n+=this._appId);let i=a0.get(n);return i===void 0?i=0:i++,a0.set(n,i),`${n}${e?t._infix+"-":""}${i}`}static \u0275fac=function(e){return new(e||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})};var lR=new b("MATERIAL_ANIMATIONS"),s0=null;function cR(){return u(lR,{optional:!0})?.animationsDisabled||u(Vm,{optional:!0})==="NoopAnimations"?"di-disabled":(s0??=u(Rd).matchMedia("(prefers-reduced-motion)").matches,s0?"reduced-motion":"enabled")}function st(){return cR()!=="enabled"}function tt(t){return t!=null&&`${t}`!="false"}var en=(function(t){return t[t.FADING_IN=0]="FADING_IN",t[t.VISIBLE=1]="VISIBLE",t[t.FADING_OUT=2]="FADING_OUT",t[t.HIDDEN=3]="HIDDEN",t})(en||{}),Ip=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=en.HIDDEN;constructor(n,e,i,r=!1){this._renderer=n,this.element=e,this.config=i,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},l0=Zo({passive:!0,capture:!0}),Np=class{_events=new Map;addHandler(n,e,i,r){let o=this._events.get(e);if(o){let a=o.get(i);a?a.add(r):o.set(i,new Set([r]))}else this._events.set(e,new Map([[i,new Set([r])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,l0)})}removeHandler(n,e,i){let r=this._events.get(n);if(!r)return;let o=r.get(e);o&&(o.delete(i),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,l0)))}_delegateEventHandler=n=>{let e=hn(n);e&&this._events.get(n.type)?.forEach((i,r)=>{(r===e||r.contains(e))&&i.forEach(o=>o.handleEvent(n))})}},Ns={enterDuration:225,exitDuration:150},dR=800,c0=Zo({passive:!0,capture:!0}),d0=["mousedown","touchstart"],u0=["mouseup","mouseleave","touchend","touchcancel"],uR=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return t})(),Br=class t{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Np;constructor(n,e,i,r,o){this._target=n,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=Ct(i)),o&&o.get(Et).load(uR)}fadeInRipple(n,e,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=g(g({},Ns),i.animation);i.centered&&(n=r.left+r.width/2,e=r.top+r.height/2);let a=i.radius||mR(n,e,r),s=n-r.left,l=e-r.top,c=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${l-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,i.color!=null&&(d.style.backgroundColor=i.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let m=window.getComputedStyle(d),h=m.transitionProperty,f=m.transitionDuration,p=h==="none"||f==="0s"||f==="0s, 0s"||r.width===0&&r.height===0,x=new Ip(this,d,i,p);d.style.transform="scale3d(1, 1, 1)",x.state=en.FADING_IN,i.persistent||(this._mostRecentTransientRipple=x);let C=null;return!p&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let F=()=>{C&&(C.fallbackTimer=null),clearTimeout(Le),this._finishRippleTransition(x)},B=()=>this._destroyRipple(x),Le=setTimeout(B,c+100);d.addEventListener("transitionend",F),d.addEventListener("transitioncancel",B),C={onTransitionEnd:F,onTransitionCancel:B,fallbackTimer:Le}}),this._activeRipples.set(x,C),(p||!c)&&this._finishRippleTransition(x),x}fadeOutRipple(n){if(n.state===en.FADING_OUT||n.state===en.HIDDEN)return;let e=n.element,i=g(g({},Ns),n.config.animation);e.style.transitionDuration=`${i.exitDuration}ms`,e.style.opacity="0",n.state=en.FADING_OUT,(n._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=Ct(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,d0.forEach(i=>{t._eventManager.addHandler(this._ngZone,i,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{u0.forEach(e=>{this._triggerElement.addEventListener(e,this,c0)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===en.FADING_IN?this._startFadeOutTransition(n):n.state===en.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:i}=n.config;n.state=en.VISIBLE,!i&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=en.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=Es(n),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+dR;!this._target.rippleDisabled&&!e&&!i&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Ds(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let i=0;i<e.length;i++)this.fadeInRipple(e[i].clientX,e[i].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===en.VISIBLE||n.config.terminateOnPointerUp&&n.state===en.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(d0.forEach(e=>t._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(u0.forEach(e=>n.removeEventListener(e,this,c0)),this._pointerUpEventsRegistered=!1))}};function mR(t,n,e){let i=Math.max(Math.abs(t-e.left),Math.abs(t-e.right)),r=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(i*i+r*r)}var ks=new b("mat-ripple-global-options"),zd=(()=>{class t{_elementRef=u($);_animationsDisabled=st();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=u(D),i=u(Me),r=u(ks,{optional:!0}),o=u(se);this._globalOptions=r||{},this._rippleRenderer=new Br(this,e,this._elementRef,i,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:g(g(g({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,i=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,i,g(g({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,g(g({},this.rippleConfig),e))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(i,r){i&2&&V("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return t})();var fR={capture:!0},hR=["focus","mousedown","mouseenter","touchstart"],kp="mat-ripple-loader-uninitialized",Mp="mat-ripple-loader-class-name",m0="mat-ripple-loader-centered",Ud="mat-ripple-loader-disabled",f0=(()=>{class t{_document=u(ne);_animationsDisabled=st();_globalRippleOptions=u(ks,{optional:!0});_platform=u(Me);_ngZone=u(D);_injector=u(se);_eventCleanups;_hosts=new Map;constructor(){let e=u(gt).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>hR.map(i=>e.listen(this._document,i,this._onInteraction,fR)))}ngOnDestroy(){let e=this._hosts.keys();for(let i of e)this.destroyRipple(i);this._eventCleanups.forEach(i=>i())}configureRipple(e,i){e.setAttribute(kp,this._globalRippleOptions?.namespace??""),(i.className||!e.hasAttribute(Mp))&&e.setAttribute(Mp,i.className||""),i.centered&&e.setAttribute(m0,""),i.disabled&&e.setAttribute(Ud,"")}setDisabled(e,i){let r=this._hosts.get(e);if(r){let o=i||this._isGloballyDisabled();r.target.rippleDisabled=o,!o&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))}else i?e.setAttribute(Ud,""):e.removeAttribute(Ud)}_onInteraction=e=>{let i=hn(e);if(i instanceof HTMLElement){let r=i.closest(`[${kp}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let i=this._document.createElement("span");i.classList.add("mat-ripple",e.getAttribute(Mp)),e.append(i);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??Ns.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??Ns.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||e.hasAttribute(Ud),rippleConfig:{centered:e.hasAttribute(m0),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new Br(s,this._ngZone,i,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:c}),e.removeAttribute(kp)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(e){let i=this._hosts.get(e);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var $i=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["structural-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return t})();var pR=new b("MAT_BUTTON_CONFIG");function h0(t){return t==null?void 0:Kc(t)}var Hd=(()=>{class t{_elementRef=u($);_ngZone=u(D);_animationsDisabled=st();_config=u(pR,{optional:!0});_focusMonitor=u(ci);_cleanupClick;_renderer=u(ze);_rippleLoader=u(f0);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=ji(!1,{transform:ae});constructor(){u(Et).load($i);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",i){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,i):this._elementRef.nativeElement.focus(i)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(i,r){i&2&&(ge("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),ei(r.color?"mat-"+r.color:""),V("mat-mdc-button-progress-indicator-shown",r.showProgress())("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",ae],disabled:[2,"disabled","disabled",ae],ariaDisabled:[2,"aria-disabled","ariaDisabled",ae],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ae],tabIndex:[2,"tabIndex","tabIndex",h0],_tabindex:[2,"tabindex","_tabindex",h0],showProgress:[1,"showProgress"]}})}return t})();var p0=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),zr=(()=>{class t extends Hd{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=gR(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?p0.get(this._appearance):null,o=p0.get(e);r&&i.remove(...r),i.add(...o),this._appearance=e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],i=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function r(o,a){o&1&&(rt(0,"div",2),P(1,3),ot())}return A({type:t,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[he],ngContentSelectors:i,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(ke(e),At(0,"span",0),P(1),rt(2,"span",1),P(3,1),ot(),P(4,2),le(5,r,2,0,"div",2),At(6,"span",3)(7,"span",4)),a&2&&(V("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),S(5),ce(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return t})();function gR(t){return t.hasAttribute("mat-raised-button")?"elevated":t.hasAttribute("mat-stroked-button")?"outlined":t.hasAttribute("mat-flat-button")?"filled":t.hasAttribute("mat-button")?"text":null}var Tp=(()=>{class t extends Hd{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["","progressIndicator",""]]],i=["*","[progressIndicator]"];function r(o,a){o&1&&(rt(0,"div",1),P(1,1),ot())}return A({type:t,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[he],ngContentSelectors:i,decls:5,vars:1,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(ke(e),At(0,"span",0),P(1),le(2,r,2,0,"div",1),At(3,"span",2)(4,"span",3)),a&2&&(S(2),ce(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return t})();function g0(t){return Error(`Unable to find icon with the name "${t}"`)}function bR(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function b0(t){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${t}".`)}function v0(t){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${t}".`)}var di=class{url;svgText;options;svgElement=null;constructor(n,e,i){this.url=n,this.svgText=e,this.options=i}},_0=(()=>{class t{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(e,i,r,o){this._httpClient=e,this._sanitizer=i,this._errorHandler=o,this._document=r}addSvgIcon(e,i,r){return this.addSvgIconInNamespace("",e,i,r)}addSvgIconLiteral(e,i,r){return this.addSvgIconLiteralInNamespace("",e,i,r)}addSvgIconInNamespace(e,i,r,o){return this._addSvgIconConfig(e,i,new di(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,i,r,o){let a=this._sanitizer.sanitize(Se.HTML,r);if(!a)throw v0(r);let s=Yo(a);return this._addSvgIconConfig(e,i,new di("",s,o))}addSvgIconSet(e,i){return this.addSvgIconSetInNamespace("",e,i)}addSvgIconSetLiteral(e,i){return this.addSvgIconSetLiteralInNamespace("",e,i)}addSvgIconSetInNamespace(e,i,r){return this._addSvgIconSetConfig(e,new di(i,null,r))}addSvgIconSetLiteralInNamespace(e,i,r){let o=this._sanitizer.sanitize(Se.HTML,i);if(!o)throw v0(i);let a=Yo(o);return this._addSvgIconSetConfig(e,new di("",a,r))}registerFontClassAlias(e,i=e){return this._fontCssClassesByAlias.set(e,i),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=yR(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let i=this._sanitizer.sanitize(Se.RESOURCE_URL,e);if(!i)throw b0(e);let r=this._cachedIconsByUrl.get(i);return r?R($d(r)):this._loadSvgIconFromConfig(new di(e,null)).pipe(ht(o=>this._cachedIconsByUrl.set(i,o)),I(o=>$d(o)))}getNamedSvgIcon(e,i=""){let r=y0(i,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(i,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(i);return a?this._getSvgFromIconSetConfigs(e,a):sa(g0(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?R($d(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(I(i=>$d(i)))}_getSvgFromIconSetConfigs(e,i){let r=this._extractIconWithNameFromAnySet(e,i);if(r)return R(r);let o=i.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(yi(s=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Se.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(c)),R(null)})));return ca(o).pipe(I(()=>{let a=this._extractIconWithNameFromAnySet(e,i);if(!a)throw g0(e);return a}))}_extractIconWithNameFromAnySet(e,i){for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(ht(i=>e.svgText=i),I(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?R(null):this._fetchIcon(e).pipe(ht(i=>e.svgText=i))}_extractSvgIconFromSet(e,i,r){let o=e.querySelector(`[id="${i}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString(Yo("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(e){let i=this._document.createElement("DIV");i.innerHTML=e;let r=i.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let i=this._svgElementFromString(Yo("<svg></svg>")),r=e.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o],l=a.toLowerCase();l!=="id"&&!l.startsWith("on")&&i.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&i.appendChild(e.childNodes[o].cloneNode(!0));return i}_setSvgAttributes(e,i){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),i&&i.viewBox&&e.setAttribute("viewBox",i.viewBox),e}_fetchIcon(e){let{url:i,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw bR();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let a=this._sanitizer.sanitize(Se.RESOURCE_URL,i);if(!a)throw b0(i);let s=this._inProgressUrlFetches.get(a);if(s)return s;let l=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(I(c=>Yo(c)),sr(()=>this._inProgressUrlFetches.delete(a)),ua());return this._inProgressUrlFetches.set(a,l),l}_addSvgIconConfig(e,i,r){return this._svgIconConfigs.set(y0(e,i),r),this}_addSvgIconSetConfig(e,i){let r=this._iconSetConfigs.get(e);return r?r.push(i):this._iconSetConfigs.set(e,[i]),this}_svgElementFromConfig(e){if(!e.svgElement){let i=this._svgElementFromString(e.svgText);this._setSvgAttributes(i,e.options),e.svgElement=i}return e.svgElement}_getIconConfigFromResolvers(e,i){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](i,e);if(o)return vR(o)?new di(o.url,null,o.options):new di(o,null)}}static \u0275fac=function(i){return new(i||t)(T(Uh,8),T(Hh),T(ne,8),T(_t))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function $d(t){return t.cloneNode(!0)}function y0(t,n){return t+":"+n}function vR(t){return!!(t.url&&t.options)}function yR(t){let n=null,e=!1;return t.fonts&&typeof t.fonts.forEach=="function"&&t.fonts.forEach(i=>{let r=i.family.replace(/['"]/g,"").trim().toLowerCase();(r==="material icons"||r.startsWith("material icons "))&&(e=!0),r.startsWith("material symbols rounded")?n="rounded":r.startsWith("material symbols sharp")?n="sharp":r.startsWith("material symbols")&&(n="outlined")}),[n&&!e?`material-symbols-${n}`:"material-icons","mat-ligature-font"]}var _R=new b("MAT_ICON_DEFAULT_OPTIONS"),wR=new b("mat-icon-location",{providedIn:"root",factory:()=>{let t=u(ne),n=t?t.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),x0=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],xR=x0.map(t=>`[${t}]`).join(", "),SR=/^url\(['"]?#(.*?)['"]?\)$/;function w0(t){return t.replace(/[\\']/g,"\\$&")}var Ap=(()=>{class t{_elementRef=u($);_iconRegistry=u(_0);_location=u(wR);_errorHandler=u(_t);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let i=this._cleanupFontValue(e);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let i=this._cleanupFontValue(e);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=we.EMPTY;constructor(){let e=u(new Nn("aria-hidden"),{optional:!0}),i=u(_R,{optional:!0});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let i=e.split(":");switch(i.length){case 1:return["",i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,i=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=e.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),i.forEach(r=>e.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let i=this._elementsWithExternalReferences,r=e.startsWith("//")?`/.${e}`:e,o=w0(r);i&&i.forEach((a,s)=>{a.forEach(l=>{let c=w0(l.value);s.setAttribute(l.name,`url('${o}#${c}')`)})})}_cacheChildrenWithExternalReferences(e){let i=e.querySelectorAll(xR),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<i.length;o++)x0.forEach(a=>{let s=i[o],l=s.getAttribute(a),c=l?l.match(SR):null;if(c){let d=r.get(s);d||(d=[],r.set(s,d)),d.push({name:a,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[i,r]=this._splitIconName(e);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(je(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${i}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return A({type:t,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(r,o){r&2&&(ge("data-mat-icon-type",o._usingFontIcon()?"font":"svg")("data-mat-icon-name",o._svgName||o.fontIcon)("data-mat-icon-namespace",o._svgNamespace||o.fontSet)("fontIcon",o._usingFontIcon()?o.fontIcon:null),ei(o.color?"mat-"+o.color:""),V("mat-icon-inline",o.inline)("mat-icon-no-color",o.color!=="primary"&&o.color!=="accent"&&o.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",ae],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(ke(),P(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return t})();var S0=20,C0=(()=>{class t{_ngZone=u(D);_platform=u(Me);_renderer=u(gt).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new E;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let i=this.scrollContainers.get(e);i&&(i.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=S0){return this._platform.isBrowser?new M(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=e>0?this._scrolled.pipe(yl(e)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):R()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,i)=>this.deregister(i)),this._scrolled.complete()}ancestorScrolled(e,i){let r=this.getAncestorScrollContainers(e);return this.scrolled(i).pipe(me(o=>!o||r.indexOf(o)>-1))}getAncestorScrollContainers(e){let i=[];return this.scrollContainers.forEach((r,o)=>{this._targetContainsElement(o,e)&&i.push(o)}),i}_targetContainsElement(e,i){let r=Ct(i),o=e.getElementRef().nativeElement;do if(r==o)return!0;while(r=r.parentElement);return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})(),Ur=(()=>{class t{elementRef=u($);scrollDispatcher=u(C0);ngZone=u(D);dir=u(li,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new E;_renderer=u(ze);_cleanupScroll;_elementScrolled=new E;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let i=this.elementRef.nativeElement,r=this.dir&&this.dir.value=="rtl";e.left==null&&(e.left=r?e.end:e.start),e.right==null&&(e.right=r?e.start:e.end),e.bottom!=null&&(e.top=i.scrollHeight-i.clientHeight-e.bottom),r&&qo()!=fn.NORMAL?(e.left!=null&&(e.right=i.scrollWidth-i.clientWidth-e.left),qo()==fn.INVERTED?e.left=e.right:qo()==fn.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=i.scrollWidth-i.clientWidth-e.right),this._applyScrollToOptions(e)}_applyScrollToOptions(e){let i=this.elementRef.nativeElement;$x()?i.scrollTo(e):(e.top!=null&&(i.scrollTop=e.top),e.left!=null&&(i.scrollLeft=e.left))}measureScrollOffset(e){let i="left",r="right",o=this.elementRef.nativeElement;if(e=="top")return o.scrollTop;if(e=="bottom")return o.scrollHeight-o.clientHeight-o.scrollTop;let a=this.dir&&this.dir.value=="rtl";return e=="start"?e=a?r:i:e=="end"&&(e=a?i:r),a&&qo()==fn.INVERTED?e==i?o.scrollWidth-o.clientWidth-o.scrollLeft:o.scrollLeft:a&&qo()==fn.NEGATED?e==i?o.scrollLeft+o.scrollWidth-o.clientWidth:-o.scrollLeft:e==i?o.scrollLeft:o.scrollWidth-o.clientWidth-o.scrollLeft}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return t})(),E0=20,Rp=(()=>{class t{_platform=u(Me);_listeners;_viewportSize=null;_change=new E;_document=u(ne);constructor(){let e=u(D),i=u(gt).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=o=>this._change.next(o);this._listeners=[i.listen("window","resize",r),i.listen("window","orientationchange",r)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:i,height:r}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+r,right:e.left+i,height:r,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,i=this._getWindow(),r=e.documentElement,o=r.getBoundingClientRect(),a=-o.top||e.body?.scrollTop||i.scrollY||r.scrollTop||0,s=-o.left||e.body?.scrollLeft||i.scrollX||r.scrollLeft||0;return{top:a,left:s}}change(e=E0){return e>0?this._change.pipe(yl(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var DR=new b("MAT_DRAWER_DEFAULT_AUTOSIZE",{providedIn:"root",factory:()=>!1}),Lp=new b("MAT_DRAWER_CONTAINER"),Ms=(()=>{class t extends Ur{_platform=u(Me);_changeDetectorRef=u(Ge);_element=u($);_ngZone=u(D);_isInert=!1;_container=u(Fp);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(e){e.opened?this._ngZone.runOutsideAngular(()=>{e._animationEnd.pipe(Au(50),je(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let e=this._container._isShowingBackdrop();if(e!==this._isInert){let i=this._element.nativeElement;this._isInert=e,e?i.setAttribute("inert","true"):i.removeAttribute("inert")}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:e,end:i}=this._container;return e!=null&&e.mode!=="over"&&e.opened||i!=null&&i.mode!=="over"&&i.opened}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return A({type:t,selectors:[["mat-drawer-content"]],hostAttrs:[1,"mat-drawer-content"],hostVars:6,hostBindings:function(r,o){r&2&&(Jn("margin-left",o._container._contentMargins.left,"px")("margin-right",o._container._contentMargins.right,"px"),V("mat-drawer-content-hidden",o._shouldBeHidden()))},features:[Ae([{provide:Ur,useExisting:t}]),he],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(ke(),P(0))},encapsulation:2})})()}return t})(),Op=(()=>{class t{_elementRef=u($);_focusTrapFactory=u(Dp);_focusMonitor=u(ci);_platform=u(Me);_ngZone=u(D);_renderer=u(ze);_interactivityChecker=u(Vd);_doc=u(ne);_isAnimating=!1;_container=u(Lp,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(e){e=e==="end"?"end":"start",e!==this._position&&(this._isAttached&&this._updatePositionInParent(e),this._position=e,this.onPositionChanged.emit())}_position="start";get mode(){return this._mode}set mode(e){this._mode=e,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode="over";get disableClose(){return this._disableClose}set disableClose(e){this._disableClose=tt(e)}_disableClose=!1;get autoFocus(){let e=this._autoFocus;return e??(this.mode==="side"?"dialog":"first-tabbable")}set autoFocus(e){(e==="true"||e==="false"||e==null)&&(e=tt(e)),this._autoFocus=e}_autoFocus;get opened(){return this._opened()}set opened(e){this.toggle(tt(e))}_opened=W(!1);_openedVia=null;_animationStarted=new E;_animationEnd=new E;openedChange=new J(!0);_openedStream=this.openedChange.pipe(me(e=>e),I(()=>{}));openedStart=this._animationStarted.pipe(me(()=>this.opened),io(void 0));_closedStream=this.openedChange.pipe(me(e=>!e),I(()=>{}));closedStart=this._animationStarted.pipe(me(()=>!this.opened),io(void 0));_destroyed=new E;onPositionChanged=new J;_content;_modeChanged=new E;_injector=u(se);_changeDetectorRef=u(Ge);constructor(){this.openedChange.pipe(xe(this._destroyed)).subscribe(e=>{e?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||"program")}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let e=this._renderer,i=this._elementRef.nativeElement;return[e.listen(i,"keydown",r=>{r.keyCode===27&&!this.disableClose&&!Bd(r)&&this._ngZone.run(()=>{this.close(),r.stopPropagation(),r.preventDefault()})}),e.listen(i,"transitionend",this._handleTransitionEvent),e.listen(i,"transitioncancel",this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(e,i){let r=this._elementRef.nativeElement.querySelector(e);r&&(this._interactivityChecker.isFocusable(r)||(r.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let o=()=>{a(),s(),r.removeAttribute("tabindex")},a=this._renderer.listen(r,"blur",o),s=this._renderer.listen(r,"mousedown",o)})),r.focus(i))}_takeFocus(){if(!this._focusTrap)return;let e=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case"dialog":return;case!0:case"first-tabbable":Dn(()=>{let i=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(i)&&typeof e.focus=="function"&&e.focus(i)},{injector:this._injector});break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]');break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(e){this.autoFocus!=="dialog"&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,e):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let e=this._doc.activeElement;return!!e&&this._elementRef.nativeElement.contains(e)}ngAfterViewInit(){this._isAttached=!0,this._position==="end"&&this._updatePositionInParent("end"),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(e){return this.toggle(!0,e)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,"mouse")}toggle(e=!this.opened,i){e&&i&&(this._openedVia=i);let r=this._setOpen(e,!e&&this._isFocusWithinDrawer(),this._openedVia||"program");return e||(this._openedVia=null),r}_setOpen(e,i,r){return e===this.opened?Promise.resolve(e?"open":"close"):(this._opened.set(e),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle("mat-drawer-opened",e),!e&&i&&this._restoreFocus(r),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(o=>{this.openedChange.pipe(je(1)).subscribe(a=>o(a?"open":"close"))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(e){e!==this._isAnimating&&(this._isAnimating=e,this._elementRef.nativeElement.classList.toggle("mat-drawer-animating",e))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(e){if(!this._platform.isBrowser)return;let i=this._elementRef.nativeElement,r=i.parentNode;e==="end"?(this._anchor||(this._anchor=this._doc.createComment("mat-drawer-anchor"),r.insertBefore(this._anchor,i)),r.appendChild(i)):this._anchor&&this._anchor.parentNode.insertBefore(i,this._anchor)}_handleTransitionEvent=e=>{let i=this._elementRef.nativeElement;e.target===i&&this._ngZone.run(()=>{e.type==="transitionend"&&this._setIsAnimating(!1),this._animationEnd.next(e)})};static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["content"];return A({type:t,selectors:[["mat-drawer"]],viewQuery:function(o,a){if(o&1&&et(e,5),o&2){let s;q(s=Z())&&(a._content=s.first)}},hostAttrs:[1,"mat-drawer"],hostVars:12,hostBindings:function(o,a){o&2&&(ge("align",null)("tabIndex",a.mode!=="side"?"-1":null),Jn("visibility",!a._container&&!a.opened?"hidden":null),V("mat-drawer-end",a.position==="end")("mat-drawer-over",a.mode==="over")("mat-drawer-push",a.mode==="push")("mat-drawer-side",a.mode==="side"))},inputs:{position:"position",mode:"mode",disableClose:"disableClose",autoFocus:"autoFocus",opened:"opened"},outputs:{openedChange:"openedChange",_openedStream:"opened",openedStart:"openedStart",_closedStream:"closed",closedStart:"closedStart",onPositionChanged:"positionChanged"},exportAs:["matDrawer"],ngContentSelectors:["*"],decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(o,a){o&1&&(ke(),_(0,"div",1,0),P(2),w())},dependencies:[Ur],encapsulation:2})})()}return t})(),Fp=(()=>{class t{_dir=u(li,{optional:!0});_element=u($);_ngZone=u(D);_changeDetectorRef=u(Ge);_animationDisabled=st();_transitionsEnabled=!1;_allDrawers;_drawers=new So;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(e){this._autosize=tt(e)}_autosize=u(DR);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(e){this._backdropOverride=e==null?null:tt(e)}_backdropOverride=null;backdropClick=new J;_start=null;_end=null;_left=null;_right=null;_destroyed=new E;_doCheckSubject=new E;_contentMargins={left:null,right:null};_contentMarginChanges=new E;get scrollable(){return this._userContent||this._content}_injector=u(se);constructor(){let e=u(Me),i=u(Rp);this._dir?.change.pipe(xe(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),i.change().pipe(xe(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&e.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add("mat-drawer-transition"),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(rn(this._allDrawers),xe(this._destroyed)).subscribe(e=>{this._drawers.reset(e.filter(i=>!i._container||i._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(rn(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(e=>{this._watchDrawerToggle(e),this._watchDrawerPosition(e),this._watchDrawerMode(e)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(or(10),xe(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(e=>e.open())}close(){this._drawers.forEach(e=>e.close())}updateContentMargins(){let e=0,i=0;if(this._left&&this._left.opened){if(this._left.mode=="side")e+=this._left._getWidth();else if(this._left.mode=="push"){let r=this._left._getWidth();e+=r,i-=r}}if(this._right&&this._right.opened){if(this._right.mode=="side")i+=this._right._getWidth();else if(this._right.mode=="push"){let r=this._right._getWidth();i+=r,e-=r}}e=e||null,i=i||null,(e!==this._contentMargins.left||i!==this._contentMargins.right)&&(this._contentMargins={left:e,right:i},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(e){e._animationStarted.pipe(xe(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),e.mode!=="side"&&e.openedChange.pipe(xe(this._drawers.changes)).subscribe(()=>this._setContainerClass(e.opened))}_watchDrawerPosition(e){e.onPositionChanged.pipe(xe(this._drawers.changes)).subscribe(()=>{Dn({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(e){e._modeChanged.pipe(xe(rr(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(e){let i=this._element.nativeElement.classList,r="mat-drawer-container-has-open";e?i.add(r):i.remove(r)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(e=>{e.position=="end"?(this._end!=null,this._end=e):(this._start!=null,this._start=e)}),this._right=this._left=null,this._dir&&this._dir.value==="rtl"?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!="over"||this._isDrawerOpen(this._end)&&this._end.mode!="over"}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(e=>e&&!e.disableClose&&this._drawerHasBackdrop(e)).forEach(e=>e._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(e){return e!=null&&e.opened}_drawerHasBackdrop(e){return this._backdropOverride==null?!!e&&e.mode!=="side":this._backdropOverride}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["mat-drawer"],["mat-sidenav"]],[["mat-drawer-content"],["mat-sidenav-content"]],"*"],i=["mat-drawer, mat-sidenav","mat-drawer-content, mat-sidenav-content","*"];function r(a,s){if(a&1){let l=Vt();_(0,"div",1),ee("click",function(){Nt(l);let d=De();return kt(d._onBackdropClicked())}),w()}if(a&2){let l=De();V("mat-drawer-shown",l._isShowingBackdrop())}}function o(a,s){a&1&&(_(0,"mat-drawer-content"),P(1,2),w())}return A({type:t,selectors:[["mat-drawer-container"]],contentQueries:function(s,l,c){if(s&1&&xt(c,Ms,5)(c,Op,5),s&2){let d;q(d=Z())&&(l._content=d.first),q(d=Z())&&(l._allDrawers=d)}},viewQuery:function(s,l){if(s&1&&et(Ms,5),s&2){let c;q(c=Z())&&(l._userContent=c.first)}},hostAttrs:[1,"mat-drawer-container"],hostVars:2,hostBindings:function(s,l){s&2&&V("mat-drawer-container-explicit-backdrop",l._backdropOverride)},inputs:{autosize:"autosize",hasBackdrop:"hasBackdrop"},outputs:{backdropClick:"backdropClick"},exportAs:["matDrawerContainer"],features:[Ae([{provide:Lp,useExisting:t}])],ngContentSelectors:i,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(s,l){s&1&&(ke(e),le(0,r,1,2,"div",0),P(1),P(2,1),le(3,o,2,0,"mat-drawer-content")),s&2&&(ce(l.hasBackdrop?0:-1),S(3),ce(l._content?-1:3))},dependencies:[Ms],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return t})(),Gd=(()=>{class t extends Ms{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return A({type:t,selectors:[["mat-sidenav-content"]],hostAttrs:[1,"mat-drawer-content","mat-sidenav-content"],features:[Ae([{provide:Ur,useExisting:t},{provide:Ms,useExisting:t}]),he],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(ke(),P(0))},encapsulation:2})})()}return t})(),Pp=(()=>{class t extends Op{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(e){this._fixedInViewport=tt(e)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(e){this._fixedTopGap=Hi(e)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(e){this._fixedBottomGap=Hi(e)}_fixedBottomGap=0;static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return A({type:t,selectors:[["mat-sidenav"]],hostAttrs:[1,"mat-drawer","mat-sidenav"],hostVars:16,hostBindings:function(r,o){r&2&&(ge("tabIndex",o.mode!=="side"?"-1":null)("align",null),Jn("top",o.fixedInViewport?o.fixedTopGap:null,"px")("bottom",o.fixedInViewport?o.fixedBottomGap:null,"px"),V("mat-drawer-end",o.position==="end")("mat-drawer-over",o.mode==="over")("mat-drawer-push",o.mode==="push")("mat-drawer-side",o.mode==="side")("mat-sidenav-fixed",o.fixedInViewport))},inputs:{fixedInViewport:"fixedInViewport",fixedTopGap:"fixedTopGap",fixedBottomGap:"fixedBottomGap"},exportAs:["matSidenav"],features:[Ae([{provide:Op,useExisting:t}]),he],ngContentSelectors:e,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(r,o){r&1&&(ke(),_(0,"div",1,0),P(2),w())},dependencies:[Ur],encapsulation:2})})()}return t})(),D0=(()=>{class t extends Fp{_allDrawers=void 0;_content=void 0;static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275cmp=(function(){let e=[[["mat-drawer"],["mat-sidenav"]],[["mat-drawer-content"],["mat-sidenav-content"]],"*"],i=["mat-drawer, mat-sidenav","mat-drawer-content, mat-sidenav-content","*"];function r(a,s){if(a&1){let l=Vt();_(0,"div",1),ee("click",function(){Nt(l);let d=De();return kt(d._onBackdropClicked())}),w()}if(a&2){let l=De();V("mat-drawer-shown",l._isShowingBackdrop())}}function o(a,s){a&1&&(_(0,"mat-sidenav-content"),P(1,2),w())}return A({type:t,selectors:[["mat-sidenav-container"]],contentQueries:function(s,l,c){if(s&1&&xt(c,Gd,5)(c,Pp,5),s&2){let d;q(d=Z())&&(l._content=d.first),q(d=Z())&&(l._allDrawers=d)}},hostAttrs:[1,"mat-drawer-container","mat-sidenav-container"],hostVars:2,hostBindings:function(s,l){s&2&&V("mat-drawer-container-explicit-backdrop",l._backdropOverride)},exportAs:["matSidenavContainer"],features:[Ae([{provide:Lp,useExisting:t},{provide:Fp,useExisting:t}]),he],ngContentSelectors:i,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(s,l){s&1&&(ke(e),le(0,r,1,2,"div",0),P(1),P(2,1),le(3,o,2,0,"mat-sidenav-content")),s&2&&(ce(l.hasBackdrop?0:-1),S(3),ce(l._content?-1:3))},dependencies:[Gd],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return t})();var Ts=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new E;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,e,i=!0,r){this._multiple=n,this._emitChanges=i,this.compareWith=r,e&&e.length&&(n?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let e=this._hasQueuedChanges();return n&&this._emitChangeEvent(),e}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(i=>this._markSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(n){this._verifyValueAssignment(n),n.forEach(i=>this._unmarkSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(n){this._verifyValueAssignment(n);let e=this.selected,i=new Set(n.map(o=>this._getConcreteValue(o)));n.forEach(o=>this._markSelected(o)),e.filter(o=>!i.has(this._getConcreteValue(o,i))).forEach(o=>this._unmarkSelected(o));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,e){if(this.compareWith){e=e??this._selection;for(let i of e)if(this.compareWith(n,i))return i;return n}else return n}};var F0=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(i){return new(i||t)(ue(ze),ue($))};static \u0275dir=O({type:t})}return t})(),L0=(()=>{class t extends F0{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,features:[he]})}return t})(),$r=new b("");var IR={provide:$r,useExisting:Qe(()=>nu),multi:!0};function NR(){let t=Xt()?Xt().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var kR=new b(""),nu=(()=>{class t extends F0{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!NR())}writeValue(e){let i=e??"";this.setProperty("value",i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(i){return new(i||t)(ue(ze),ue($),ue(kR,8))};static \u0275dir=O({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&ee("input",function(a){return r._handleInput(a.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[Ae([IR]),he]})}return t})();function zp(t){return t==null||Up(t)===0}function Up(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var qi=new b(""),Hp=new b(""),MR=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Ps=class{static min(n){return P0(n)}static max(n){return V0(n)}static required(n){return j0(n)}static requiredTrue(n){return TR(n)}static email(n){return AR(n)}static minLength(n){return RR(n)}static maxLength(n){return OR(n)}static pattern(n){return FR(n)}static nullValidator(n){return qd()}static compose(n){return G0(n)}static composeAsync(n){return W0(n)}};function P0(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function V0(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function j0(t){return zp(t.value)?{required:!0}:null}function TR(t){return t.value===!0?null:{required:!0}}function AR(t){return zp(t.value)||MR.test(t.value)?null:{email:!0}}function RR(t){return n=>{let e=n.value?.length??Up(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function OR(t){return n=>{let e=n.value?.length??Up(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function FR(t){if(!t)return qd;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),i=>{if(zp(i.value))return null;let r=i.value;return n.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function qd(t){return null}function B0(t){return t!=null}function z0(t){return In(t)?Ve(t):t}function U0(t){let n={};return t.forEach(e=>{n=e!=null?g(g({},n),e):n}),Object.keys(n).length===0?null:n}function H0(t,n){return n.map(e=>e(t))}function LR(t){return!t.validate}function $0(t){return t.map(n=>LR(n)?n:e=>n.validate(e))}function G0(t){if(!t)return null;let n=t.filter(B0);return n.length==0?null:function(e){return U0(H0(e,n))}}function $p(t){return t!=null?G0($0(t)):null}function W0(t){if(!t)return null;let n=t.filter(B0);return n.length==0?null:function(e){let i=H0(e,n).map(z0);return ca(i).pipe(I(U0))}}function Gp(t){return t!=null?W0($0(t)):null}function I0(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function q0(t){return t._rawValidators}function Z0(t){return t._rawAsyncValidators}function Vp(t){return t?Array.isArray(t)?t:[t]:[]}function Zd(t,n){return Array.isArray(t)?t.includes(n):t===n}function N0(t,n){let e=Vp(n);return Vp(t).forEach(r=>{Zd(e,r)||e.push(r)}),e}function k0(t,n){return Vp(n).filter(e=>!Zd(t,e))}var Kd=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=$p(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=Gp(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},Hr=class extends Kd{name;get formDirective(){return null}get path(){return null}};var As="VALID",Wd="INVALID",Qo="PENDING",Rs="DISABLED",Gi=class{},Yd=class extends Gi{value;source;constructor(n,e){super(),this.value=n,this.source=e}},Fs=class extends Gi{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},Ls=class extends Gi{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},Xo=class extends Gi{status;source;constructor(n,e){super(),this.status=n,this.source=e}},Qd=class extends Gi{source;constructor(n){super(),this.source=n}},Vs=class extends Gi{source;constructor(n){super(),this.source=n}};function K0(t){return(iu(t)?t.validators:t)||null}function PR(t){return Array.isArray(t)?$p(t):t||null}function Y0(t,n){return(iu(n)?n.asyncValidators:t)||null}function VR(t){return Array.isArray(t)?Gp(t):t||null}function iu(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function jR(t,n,e){let i=t.controls;if(!(n?Object.keys(i):i).length)throw new y(1e3,"");if(!Q0(i,e))throw new y(1001,"")}function BR(t,n,e){t._forEachChild((i,r)=>{if(e[r]===void 0)throw new y(-1002,"")})}var zR=Symbol();var Xd=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=W(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this[zR]=!0,this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return Q(this.statusReactive)}set status(n){Q(()=>this.statusReactive.set(n))}_status=bt(()=>this.statusReactive());statusReactive=W(void 0);get valid(){return this.status===As}get invalid(){return this.status===Wd}get pending(){return this.status===Qo}get disabled(){return this.status===Rs}get enabled(){return this.status!==Rs}get errors(){return Q(this.errorsReactive)}set errors(n){Q(()=>this.errorsReactive.set(n))}_errors=bt(()=>this.errorsReactive());errorsReactive=W(null);get pristine(){return Q(this.pristineReactive)}set pristine(n){Q(()=>this.pristineReactive.set(n))}_pristine=bt(()=>this.pristineReactive());pristineReactive=W(!0);get dirty(){return!this.pristine}get touched(){return Q(this.touchedReactive)}set touched(n){Q(()=>this.touchedReactive.set(n))}_touched=bt(()=>this.touchedReactive());touchedReactive=W(!1);get untouched(){return!this.touched}_events=new E;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(N0(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(N0(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(k0(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(k0(n,this._rawAsyncValidators))}hasValidator(n){return Zd(this._rawValidators,n)}hasAsyncValidator(n){return Zd(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(U(g({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new Ls(!0,i))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:i})}),n.onlySelf||this._parent?._updateTouched(n,i),e&&n.emitEvent!==!1&&this._events.next(new Ls(!1,i))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(U(g({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new Fs(!1,i))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,i),e&&n.emitEvent!==!1&&this._events.next(new Fs(!0,i))}markAsPending(n={}){this.status=Qo;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Xo(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(U(g({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Rs,this.errors=null,this._forEachChild(r=>{r.disable(U(g({},n),{onlySelf:!0}))}),this._updateValue();let i=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Yd(this.value,i)),this._events.next(new Xo(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(U(g({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=As,this._forEachChild(i=>{i.enable(U(g({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(U(g({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===As||this.status===Qo)&&this._runAsyncValidator(i,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Yd(this.value,e)),this._events.next(new Xo(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(U(g({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Rs:As}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=Qo,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let i=z0(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(n,e){let i=e?this.get(e):this;return i?.errors?i.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,i){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||i)&&this._events.next(new Xo(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,i)}_initObservables(){this.valueChanges=new J,this.statusChanges=new J}_calculateStatus(){return this._allControlsDisabled()?Rs:this.errors?Wd:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Qo)?Qo:this._anyControlsHaveStatus(Wd)?Wd:As}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,n.onlySelf||this._parent?._updatePristine(n,e),r&&this._events.next(new Fs(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new Ls(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){iu(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=PR(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=VR(this._rawAsyncValidators)}_updateHasRequiredValidator(){Q(()=>this._hasRequired.set(this.hasValidator(Ps.required)))}};function Q0(t,n){return Object.hasOwn(t,n)}function UR(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function HR(t,n,e,i){switch(e){case"name":t.setAttribute(n,e,i);break;case"disabled":case"readonly":case"required":i?t.setAttribute(n,e,""):t.removeAttribute(n,e);break;case"max":case"min":case"minLength":case"maxLength":i!==void 0?t.setAttribute(n,e,i.toString()):t.removeAttribute(n,e);break}}var jp=class{kind;context;control;message;constructor({kind:n,context:e,control:i}){this.kind=n,this.context=e,this.control=i}},$R=new b(""),ru=new b("",{factory:()=>Wp}),Wp="always";function GR(t,n){return[...n.path,t]}function M0(t,n,e=Wp){ou(t,n),n.valueAccessor.writeValue(t.value),(t.disabled||e==="always")&&n.valueAccessor.setDisabledState?.(t.disabled),qR(t,n),KR(t,n),ZR(t,n),WR(t,n)}function T0(t,n,e=!0){let i=()=>{};n?.valueAccessor?.registerOnChange(i),n?.valueAccessor?.registerOnTouched(i),eu(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function Jd(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function WR(t,n){if(n.valueAccessor.setDisabledState){let e=i=>{n.valueAccessor.setDisabledState(i)};t.registerOnDisabledChange(e),n._registerOnDestroy(()=>{t._unregisterOnDisabledChange(e)})}}function ou(t,n){let e=q0(t);n.validator!==null?t.setValidators(I0(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let i=Z0(t);n.asyncValidator!==null?t.setAsyncValidators(I0(i,n.asyncValidator)):typeof i=="function"&&t.setAsyncValidators([i]);let r=()=>t.updateValueAndValidity();Jd(n._rawValidators,r),Jd(n._rawAsyncValidators,r)}function eu(t,n){let e=!1;if(t!==null){if(n.validator!==null){let r=q0(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.validator);o.length!==r.length&&(e=!0,t.setValidators(o))}}if(n.asyncValidator!==null){let r=Z0(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.asyncValidator);o.length!==r.length&&(e=!0,t.setAsyncValidators(o))}}}let i=()=>{};return Jd(n._rawValidators,i),Jd(n._rawAsyncValidators,i),e}function qR(t,n){n.valueAccessor.registerOnChange(e=>{t._pendingValue=e,t._pendingChange=!0,t._pendingDirty=!0,t.updateOn==="change"&&X0(t,n)})}function ZR(t,n){n.valueAccessor.registerOnTouched(()=>{t._pendingTouched=!0,t.updateOn==="blur"&&t._pendingChange&&X0(t,n),t.updateOn!=="submit"&&t.markAsTouched()})}function X0(t,n){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(t._pendingValue),t._pendingChange=!1}function KR(t,n){let e=(i,r)=>{n.valueAccessor.writeValue(i),r&&n.viewToModelUpdate(i)};t.registerOnChange(e),n._registerOnDestroy(()=>{t._unregisterOnChange(e)})}function J0(t,n){t==null,ou(t,n)}function YR(t,n){return eu(t,n)}function QR(t,n){if(!Object.hasOwn(t,"model"))return!1;let e=t.model;return e.isFirstChange()?!0:!Object.is(n,e.currentValue)}function XR(t){return Object.getPrototypeOf(t.constructor)===L0}function eS(t,n){t._syncPendingControls(),n.forEach(e=>{let i=e.control;i.updateOn==="submit"&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function JR(t,n){if(!n)return null;Array.isArray(n);let e,i,r;return n.forEach(o=>{o.constructor===nu?e=o:XR(o)?i=o:r=o}),r||i||e||null}function eO(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function tS(t){return typeof t=="number"?t:parseFloat(t)}var qp=(()=>{class t{_validator=qd;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=W(void 0);ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue),r=this.enabled(i);this.enabledReactive.set(r),this._validator=r?this.createValidator(i):qd,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,features:[Ke]})}return t})(),tO={provide:qi,useExisting:Qe(()=>Zp),multi:!0},Zp=(()=>{class t extends qp{max;inputName="max";normalizeInput=e=>tS(e);createValidator=e=>V0(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,selectors:[["input","type","number","max","","formControlName",""],["input","type","number","max","","formControl",""],["input","type","number","max","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&ge("max",r._enabled?r.max:null)},inputs:{max:"max"},standalone:!1,features:[Ae([tO]),he]})}return t})(),nO={provide:qi,useExisting:Qe(()=>Kp),multi:!0},Kp=(()=>{class t extends qp{min;inputName="min";normalizeInput=e=>tS(e);createValidator=e=>P0(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,selectors:[["input","type","number","min","","formControlName",""],["input","type","number","min","","formControl",""],["input","type","number","min","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&ge("min",r._enabled?r.min:null)},inputs:{min:"min"},standalone:!1,features:[Ae([nO]),he]})}return t})(),iO={provide:qi,useExisting:Qe(()=>nS),multi:!0};var nS=(()=>{class t extends qp{required;inputName="required";normalizeInput=ae;createValidator=e=>j0;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(i,r){i&2&&ge("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Ae([iO]),he]})}return t})();var rO={provide:$R,useFactory:()=>{let t=u(Wi,{self:!0});return{setParseErrors:n=>{t.setParseErrorSource(n)},set onReset(n){t.onReset=n}}}},Wi=class extends Kd{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;customControlHost;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.subscribeToReset(this.control)}subscribeToReset(n){this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,n&&this.userOnReset&&(this.resetSubscription=n.events.subscribe(e=>{if(!(e instanceof Vs)||this.control!==n)return;let i=n.value;this.customControlBindings&&this.customControlHost&&(this.discardPendingCustomValue(n),this.customControlBindings.value=i,this.customControlHost.setCustomControlModelInput(i)),this.userOnReset?.(i)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this.isCustomControlBased?null:this._selectedValueAccessor??=JR(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(n,e,i){if(super(),this.injector=n,this.renderer=e,this.rawValueAccessors=i,i?.length)try{this.valueAccessor=this.selectedValueAccessor}catch(r){}this.injector?.get(Re)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.control,e=this.injector?.get(Ge);if(!n||!e)return;ou(n,this);let i=e.markForCheck.bind(e);if(this.subscription=new we,this.subscription.add(()=>this.discardPendingCustomValue(n)),typeof n.registerOnChange=="function"){let r=(o,a)=>{this.discardPendingCustomValue(n),a&&this.viewToModelUpdate(o),i()};n.registerOnChange(r),this.subscription.add(()=>n._unregisterOnChange(r))}this.subscription.add(n.valueChanges.subscribe(i)),this.subscription.add(n.statusChanges.subscribe(i)),this.subscribeToReset(n),this.parseErrorsValidator&&n.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,this.customControlHost=n,this.valueAccessor=null,this._selectedValueAccessor=null,n.listenToCustomControlModel(r=>{let o=this.control;o&&(o._pendingValue=r,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=r,this.hasPendingCustomValue=!0,o.updateOn==="change"&&this.updateControlFromCustom(o))}),n.listenToCustomControlOutput("touch",()=>{let r=this.control;r&&(r._pendingTouched=!0,r.updateOn==="blur"&&r._pendingChange&&this.updateControlFromCustom(r),r.updateOn!=="submit"&&r.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=UR(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof nS))}updateControlFromCustom(n){let e=n._pendingValue;n._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),n._pendingDirty&&n.markAsDirty(),n.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(n.value)}discardPendingCustomValue(n){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),n._pendingValue=n.value,n._pendingChange=!1,n._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(n){if(!this.isCustomControlBased)return;let e=this.control,i=this.customControlBindings;if(!e||!i)return;this.hasPendingCustomValue&&!e._pendingChange&&(i.value=this.pendingCustomValue,this.clearPendingCustomValue()),e._status(),e._errors(),Object.is(i.value,e.value)||(this.discardPendingCustomValue(e),i.value=e.value,n.setCustomControlModelInput(e.value)),this.bindControlProperty(n,i,"touched",e.touched),this.bindControlProperty(n,i,"dirty",e.dirty),this.bindControlProperty(n,i,"valid",e.valid),this.bindControlProperty(n,i,"invalid",e.invalid),this.bindControlProperty(n,i,"pending",e.pending),this.bindControlProperty(n,i,"disabled",e.disabled);let r=this.requiredValidatorViaDi;if(r){let a=this.isRequired;n.setInputOnDirectives("required",a,(s,l)=>l!==r&&s!==a)}else this.bindControlProperty(n,i,"required",this.isRequired);let o=e.errors;if(i.errors!==o){i.errors=o;let a=this._convertErrors(o);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(n,e,i,r){if(e[i]===r)return;e[i]=r;let o=n.setInputOnDirectives(i,r);this.isNativeFormElement&&!o&&(i==="disabled"||i==="required")&&this.renderer&&HR(this.renderer,n.nativeElement,i,r)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([i,r])=>new jp({context:r,kind:i,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,i=bt(()=>{let r=n();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=()=>(e=Q(i),e),Yt(()=>{let r=i();r!==e&&(e=r,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Ge)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}},Bp=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var iS=(()=>{class t extends Bp{constructor(e){super(e)}static \u0275fac=function(i){return new(i||t)(ue(Wi,2))};static \u0275dir=O({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(i,r){i&2&&V("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[he]})}return t})();var tu=class extends Xd{constructor(n,e,i){super(K0(e),Y0(i,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){let i=this._find(n);return i||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,i={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let i=this._find(n);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,i={}){let r=this._find(n);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){Q(()=>{BR(this,!0,n),Object.keys(n).forEach(i=>{jR(this,!0,i),this.controls[i].setValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(i=>{let r=this._find(i);r&&r.patchValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((i,r)=>{i.reset(n?n[r]:null,U(g({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Vs(this))}getRawValue(){return this._reduceChildren({},(n,e,i)=>(n[i]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&n(i,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&n(i))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(n,e){let i=n;return this._forEachChild((r,o)=>{i=e(i,r,o)}),i}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return Q0(this.controls,n)?this.controls[n]:null}};var oO={provide:Hr,useExisting:Qe(()=>Yp)},Os=Promise.resolve(),Yp=(()=>{class t extends Hr{callSetDisabledState;get submitted(){return Q(this.submittedReactive)}_submitted=bt(()=>this.submittedReactive());submittedReactive=W(!1);_directives=new Set;form;ngSubmit=new J;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new tu({},$p(e),Gp(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Os.then(()=>{let i=this._findContainer(e.path);e.control=i.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Os.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Os.then(()=>{let i=this._findContainer(e.path),r=new tu({});J0(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Os.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){Os.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),eS(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Qd(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(i){return new(i||t)(ue(qi,10),ue(Hp,10),ue(ru,8))};static \u0275dir=O({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&ee("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ae([oO]),he]})}return t})();function A0(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function R0(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var rS=class extends Xd{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,i){super(K0(e),Y0(i,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),iu(e)&&(e.nonNullable||e.initialValueIsDefault)&&(R0(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){Q(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new Vs(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){A0(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){A0(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){R0(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var aO=t=>t instanceof rS;var sO=(()=>{class t extends Hr{callSetDisabledState;get submitted(){return Q(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=bt(()=>this._submittedReactive());_submittedReactive=W(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new y(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(eu(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);if(!i)throw new y(-1055,!1);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){T0(e.control||null,e,!1),eO(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,eS(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Qd(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(T0(i||null,e),aO(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);J0(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&YR(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){ou(this.form,this),this._oldForm&&eu(this._oldForm,this)}static \u0275fac=function(i){return new(i||t)(ue(qi,10),ue(Hp,10),ue(ru,8))};static \u0275dir=O({type:t,features:[he,Ke]})}return t})(),lO={provide:Hr,useExisting:Qe(()=>Qp)},Qp=(()=>{class t extends sO{form=null;ngSubmit=new J;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&ee("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ae([lO]),he]})}return t})(),cO={provide:Wi,useExisting:Qe(()=>Xp)},O0=Promise.resolve(),Xp=(()=>{class t extends Wi{_changeDetectorRef;callSetDisabledState;control=new rS;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new J;constructor(e,i,r,o,a,s,l,c){super(l,c,o),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let i=e.name.previousValue;this.formDirective.removeControl({name:i,path:this._getPath(i)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),QR(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,M0(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,M0(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){O0.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let i=e.isDisabled.currentValue,r=i!==0&&ae(i);O0.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?GR(e,this._parent):[e]}static \u0275fac=function(i){return new(i||t)(ue(Hr,9),ue(qi,10),ue(Hp,10),ue($r,10),ue(Ge,8),ue(ru,8),ue(se,8),ue(ze,8))};static \u0275dir=O({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[Ae([cO,rO]),he,Ke,mh(null)]})}return t})();var dO={provide:$r,useExisting:Qe(()=>Jp),multi:!0},Jp=(()=>{class t extends L0{writeValue(e){let i=e??"";this.setProperty("value",i)}registerOnChange(e){this.onChange=i=>{e(i==""?null:parseFloat(i))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,selectors:[["input","type","number","formControlName","",3,"ngNoCva",""],["input","type","number","formControl","",3,"ngNoCva",""],["input","type","number","ngModel","",3,"ngNoCva",""]],hostBindings:function(i,r){i&1&&ee("input",function(a){return r.onChange(a.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Ae([dO]),he]})}return t})();var uO=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=mt({type:t});static \u0275inj=nt({})}return t})();var oS=(()=>{class t{static withConfig(e){return{ngModule:t,providers:[{provide:ru,useValue:e.callSetDisabledState??Wp}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=mt({type:t});static \u0275inj=nt({imports:[uO]})}return t})();var fO=new b("ListOption"),hO=(()=>{class t{_elementRef=u($);static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return t})(),pO=(()=>{class t{_elementRef=u($);static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return t})(),gO=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return t})(),aS=(()=>{class t{_listOption=u(fO,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,hostVars:4,hostBindings:function(i,r){i&2&&V("mdc-list-item__start",r._isAlignedAtStart())("mdc-list-item__end",!r._isAlignedAtStart())}})}return t})(),bO=(()=>{class t extends aS{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[he]})}return t})(),vO=(()=>{class t extends aS{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275dir=O({type:t,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[he]})}return t})(),yO=new b("MAT_LIST_CONFIG"),eg=(()=>{class t{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=tt(e)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(tt(e))}_disabled=W(!1);_defaultOptions=u(yO,{optional:!0});static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,hostVars:1,hostBindings:function(i,r){i&2&&ge("aria-disabled",r.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return t})(),_O=(()=>{class t{_elementRef=u($);_ngZone=u(D);_listBase=u(eg,{optional:!0});_platform=u(Me);_hostElement;_isButtonElement;_noopAnimations=st();_avatars;_icons;set lines(e){this._explicitLines=Hi(e,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(e){this._disableRipple=tt(e)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(e){this._disabled.set(tt(e))}_disabled=W(!1);_subscriptions=new we;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){u(Et).load($i);let e=u(ks,{optional:!0});this.rippleConfig=e||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new Br(this,this._ngZone,this._hostElement,this._platform,u(se)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(rr(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(e){if(!this._lines||!this._titles||!this._unscopedContent)return;e&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),r=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",i===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",i===3),this._hasUnscopedTextContent){let o=this._titles.length===0&&i===1;r.classList.toggle("mdc-list-item__primary-text",o),r.classList.toggle("mdc-list-item__secondary-text",!o)}else r.classList.remove("mdc-list-item__primary-text"),r.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let e=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(e+=1),e}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(e=>e.nodeType!==e.COMMENT_NODE).some(e=>!!(e.textContent&&e.textContent.trim()))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,contentQueries:function(i,r,o){if(i&1&&xt(o,bO,4)(o,vO,4),i&2){let a;q(a=Z())&&(r._avatars=a),q(a=Z())&&(r._icons=a)}},hostVars:4,hostBindings:function(i,r){i&2&&(ge("aria-disabled",r.disabled)("disabled",r._isButtonElement&&r.disabled||null),V("mdc-list-item--disabled",r.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return t})();var sS=(()=>{class t extends _O{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(e){this._activated=tt(e)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275cmp=(function(){let e=["unscopedContent"],i=["text"],r=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]];return A({type:t,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(s,l,c){if(s&1&&xt(c,pO,5)(c,hO,5)(c,gO,5),s&2){let d;q(d=Z())&&(l._lines=d),q(d=Z())&&(l._titles=d),q(d=Z())&&(l._meta=d)}},viewQuery:function(s,l){if(s&1&&et(e,5)(i,5),s&2){let c;q(c=Z())&&(l._unscopedContent=c.first),q(c=Z())&&(l._itemText=c.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(s,l){s&2&&(ge("aria-current",l._getAriaCurrent()),V("mdc-list-item--activated",l.activated)("mdc-list-item--with-leading-avatar",l._avatars.length!==0)("mdc-list-item--with-leading-icon",l._icons.length!==0)("mdc-list-item--with-trailing-meta",l._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",l._hasBothLeadingAndTrailing())("_mat-animation-noopable",l._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[he],ngContentSelectors:["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"],decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(s,l){s&1&&(ke(r),P(0),_(1,"span",1),P(2,1),P(3,2),_(4,"span",2,0),ee("cdkObserveContent",function(){return l._updateItemLines(!0)}),P(6,3),w()(),P(7,4),P(8,5),Ne(9,"div",3))},dependencies:[o0],encapsulation:2})})()}return t})();var lS=(()=>{class t extends eg{_isNonInteractive=!1;static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ye(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return A({type:t,selectors:[["mat-nav-list"]],hostAttrs:["role","navigation",1,"mat-mdc-nav-list","mat-mdc-list-base","mdc-list"],exportAs:["matNavList"],features:[Ae([{provide:eg,useExisting:t}]),he],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(ke(),P(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return t})();var cS="(max-width: 600px)",dS=(()=>{class t{constructor(){this.serviceWorker=u(Hx);let e=u(wp);this.isMobile=e.isMatched(cS),e.observe(cS).pipe(Ux()).subscribe(i=>this.isMobile=i.matches),this.serviceWorker.checkForUpdates()}ngOnDestroy(){this.serviceWorker.ngOnDestroy()}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-root"]],decls:19,vars:6,consts:[["snav",""],[1,"app-container"],["color","primary",1,"toolbar"],["mat-icon-button","",3,"click"],[1,"app-name"],[1,"sidenav-container"],["opened","true","fixedTopGap","56",3,"mode","fixedInViewport"],["mat-list-item","","routerLink","multiplication"],["mat-list-item","","routerLink","multiplication-facts"],["mat-list-item","","routerLink","three-digit-subtraction"]],template:function(i,r){if(i&1){let o=Vt();_(0,"div",1)(1,"mat-toolbar",2)(2,"button",3),ee("click",function(){Nt(o);let s=jt(9);return kt(s.toggle())}),_(3,"mat-icon"),de(4,"menu"),w()(),_(5,"h1",4),de(6,"Math Boxes"),w()(),_(7,"mat-sidenav-container",5)(8,"mat-sidenav",6,0)(10,"mat-nav-list")(11,"a",7),de(12,"Multiplication"),w(),_(13,"a",8),de(14,"Multiplication Facts"),w(),_(15,"a",9),de(16,"Three Digit Subtraction"),w()()(),_(17,"mat-sidenav-content"),Ne(18,"router-outlet"),w()()()}i&2&&(V("is-mobile",r.isMobile),S(7),Jn("margin-top",r.isMobile?56:0,"px"),S(),ve("mode",r.isMobile?"over":"side")("fixedInViewport",r.isMobile))},dependencies:[Kx,Tp,Ap,D0,Pp,lS,sS,Ad,Gd,_s],styles:[`.app-container{display:flex;flex-direction:column;position:absolute;inset:0}.is-mobile .toolbar{position:fixed;z-index:2}h1.app-name{margin-left:8px}.sidenav-container{flex:1}.is-mobile .sidenav-container{flex:1 0 auto}.math-problem{margin:1em}
`],encapsulation:2,changeDetection:1})}}return t})();var mS=Symbol("FIELD_TREE");var fS=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),uS=class{reducer;create;brand;[fS];constructor(n,e){this.reducer=n,this.create=e}};function js(t){return typeof t=="function"&&t[mS]===!0}var au=new b("");var hS=(()=>{class t{labelPosition="after";static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return A({type:t,selectors:[["","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(r,o){r&2&&V("mdc-form-field--align-end",o.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(ke(),P(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return t})();var wO=new b("mat-slide-toggle-default-options",{providedIn:"root",factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})}),su=class{source;checked;constructor(n,e){this.source=n,this.checked=e}},pS=(()=>{class t{_elementRef=u($);_focusMonitor=u(ci);_changeDetectorRef=u(Ge);defaults=u(wO);_injector=u(se);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new su(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=st();_focused=!1;name=null;id;labelPosition="after";ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new J;toggleChange=new J;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){u(Et).load($i);let e=u(new Nn("tabindex"),{optional:!0}),i=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=i.color||"accent",this.id=this._uniqueId=u(Ut).getId("mat-mdc-slide-toggle-"),this.hideIcon=i.hideIcon??!1,this.disabledInteractive=i.disabledInteractive??!1,this._labelId=this._uniqueId+"-label"}ngOnInit(){this._signalFormField=this._injector.get(au,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e==="keyboard"||e==="program"?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new su(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["switch"],i=["*"];function r(o,a){o&1&&(_(0,"span",11),ka(),_(1,"svg",13),Ne(2,"path",14),w(),_(3,"svg",15),Ne(4,"path",16),w()())}return A({type:t,selectors:[["mat-slide-toggle"]],viewQuery:function(a,s){if(a&1&&et(e,5),a&2){let l;q(l=Z())&&(s._switchElement=l.first)}},hostAttrs:[1,"mat-mdc-slide-toggle"],hostVars:15,hostBindings:function(a,s){a&2&&(Vi("id",s.id),ge("tabindex",null)("aria-label",null)("name",null)("aria-labelledby",null),ei(s.color?"mat-"+s.color:""),V("mat-mdc-slide-toggle-focused",s._focused)("mat-mdc-slide-toggle-checked",s.checked)("mat-slide-toggle-full-width",s.fullWidth)("_mat-animation-noopable",s._noopAnimations))},inputs:{name:"name",id:"id",labelPosition:"labelPosition",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],required:[2,"required","required",ae],color:"color",disabled:[2,"disabled","disabled",ae],fullWidth:[2,"fullWidth","fullWidth",ae],disableRipple:[2,"disableRipple","disableRipple",ae],tabIndex:[2,"tabIndex","tabIndex",o=>o==null?0:Kc(o)],checked:[2,"checked","checked",ae],hideIcon:[2,"hideIcon","hideIcon",ae],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ae]},outputs:{change:"change",toggleChange:"toggleChange"},exportAs:["matSlideToggle"],features:[Ae([{provide:$r,useExisting:Qe(()=>t),multi:!0},{provide:qi,useExisting:t,multi:!0}]),Ke],ngContentSelectors:i,decls:14,vars:27,consts:[["switch",""],["mat-internal-form-field","",3,"labelPosition"],["role","switch","type","button",1,"mdc-switch",3,"click","tabIndex","disabled"],[1,"mat-mdc-slide-toggle-touch-target"],[1,"mdc-switch__track"],[1,"mdc-switch__handle-track"],[1,"mdc-switch__handle"],[1,"mdc-switch__shadow"],[1,"mdc-elevation-overlay"],[1,"mdc-switch__ripple"],["mat-ripple","",1,"mat-mdc-slide-toggle-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-switch__icons"],[1,"mdc-label",3,"click","for"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--on"],["d","M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--off"],["d","M20 13H4v-2h16v2z"]],template:function(a,s){if(a&1&&(ke(),_(0,"div",1)(1,"button",2,0),ee("click",function(){return s._handleClick()}),Ne(3,"div",3)(4,"span",4),_(5,"span",5)(6,"span",6)(7,"span",7),Ne(8,"span",8),w(),_(9,"span",9),Ne(10,"span",10),w(),le(11,r,5,0,"span",11),w()()(),_(12,"label",12),ee("click",function(c){return c.stopPropagation()}),P(13),w()()),a&2){let l=jt(2);ve("labelPosition",s.labelPosition),S(),V("mdc-switch--selected",s.checked)("mdc-switch--unselected",!s.checked)("mdc-switch--checked",s.checked)("mdc-switch--disabled",s.disabled)("mat-mdc-slide-toggle-disabled-interactive",s.disabledInteractive),ve("tabIndex",s.disabled&&!s.disabledInteractive?-1:s.tabIndex)("disabled",s.disabled&&!s.disabledInteractive),ge("id",s.buttonId)("name",s.name)("aria-label",s.ariaLabel)("aria-labelledby",s._getAriaLabelledBy())("aria-describedby",s.ariaDescribedby)("aria-required",s.required||null)("aria-checked",s.checked)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),S(9),ve("matRippleTrigger",l)("matRippleDisabled",s.disableRipple||s.disabled)("matRippleCentered",!0),S(),ce(s.hideIcon?-1:11),S(),ve("for",s.buttonId),ge("id",s._labelId)}},dependencies:[zd,hS],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return t})();function xO(t,n){if(t&1){let e=Vt();rt(0,"td",2),Za("click",function(){let r=Nt(e).$implicit,o=De();return kt(o.onClick(r))}),de(1),ot()}if(t&2){let e=n.$implicit,i=De();V("highlight",i.isHighlighted(e)),S(),Rt(i.values[e]||"\xA0")}}function SO(t,n){if(t&1){let e=Vt();rt(0,"td",2),Za("click",function(){let r=Nt(e).$implicit,o=De();return kt(o.onClick(r))}),de(1),ot()}if(t&2){let e=n.$implicit,i=De();V("highlight",i.isHighlighted(e)),S(),Rt(i.values[e]||"\xA0")}}var lu=(()=>{class t{get highlightIndex(){return this.highlightIndices.length>0?this.highlightIndices[0]:null}set highlightIndex(e){this.highlightIndices=e!=null?[e]:[]}constructor(){this.values=[],this.highlightIndices=[],this.indexClick=new J,this.firstHalfIndices=[0,1,2,3,4],this.secondHalfIndices=[5,6,7,8,9]}ngOnChanges(e){this.firstHalfIndices=[...this.getFirstHalfIndices()],this.secondHalfIndices=[...this.getSecondHalfIndices()]}onClick(e){this.indexClick.emit(e)}isHighlighted(e){return this.highlightIndices.includes(e)}*getFirstHalfIndices(){let e=this.getHalfSize();for(let i=0;i<e;i++)yield i}*getSecondHalfIndices(){let e=this.getHalfSize();for(let i=0;i<e;i++)yield i+e}getHalfSize(){return Math.max(5,Math.ceil(this.values.length/2))}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-decimal-grid"]],inputs:{values:"values",highlightIndices:"highlightIndices",highlightIndex:"highlightIndex"},outputs:{indexClick:"indexClick"},features:[Ke],decls:7,vars:0,consts:[[1,"decimal-grid"],[3,"highlight"],[3,"click"]],template:function(i,r){i&1&&(rt(0,"table",0)(1,"tr"),Li(2,xO,2,3,"td",1,Fi),ot(),rt(4,"tr"),Li(5,SO,2,3,"td",1,Fi),ot()()),i&2&&(S(2),Pi(r.firstHalfIndices),S(3),Pi(r.secondHalfIndices))},styles:[".decimal-grid[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border:1px solid #9c27b0}.decimal-grid[_ngcontent-%COMP%]   td.highlight[_ngcontent-%COMP%]{background-color:#4caf50}.decimal-grid[_ngcontent-%COMP%]{border-collapse:collapse}.decimal-grid[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{font-size:1.8rem;width:1.6em;height:1.6em;padding:.2em;text-align:center;vertical-align:middle;cursor:pointer;-webkit-user-select:none;user-select:none}"],changeDetection:1})}}return t})();var CO=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return t})(),EO={passive:!0},gS=(()=>{class t{_platform=u(Me);_ngZone=u(D);_renderer=u(gt).createRenderer(null,null);_styleLoader=u(Et);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return qe;this._styleLoader.load(CO);let i=Ct(e),r=this._monitoredElements.get(i);if(r)return r.subject;let o=new E,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!i.classList.contains(a)?(i.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&i.classList.contains(a)&&(i.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(i.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(i,"animationstart",s,EO)));return this._monitoredElements.set(i,{subject:o,unlisten:l}),o}stopMonitoring(e){let i=Ct(e),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove("cdk-text-field-autofill-monitored"),i.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(i))}ngOnDestroy(){this._monitoredElements.forEach((e,i)=>this.stopMonitoring(i))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var bS=new b("MAT_INPUT_VALUE_ACCESSOR");var tg=class{_box;_destroyed=new E;_resizeSubject=new E;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new M(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),i.unsubscribe(),this._elementObservables.delete(n)}}).pipe(I(e=>e.filter(i=>i.target===n)),me(e=>e.length>0),Fu({bufferSize:1,refCount:!0}),xe(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},vS=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=u(D);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new tg(r)),this._observers.get(r).observe(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var Bs=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["mat-label"]]})}return t})(),DO=new b("MatError");var ng=(()=>{class t{align="start";id=u(Ut).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(Vi("id",r.id),ge("align",null),V("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return t})(),IO=new b("MatPrefix");var ES=new b("MatSuffix"),ig=(()=>{class t{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[Ae([{provide:ES,useExisting:t}])]})}return t})(),DS=new b("FloatingLabelParent"),yS=(()=>{class t{_elementRef=u($);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=u(vS);_ngZone=u(D);_parent=u(DS);_resizeSubscription=new we;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return NO(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&V("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function NO(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var _S="mdc-line-ripple--active",cu="mdc-line-ripple--deactivating",wS=(()=>{class t{_elementRef=u($);_cleanupTransitionEnd;constructor(){let e=u(D),i=u(ze);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(cu),e.add(_S)}deactivate(){this._elementRef.nativeElement.classList.add(cu)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(cu);e.propertyName==="opacity"&&r&&i.remove(_S,cu)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),xS=(()=>{class t{_elementRef=u($);_ngZone=u(D);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(".mdc-floating-label");i?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width="":i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["notch"];return A({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&et(e,5),o&2){let s;q(s=Z())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&V("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(ke(),At(0,"div",1),rt(1,"div",2,0),P(3),ot(),At(4,"div",3))},encapsulation:2})})()}return t})(),rg=(()=>{class t{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t})}return t})();var og=new b("MatFormField"),kO=new b("MAT_FORM_FIELD_DEFAULT_OPTIONS"),SS="fill",MO="auto",CS="fixed",TO="translateY(-50%)",Gr=(()=>{class t{_elementRef=u($);_changeDetectorRef=u(Ge);_platform=u(Me);_idGenerator=u(Ut);_ngZone=u(D);_defaults=u(kO,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return cn(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Ya("iconPrefixContainer");_textPrefixContainerSignal=Ya("textPrefixContainer");_iconSuffixContainerSignal=Ya("iconSuffixContainer");_textSuffixContainerSignal=Ya("textSuffixContainer");_prefixSuffixContainers=bt(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=nw(Bs);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=tt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||MO}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||SS;this._appearanceSignal.set(i)}_appearanceSignal=W(SS);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||CS}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||CS}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new E;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=st();constructor(){let e=this._defaults,i=u(li);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Yt(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=js(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!js(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=bt(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let i=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(rn([void 0,void 0]),I(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),Ru(),me(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!js(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(xe(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),rr(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){xh({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=bt(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(js(i)){let r=i();return e==="valid"?r.valid():e==="dirty"?r.dirty():e==="touched"?r.touched():e==="pending"?r.pending():e==="untouched"?!r.touched():e==="pristine"?!r.dirty():e==="invalid"?!r.valid():!1}else{let r=i;return e==="valid"?r.valid:e==="dirty"?r.dirty:e==="touched"?r.touched:e==="pending"?r.pending:e==="untouched"?r.untouched:e==="pristine"?r.pristine:e==="invalid"?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||e;r=e.concat(i.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=i?.getBoundingClientRect().width??0,l=r?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",m=`${a+s}px`,f=`calc(${d} * (${m} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,p=`var(--mat-mdc-form-field-label-transform, ${TO} translateX(${f}))`,x=a+s+l+c;return[p,x]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["iconPrefixContainer"],i=["textPrefixContainer"],r=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c(Y,pe){Y&1&&Ne(0,"span",21)}function d(Y,pe){if(Y&1&&(_(0,"label",20),P(1,1),le(2,c,1,0,"span",21),w()),Y&2){let v=De(2);ve("floating",v._shouldLabelFloat())("monitorResize",v._hasOutline())("id",v._labelId),ge("for",v._control.disableAutomaticLabeling?null:v._control.id),S(2),ce(!v.hideRequiredMarker&&v._unwrapMaybeSignal(v._control.required)?2:-1)}}function m(Y,pe){if(Y&1&&le(0,d,3,5,"label",20),Y&2){let v=De();ce(v._hasFloatingLabel()?0:-1)}}function h(Y,pe){Y&1&&Ne(0,"div",7)}function f(Y,pe){}function p(Y,pe){if(Y&1&&Nr(0,f,0,0,"ng-template",13),Y&2){De(2);let v=jt(1);ve("ngTemplateOutlet",v)}}function x(Y,pe){if(Y&1&&(_(0,"div",9),le(1,p,1,1,null,13),w()),Y&2){let v=De();ve("matFormFieldNotchedOutlineOpen",v._shouldLabelFloat()),S(),ce(v._forceDisplayInfixLabel()?-1:1)}}function C(Y,pe){Y&1&&(_(0,"div",10,2),P(2,2),w())}function F(Y,pe){Y&1&&(_(0,"div",11,3),P(2,3),w())}function B(Y,pe){}function Le(Y,pe){if(Y&1&&Nr(0,B,0,0,"ng-template",13),Y&2){De();let v=jt(1);ve("ngTemplateOutlet",v)}}function ui(Y,pe){Y&1&&(_(0,"div",14,4),P(2,4),w())}function pn(Y,pe){Y&1&&(_(0,"div",15,5),P(2,5),w())}function Zi(Y,pe){Y&1&&Ne(0,"div",16)}function Ki(Y,pe){Y&1&&(_(0,"div",18),P(1,6),w())}function mi(Y,pe){if(Y&1&&(_(0,"mat-hint",22),de(1),w()),Y&2){let v=De(2);ve("id",v._hintLabelId),S(),Rt(v.hintLabel)}}function tn(Y,pe){if(Y&1&&(_(0,"div",19),le(1,mi,2,2,"mat-hint",22),P(2,7),Ne(3,"div",23),P(4,8),w()),Y&2){let v=De();S(),ce(v.hintLabel?1:-1)}}return A({type:t,selectors:[["mat-form-field"]],contentQueries:function(pe,v,_e){if(pe&1&&(Bc(_e,v._labelChild,Bs,5),xt(_e,rg,5)(_e,IO,5)(_e,ES,5)(_e,DO,5)(_e,ng,5)),pe&2){Uc();let vt;q(vt=Z())&&(v._formFieldControl=vt.first),q(vt=Z())&&(v._prefixChildren=vt),q(vt=Z())&&(v._suffixChildren=vt),q(vt=Z())&&(v._errorChildren=vt),q(vt=Z())&&(v._hintChildren=vt)}},viewQuery:function(pe,v){if(pe&1&&(zc(v._iconPrefixContainerSignal,e,5)(v._textPrefixContainerSignal,i,5)(v._iconSuffixContainerSignal,r,5)(v._textSuffixContainerSignal,o,5),et(a,5)(e,5)(i,5)(r,5)(o,5)(yS,5)(xS,5)(wS,5)),pe&2){Uc(4);let _e;q(_e=Z())&&(v._textField=_e.first),q(_e=Z())&&(v._iconPrefixContainer=_e.first),q(_e=Z())&&(v._textPrefixContainer=_e.first),q(_e=Z())&&(v._iconSuffixContainer=_e.first),q(_e=Z())&&(v._textSuffixContainer=_e.first),q(_e=Z())&&(v._floatingLabel=_e.first),q(_e=Z())&&(v._notchedOutline=_e.first),q(_e=Z())&&(v._lineRipple=_e.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(pe,v){pe&2&&V("mat-mdc-form-field-label-always-float",v._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",v._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",v._hasIconSuffix)("mat-form-field-invalid",v._unwrapMaybeSignal(v._control.errorState))("mat-form-field-disabled",v._unwrapMaybeSignal(v._control.disabled))("mat-form-field-autofilled",v._unwrapMaybeSignal(v._control.autofilled))("mat-form-field-appearance-fill",v.appearance=="fill")("mat-form-field-appearance-outline",v.appearance=="outline")("mat-form-field-hide-placeholder",v._hasFloatingLabel()&&!v._shouldLabelFloat())("mat-primary",v.color!=="accent"&&v.color!=="warn")("mat-accent",v.color==="accent")("mat-warn",v.color==="warn")("ng-untouched",v._shouldForward("untouched"))("ng-touched",v._shouldForward("touched"))("ng-pristine",v._shouldForward("pristine"))("ng-dirty",v._shouldForward("dirty"))("ng-valid",v._shouldForward("valid"))("ng-invalid",v._shouldForward("invalid"))("ng-pending",v._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Ae([{provide:og,useExisting:t},{provide:DS,useExisting:t}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(pe,v){if(pe&1&&(ke(s),Nr(0,m,1,1,"ng-template",null,0,Gc),_(2,"div",6,1),ee("click",function(vt){return v._control.onContainerClick(vt)}),le(4,h,1,0,"div",7),_(5,"div",8),le(6,x,2,2,"div",9),le(7,C,3,0,"div",10),le(8,F,3,0,"div",11),_(9,"div",12),le(10,Le,1,1,null,13),P(11),w(),le(12,ui,3,0,"div",14),le(13,pn,3,0,"div",15),w(),le(14,Zi,1,0,"div",16),w(),_(15,"div",17),le(16,Ki,2,0,"div",18)(17,tn,5,1,"div",19),w()),pe&2){let _e,vt=v._unwrapMaybeSignal(v._control.disabled);S(2),V("mdc-text-field--filled",!v._hasOutline())("mdc-text-field--outlined",v._hasOutline())("mdc-text-field--no-label",!v._hasFloatingLabel())("mdc-text-field--disabled",vt)("mdc-text-field--invalid",v._unwrapMaybeSignal(v._control.errorState)),S(2),ce(!v._hasOutline()&&!vt?4:-1),S(2),ce(v._hasOutline()?6:-1),S(),ce(v._hasIconPrefix?7:-1),S(),ce(v._hasTextPrefix?8:-1),S(2),ce(!v._hasOutline()||v._forceDisplayInfixLabel()?10:-1),S(2),ce(v._hasTextSuffix?12:-1),S(),ce(v._hasIconSuffix?13:-1),S(),ce(v._hasOutline()?-1:14),S(),V("mat-mdc-form-field-subscript-dynamic-size",v.subscriptSizing==="dynamic");let PS=v._getSubscriptMessageType();S(),ce((_e=PS)==="error"?16:_e==="hint"?17:-1)}},dependencies:[yS,xS,Dh,wS,ng],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return t})();var IS=(()=>{class t{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=k({token:t,factory:t.\u0275fac})}return t})();var du=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(n,e,i,r,o){this._defaultMatcher=n,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o,e?cn(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let n=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==n&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(n){if(this.formField&&n?.isSignalErrorState)return n.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return n?.isErrorState(i,e)??!1}};var AO=["button","checkbox","file","hidden","image","radio","range","reset","submit"],RO=new b("MAT_INPUT_CONFIG"),Jo=(()=>{class t{_elementRef=u($);_platform=u(Me);ngControl=u(Wi,{optional:!0,self:!0});_autofillMonitor=u(gS);_ngZone=u(D);_formField=u(og,{optional:!0});_renderer=u(ze);_uid=u(Ut).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=u(RO,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new E;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=tt(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Ps.required)??!1}set required(e){this._required=tt(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&Cp().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=tt(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>Cp().has(e));constructor(){let e=u(Yp,{optional:!0}),i=u(Qp,{optional:!0}),r=u(IS),o=u(bS,{optional:!0,self:!0}),a=u(au,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?cn(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new du(r,a||this.ngControl,i,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&Yt(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type==="number"?(i.type="text",i.setSelectionRange(0,0),i.type="number"):i.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=e,e?i.setAttribute("placeholder",e):i.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){AO.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,i=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let i=e.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(i,r){i&1&&ee("focus",function(){return r._focusChanged(!0)})("blur",function(){return r._focusChanged(!1)})("input",function(){return r._onInput()}),i&2&&(Vi("id",r.id)("disabled",r.disabled&&!r.disabledInteractive)("required",r.required),ge("name",r.name||null)("readonly",r._getReadonlyAttribute())("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("aria-invalid",r.empty&&r.required?null:r.errorState)("aria-required",r.required)("id",r.id),V("mat-input-server",r._isServer)("mat-mdc-form-field-textarea-control",r._isInFormField&&r._isTextarea)("mat-mdc-form-field-input-control",r._isInFormField)("mat-mdc-input-disabled-interactive",r.disabledInteractive)("mdc-text-field__input",r._isInFormField)("mat-mdc-native-select-inline",r._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",ae]},exportAs:["matInput"],features:[Ae([{provide:rg,useExisting:t}]),Ke]})}return t})();function OO(t,n){if(t&1&&(_(0,"span",8),de(1),w()),t&2){let e=De(2);S(),Rt(e.product)}}function FO(t,n){if(t&1&&(_(0,"div",7),de(1),le(2,OO,2,1,"span",8),w()),t&2){let e=De();S(),To(" ",e.factor1," \xD7 ",e.factor2," = "),S(),ce(e.productVisible?2:-1)}}var NS=(()=>{class t{get product(){return this.factor1*this.factor2}constructor(){this.firstFactorValues=["1","2","3","4","5","6","7","8","9","10","11","12"],this.running=new Pe(!1),this.speed=new Pe(8),this.mixAndMatch=!1,this.factors=[1],this.factor1=1,this.factor2=1,this.productVisible=!1,this.disposed=new E}ngOnInit(){vi([this.speed,this.running]).pipe(Fe(([e,i])=>{let r=(11-e)*1e3;return i?jn(r,r).pipe(I(()=>i)):R(!1)}),xe(this.disposed),me(e=>e)).subscribe(()=>{this.productVisible&&this.chooseFactors(),this.productVisible=!this.productVisible}),this.running.pipe(ar(),xe(this.disposed)).subscribe(e=>{e&&(this.productVisible=!1,this.chooseFactors())})}ngOnDestroy(){this.disposed.next()}factorSelected(e){let i=parseInt(this.firstFactorValues[e]);this.mixAndMatch?this.factors.includes(i)?this.factors=this.factors.filter(r=>r!==i):this.factors.push(i):this.factors=[i]}getHighlightIndices(){return this.factors.map(e=>this.firstFactorValues.indexOf(e.toFixed(0)))}toggleRunning(){this.running.next(!this.running.value)}chooseFactors(){this.factor1=this.factors[Math.floor(Math.random()*this.factors.length)];let e=0;do e=Math.floor(Math.random()*12);while(e===this.factor2);this.factor2=e}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-multiplication-facts"]],decls:24,vars:15,consts:[[1,"math-problem"],[1,"settings"],[1,"factor"],[3,"ngModelChange","ngModel"],[3,"indexClick","values","highlightIndices"],["matInput","","type","number","min","1","max","10",3,"ngModelChange","ngModel","disabled"],["matSuffix","","mat-raised-button","","color","primary",1,"start-button",3,"click"],[1,"problem-text"],[1,"answer"]],template:function(i,r){i&1&&(_(0,"div",0)(1,"h2"),de(2,"Multiplication Facts"),w(),_(3,"p"),de(4," Presents multiplication facts and their answers quickly. Try to get the right answer before it appears! "),w(),_(5,"div",1)(6,"div",2)(7,"h3"),de(8,"Select a Factor:"),w(),_(9,"p")(10,"mat-slide-toggle",3),Rc(),$c("ngModelChange",function(a){return ph(r.mixAndMatch,a)||(r.mixAndMatch=a),a}),w(),de(11," Mix & Match \u{1F92A}"),w(),_(12,"app-decimal-grid",4),ee("indexClick",function(a){return r.factorSelected(a)}),w()(),_(13,"mat-form-field")(14,"mat-label"),de(15,"Speed (1-10)"),w(),_(16,"input",5),ti(17,"async"),ti(18,"async"),Rc(),ee("ngModelChange",function(a){return r.speed.next(a)}),w()(),_(19,"button",6),ee("click",function(){return r.toggleRunning()}),de(20),ti(21,"async"),w()(),le(22,FO,3,3,"div",7),ti(23,"async"),w()),i&2&&(S(10),Hc("ngModel",r.mixAndMatch),Oc(),S(2),ve("values",r.firstFactorValues)("highlightIndices",r.getHighlightIndices()),S(4),ve("ngModel",ni(17,7,r.speed))("disabled",ni(18,9,r.running)),Oc(),S(4),Rt(ni(21,11,r.running)?"Stop":"Start"),S(2),ce(ni(23,13,r.running)?22:-1))},dependencies:[pS,oS,nu,Jp,iS,Kp,Zp,Xp,lu,Gr,Bs,Jo,zr,ig,Xa],styles:[".factor[_ngcontent-%COMP%]{margin-bottom:2rem}.problem-text[_ngcontent-%COMP%]{font-size:2.4rem;border-radius:.2rem;padding:.5rem;margin-top:2rem;margin-right:2rem}.answer[_ngcontent-%COMP%]{text-decoration:underline}.start-button[_ngcontent-%COMP%]{margin-left:.6em}"],changeDetection:1})}}return t})();var LO=3e3,uu=(()=>{class t{constructor(){this.currentEmoji="\u{1F601}",this.pyroVisible=!1,u(Re).onDestroy(()=>clearTimeout(this.pyroTimeout))}onEmojiChange(e){this.currentEmoji=e}showPyro(){this.pyroVisible=!0,clearTimeout(this.pyroTimeout),this.pyroTimeout=setTimeout(()=>this.pyroVisible=!1,LO)}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275dir=O({type:t})}}return t})();function PO(t,n){if(t&1){let e=Vt();_(0,"div",1)(1,"app-decimal-grid",2),ee("indexClick",function(r){let o=Nt(e).$implicit,a=De();return kt(a.onClick(r+o*10))}),w()()}if(t&2){let e=n.$implicit,i=De();S(),ve("values",i.values.slice(e*10,(e+1)*10))}}var kS=(()=>{class t{constructor(){this.count=2,this.currentValue="\u{1F601}",this.values=[],this.indexes=[]}ngOnChanges(e){let i=this.count*10;this.values.length<i?this.values=[...this.values,...new Array(i-this.values.length).fill(null)]:this.values.length>i&&(this.values=this.values.slice(0,i)),e.count&&(this.indexes=Array.from(new Array(this.count).keys()))}onClick(e){this.values[e]=this.values[e]===this.currentValue?null:this.currentValue}clear(){this.values.fill(null,0,this.values.length)}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-decimal-grid-set"]],inputs:{count:"count",currentValue:"currentValue"},features:[Ke],decls:3,vars:0,consts:[[1,"decimal-grid-set"],[1,"decimal-grid"],[3,"indexClick","values"]],template:function(i,r){i&1&&(_(0,"div",0),Li(1,PO,2,1,"div",1,Fi),w()),i&2&&(S(),Pi(r.indexes))},dependencies:[lu],styles:[".decimal-grid[_ngcontent-%COMP%]{margin-bottom:1em;margin-right:1em;display:inline-block}"],changeDetection:1})}}return t})();var MS=(()=>{class t{_animationsDisabled=st();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(i,r){i&2&&V("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(i,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return t})();var TS=new b("MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS",{providedIn:"root",factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})}),AS=new b("MatButtonToggleGroup"),$O={provide:$r,useExisting:Qe(()=>ag),multi:!0},mu=class{source;value;constructor(n,e){this.source=n,this.value=e}},ag=(()=>{class t{_changeDetector=u(Ge);_dir=u(li,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=u(Ut).getId("mat-button-toggle-group-");vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(i=>i.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new J;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}change=new J;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=u(TS,{optional:!0});this.appearance=e&&e.appearance?e.appearance:"standard",this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new Ts(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||Bd(e))return;let r=e.target.id,o=this._buttonToggles.toArray().findIndex(s=>s.buttonId===r),a=null;switch(e.keyCode){case 32:case 13:a=this._buttonToggles.get(o)||null;break;case 38:a=this._getNextButton(o,-1);break;case 37:a=this._getNextButton(o,this.dir==="ltr"?-1:1);break;case 40:a=this._getNextButton(o,1);break;case 39:a=this._getNextButton(o,this.dir==="ltr"?1:-1);break;default:return}a&&(e.preventDefault(),a._onButtonClick(),a.focus())}_emitChangeEvent(e){let i=new mu(e,this.value);this._rawValue=i.value,this._controlValueAccessorChangeFn(i.value),this.change.emit(i)}_syncButtonToggle(e,i,r=!1,o=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?i?this._selectionModel.select(e):this._selectionModel.deselect(e):o=!0,o?Promise.resolve().then(()=>this._updateModelValue(e,r)):this._updateModelValue(e,r)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>"u"?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(i=>e.value!=null&&i===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let i=this._buttonToggles.get(e);if(!i.disabled){i.tabIndex=0;break}}}_getNextButton(e,i){let r=this._buttonToggles;for(let o=1;o<=r.length;o++){let a=(e+i*o+r.length)%r.length,s=r.get(a);if(s&&!s.disabled)return s}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let i=this._buttonToggles.toArray();if(this.multiple&&e?(Array.isArray(e),this._clearSelection(),e.forEach(r=>this._selectValue(r,i))):(this._clearSelection(),this._selectValue(e,i)),!this.multiple&&i.every(r=>r.tabIndex===-1)){for(let r of i)if(!r.disabled){r.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,i){for(let r of i)if(r.value===e){r.checked=!0,this._selectionModel.select(r),this.multiple||(r.tabIndex=0);break}}_updateModelValue(e,i){i&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static \u0275fac=function(i){return new(i||t)};static \u0275dir=O({type:t,selectors:[["mat-button-toggle-group"]],contentQueries:function(i,r,o){if(i&1&&xt(o,sg,5),i&2){let a;q(a=Z())&&(r._buttonToggles=a)}},hostAttrs:[1,"mat-button-toggle-group"],hostVars:6,hostBindings:function(i,r){i&1&&ee("keydown",function(a){return r._keydown(a)}),i&2&&(ge("role",r.multiple?"group":"radiogroup")("aria-disabled",r.disabled),V("mat-button-toggle-vertical",r.vertical)("mat-button-toggle-group-appearance-standard",r.appearance==="standard"))},inputs:{appearance:"appearance",name:"name",vertical:[2,"vertical","vertical",ae],value:"value",multiple:[2,"multiple","multiple",ae],disabled:[2,"disabled","disabled",ae],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ae],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",ae],hideMultipleSelectionIndicator:[2,"hideMultipleSelectionIndicator","hideMultipleSelectionIndicator",ae]},outputs:{valueChange:"valueChange",change:"change"},exportAs:["matButtonToggleGroup"],features:[Ae([$O,{provide:AS,useExisting:t}])]})}return t})(),sg=(()=>{class t{_changeDetectorRef=u(Ge);_elementRef=u($);_focusMonitor=u(ci);_idGenerator=u(Ut);_animationDisabled=st();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new J;constructor(){u(Et).load($i);let e=u(AS,{optional:!0}),i=u(new Nn("tabindex"),{optional:!0})||"",r=u(TS,{optional:!0});this._tabIndex=W(parseInt(i)||0),this.buttonToggleGroup=e,this._appearance=r&&r.appearance?r.appearance:"standard",this._disabledInteractive=r?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId("mat-button-toggle-"),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add("mat-button-toggle-animations-enabled"),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let i=this.buttonToggleGroup._buttonToggles.find(r=>r.tabIndex===0);i&&(i.tabIndex=-1),this.tabIndex=0}this.change.emit(new mu(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["button"],i=["*"];function r(o,a){if(o&1&&(_(0,"div",2),Ne(1,"mat-pseudo-checkbox",6),w()),o&2){let s=De();S(),ve("disabled",s.disabled)}}return A({type:t,selectors:[["mat-button-toggle"]],viewQuery:function(a,s){if(a&1&&et(e,5),a&2){let l;q(l=Z())&&(s._buttonElement=l.first)}},hostAttrs:["role","presentation",1,"mat-button-toggle"],hostVars:14,hostBindings:function(a,s){a&1&&ee("focus",function(){return s.focus()}),a&2&&(ge("aria-label",null)("aria-labelledby",null)("id",s.id)("name",null),V("mat-button-toggle-standalone",!s.buttonToggleGroup)("mat-button-toggle-checked",s.checked)("mat-button-toggle-disabled",s.disabled)("mat-button-toggle-disabled-interactive",s.disabledInteractive)("mat-button-toggle-appearance-standard",s.appearance==="standard"))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],id:"id",name:"name",value:"value",tabIndex:"tabIndex",disableRipple:[2,"disableRipple","disableRipple",ae],appearance:"appearance",checked:[2,"checked","checked",ae],disabled:[2,"disabled","disabled",ae],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ae]},outputs:{change:"change"},exportAs:["matButtonToggle"],ngContentSelectors:i,decls:7,vars:13,consts:[["button",""],["type","button",1,"mat-button-toggle-button","mat-focus-indicator",3,"click","id","disabled"],[1,"mat-button-toggle-checkbox-wrapper"],[1,"mat-button-toggle-label-content"],[1,"mat-button-toggle-focus-overlay"],["matRipple","",1,"mat-button-toggle-ripple",3,"matRippleTrigger","matRippleDisabled"],["state","checked","aria-hidden","true","appearance","minimal",3,"disabled"]],template:function(a,s){if(a&1&&(ke(),_(0,"button",1,0),ee("click",function(){return s._onButtonClick()}),le(2,r,2,1,"div",2),_(3,"span",3),P(4),w()(),Ne(5,"span",4)(6,"span",5)),a&2){let l=jt(1);ve("id",s.buttonId)("disabled",s.disabled&&!s.disabledInteractive||null),ge("role",s.isSingleSelector()?"radio":"button")("tabindex",s.disabled&&!s.disabledInteractive?-1:s.tabIndex)("aria-pressed",s.isSingleSelector()?null:s.checked)("aria-checked",s.isSingleSelector()?s.checked:null)("name",s._getButtonName())("aria-label",s.ariaLabel)("aria-labelledby",s.ariaLabelledby)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),S(2),ce(s.buttonToggleGroup&&(!s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideSingleSelectionIndicator||s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),S(4),ve("matRippleTrigger",l)("matRippleDisabled",s.disableRipple||s.disabled)}},dependencies:[zd,MS],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return t})();function GO(t,n){if(t&1&&(_(0,"mat-button-toggle",1),de(1),w()),t&2){let e=n.$implicit;ve("value",e),S(),Ka(" ",e," ")}}var RS=(()=>{class t{constructor(){this.options=["\u{1F601}","\u{1F47B}","\u{1F47D}","\u{1F916}","\u{1F63A}","\u{1F46E}\u200D\u2640\uFE0F","\u{1F469}\u200D\u{1F680}","\u{1F451}","\u{1F476}\u{1F3FD}","\u{1F430}","\u{1F34F}","\u26BD\uFE0F","\u{1F68C}","\u{1F680}","\u2764\uFE0F"],this.currentValue="\u{1F601}",this.currentValueChange=new J}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-emoji-selector"]],inputs:{currentValue:"currentValue"},outputs:{currentValueChange:"currentValueChange"},decls:5,vars:1,consts:[[1,"emojis",3,"valueChange","value"],[3,"value"]],template:function(i,r){i&1&&(_(0,"p"),de(1,` Pick an emoji!
`),w(),_(2,"mat-button-toggle-group",0),ee("valueChange",function(a){return r.currentValueChange.emit(a)}),Li(3,GO,2,2,"mat-button-toggle",1,Fi),w()),i&2&&(S(2),ve("value",r.currentValue),S(),Pi(r.options))},dependencies:[ag,sg],styles:[".mat-button-toggle-appearance-standard.mat-button-toggle[_ngcontent-%COMP%]{background-color:#9c27b0;color:#fff}.mat-button-toggle-appearance-standard.mat-button-toggle-checked[_ngcontent-%COMP%]{background-color:#4caf50;color:#000000de}.emojis[_ngcontent-%COMP%]{margin-bottom:2em}"],changeDetection:1})}}return t})();var fu=(()=>{class t{constructor(){}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-pyro"]],decls:3,vars:0,consts:[[1,"pyro"],[1,"before"],[1,"after"]],template:function(i,r){i&1&&(rt(0,"div",0),At(1,"div",1)(2,"div",2),ot())},styles:[".pyro[_ngcontent-%COMP%]{margin:0;padding:0;background:#000;overflow:hidden;position:absolute;left:0;top:0;height:100%;width:100%}.pyro[_ngcontent-%COMP%] > .before[_ngcontent-%COMP%], .pyro[_ngcontent-%COMP%] > .after[_ngcontent-%COMP%]{position:absolute;width:5px;height:5px;border-radius:50%;box-shadow:0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff;animation:1s _ngcontent-%COMP%_bang ease-out infinite backwards,1s _ngcontent-%COMP%_gravity ease-in infinite backwards,5s _ngcontent-%COMP%_position linear infinite backwards}.pyro[_ngcontent-%COMP%] > .after[_ngcontent-%COMP%]{animation-delay:1.25s,1.25s,1.25s;animation-duration:1.25s,1.25s,6.25s}@keyframes _ngcontent-%COMP%_bang{to{box-shadow:-164px -71.6666666667px #ff8000,-98.5px -290.8333333333px #00ff51,-169px -283.3333333333px #00ff84,-9px -110.8333333333px #ffae00,-149px -311.6666666667px #9f0,-174.5px -81.6666666667px #00f,-5.5px -92.5px #ff7300,-66.5px -20.8333333333px #e500ff,-236.5px -275.8333333333px #e1ff00,-219.5px -185.8333333333px #ae00ff,-36px -318.3333333333px #00fff7,-219.5px -27.5px #80f,-239.5px -391.6666666667px #ffea00,-125.5px -31.6666666667px #ff00bf,-143px -140.8333333333px #84ff00,-102px -18.3333333333px #2600ff,-172px -246.6666666667px #1f0,-230px -339.1666666667px #2f00ff,-147.5px -183.3333333333px #00ff6a,-96.5px -294.1666666667px #ff0095,-144px -.8333333333px #ff003c,-5px -263.3333333333px #0f3,-38px -291.6666666667px #51ff00,-138.5px -55px #ff008c,-219px -48.3333333333px #a6ff00,-76px -323.3333333333px #f50,-204px -359.1666666667px #40ff00,-9px -140.8333333333px #ff0062,-83.5px -99.1666666667px #00ff62,-3.5px -5px #ff0095,-189.5px -338.3333333333px #2bff00,-226px -210.8333333333px #ff00d0,-20.5px -53.3333333333px #ff004c,-84px -103.3333333333px #0051ff,-71px -275.8333333333px #0f9,-176.5px -18.3333333333px #40f,-245.5px -139.1666666667px #00ff91,-246.5px -310px #ff7300,-248px -101.6666666667px #f03,-57.5px -95.8333333333px #00ff7b,-30.5px -308.3333333333px #ff1a00,-126.5px -378.3333333333px #0f1,-239.5px -45.8333333333px #eaff00,-242.5px -34.1666666667px #0ef,-57px -355px #f0c,-41px -115.8333333333px #5900ff,-79.5px -119.1666666667px #00ff3c,-131.5px -303.3333333333px #00d0ff,-139.5px -132.5px #7b00ff,-55.5px -355px #3700ff,-225.5px -240.8333333333px #00ff48}}@keyframes _ngcontent-%COMP%_gravity{to{transform:translateY(200px);opacity:0}}@keyframes _ngcontent-%COMP%_position{0%,19.9%{margin-top:10%;margin-left:40%}20%,39.9%{margin-top:40%;margin-left:30%}40%,59.9%{margin-top:20%;margin-left:70%}60%,79.9%{margin-top:30%;margin-left:20%}80%,99.9%{margin-top:30%;margin-left:80%}}"],changeDetection:1})}}return t})();var WO=["answer"],qO=["grid"];function ZO(t,n){t&1&&Ne(0,"app-pyro")}var OS=(()=>{class t extends uu{constructor(){super()}ngOnInit(){this.randomProblem()}randomProblem(){this.operand1=Math.floor(Math.random()*9+1),this.operand2=Math.floor(Math.random()*19/this.operand1+1),this.answer.nativeElement.value=""}check(){try{let e=parseInt(this.answer.nativeElement.value,10),i=this.operand1*this.operand2;e===i?this.right():this.wrong()}catch(e){this.wrong()}}right(){this.showPyro(),this.randomProblem(),this.grid.clear()}wrong(){}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-multiplication"]],viewQuery:function(i,r){if(i&1&&et(WO,7)(qO,7),i&2){let o;q(o=Z())&&(r.answer=o.first),q(o=Z())&&(r.grid=o.first)}},features:[he],decls:17,vars:6,consts:[["answer",""],["grid",""],[1,"math-problem"],[1,"problem-text"],[1,"problem-answer"],["matInput","","type","number","value","","placeholder","answer here","min","0"],[3,"currentValueChange","currentValue"],[3,"count","currentValue"],[1,"buttons"],["mat-raised-button","","color","primary",3,"click"]],template:function(i,r){if(i&1){let o=Vt();_(0,"div",2)(1,"h2"),de(2,"Multiplication"),w(),_(3,"div",3),de(4),_(5,"mat-form-field",4),Ne(6,"input",5,0),w()(),_(8,"app-emoji-selector",6),ee("currentValueChange",function(s){return r.onEmojiChange(s)}),w(),Ne(9,"app-decimal-grid-set",7,1),_(11,"p",8)(12,"button",9),ee("click",function(){return r.check()}),de(13,"Check My Answer!"),w(),_(14,"button",9),ee("click",function(){Nt(o);let s=jt(10);return kt(s.clear())}),de(15,"Clear"),w()()(),le(16,ZO,1,0,"app-pyro")}i&2&&(S(4),To(" ",r.operand1," \xD7 ",r.operand2," = "),S(4),ve("currentValue",r.currentEmoji),S(),ve("count",2)("currentValue",r.currentEmoji),S(7),ce(r.pyroVisible?16:-1))},dependencies:[Gr,Jo,RS,kS,zr,fu],styles:[".problem-text[_ngcontent-%COMP%]{display:inline-block;font-size:1.8rem;border-radius:.2rem;padding:.5rem;margin-right:2rem;border:1px solid #4caf50}.buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-right:1rem}"],changeDetection:1})}}return t})();var lg=(t,n)=>Math.floor(Math.random()*(n-t+1)+t);var KO=["answer"];function YO(t,n){if(t&1&&(_(0,"span"),de(1),ti(2,"async"),w()),t&2){let e=De();S(),Rt(ni(2,1,e.wrongMessage))}}function QO(t,n){t&1&&Ne(0,"app-pyro")}var FS=(()=>{class t extends uu{constructor(){super(),this.wrongMessage=new Pe(""),this.isWrong=this.wrongMessage.pipe(Fe(e=>e?R(!0,!1).pipe(ro(i=>da(i?0:3e3))):R(!1)))}ngOnInit(){this.randomProblem()}randomProblem(){this.operand1=lg(100,999),this.operand2=lg(0,this.operand1),this.answer.nativeElement.value=""}check(){try{let e=parseInt(this.answer.nativeElement.value,10),i=this.operand1-this.operand2;e===i?this.right():this.wrong(isNaN(e)?"blank":e.toFixed(0))}catch(e){this.wrong("?")}}right(){this.showPyro(),this.randomProblem()}wrong(e){this.wrongMessage.next(`\u2639\uFE0F Sorry, ${e} isn't correct. Try again!`)}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=A({type:t,selectors:[["app-three-digit-subtraction"]],viewQuery:function(i,r){if(i&1&&et(KO,7),i&2){let o;q(o=Z())&&(r.answer=o.first)}},features:[he],decls:23,vars:6,consts:[["answer",""],[1,"math-problem"],[1,"problem-text"],[1,"operand-line"],[1,"operand","operand1"],[1,"operator"],[1,"operand","operand2"],[1,"problem-answer"],["matInput","","type","number","value","","placeholder","answer here","min","0"],[1,"buttons"],["mat-raised-button","","color","primary",3,"click"],["mat-raised-button","","color","accent",3,"click"]],template:function(i,r){i&1&&(_(0,"div",1)(1,"h2"),de(2,"Three Digit Subtraction"),w(),_(3,"div",2)(4,"div",3)(5,"span",4),de(6),w()(),_(7,"div",3)(8,"span",5),de(9,"-"),w(),_(10,"span",6),de(11),w()(),_(12,"mat-form-field",7),Ne(13,"input",8,0),w()(),_(15,"p",9)(16,"button",10),ee("click",function(){return r.check()}),de(17,"Check My Answer!"),w(),_(18,"button",11),ee("click",function(){return r.randomProblem()}),de(19,"Too hard, new problem"),w(),le(20,YO,3,3,"span"),ti(21,"async"),w()(),le(22,QO,1,0,"app-pyro")),i&2&&(S(6),Rt(r.operand1),S(5),Rt(r.operand2),S(9),ce(ni(21,4,r.isWrong)?20:-1),S(2),ce(r.pyroVisible?22:-1))},dependencies:[Gr,Jo,zr,fu,Xa],styles:[".problem-text[_ngcontent-%COMP%]{display:inline-block;font-size:1.8rem;border-radius:.2rem;padding:.5rem;margin-right:2rem;border:1px solid #4caf50}.operand[_ngcontent-%COMP%]{display:inline-block;width:4rem;text-align:right}.operand1[_ngcontent-%COMP%]{margin-left:1rem}.operand2[_ngcontent-%COMP%]{border-bottom:1px solid}.operator[_ngcontent-%COMP%]{display:inline-block;width:1rem;text-align:left}.problem-answer[_ngcontent-%COMP%]{margin-top:2em}.buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-right:1rem}"],changeDetection:1})}}return t})();var LS=[{path:"multiplication",component:OS},{path:"multiplication-facts",component:NS},{path:"three-digit-subtraction",component:FS},{path:"",redirectTo:"/multiplication",pathMatch:"full"},{path:"**",redirectTo:"/multiplication",pathMatch:"full"}];Fh(dS,{providers:[iw(),gp(LS),jx("ngsw-worker.js",{enabled:!lw(),registrationStrategy:"registerWhenStable:30000"})]}).catch(t=>console.error(t));
