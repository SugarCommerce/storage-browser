(()=>{"use strict";const e={n:t=>{const s=t&&t.__esModule?()=>t.default:()=>t;return e.d(s,{a:s}),s},d:(t,s)=>{for(var o in s)e.o(s,o)&&!e.o(t,o)&&Object.defineProperty(t,o,{enumerable:!0,get:s[o]})},o:(e,t)=>Object.hasOwn(e,t)},t=window.wp.domReady;var s=e.n(t);let o=0;function a(e,t,s,o=""){const a=e.createElement(t);return Object.entries(s).forEach(([e,t])=>a.setAttribute(e,t)),o&&(a.textContent=o),a}function n(e,t,s,n,r){const l=e.document||document,c="sugarcommerce-dialog-"+ ++o,i=l.activeElement,d=a(l,"dialog",{class:["sugarcommerce-dialog",e.className||""].join(" ").trim(),role:t.length?"dialog":"alertdialog","aria-labelledby":c+"-title"}),u=a(l,"form",{method:"dialog",class:"sugarcommerce-dialog__form"}),p=a(l,"div",{class:"sugarcommerce-dialog__actions"}),m=a(l,"button",{type:"button",class:"button sugarcommerce-dialog__cancel"},e.cancel||"Cancel"),f=a(l,"button",{type:"submit",class:"button sugarcommerce-dialog__accept "+(e.danger?"is-destructive":"button-primary")},e.accept||"OK");return u.append(a(l,"h2",{class:"sugarcommerce-dialog__title",id:c+"-title"},e.title||"")),e.text&&(u.append(a(l,"p",{class:"sugarcommerce-dialog__text",id:c+"-text"},e.text)),d.setAttribute("aria-describedby",c+"-text")),u.append(...t),p.append(m,f),u.append(p),d.append(u),l.body.append(d),new Promise(t=>{let o=!1;const a=e=>{o||(o=!0,d.open&&"function"==typeof d.close&&d.close(),d.remove(),i&&"function"==typeof i.focus&&i.isConnected&&i.focus(),t(e))};u.addEventListener("submit",e=>{e.preventDefault(),("function"!=typeof u.reportValidity||u.reportValidity())&&a(s())}),m.addEventListener("click",()=>a(n)),d.addEventListener("cancel",e=>{e.preventDefault(),a(n)}),d.addEventListener("keydown",e=>{"Escape"===e.key&&(e.preventDefault(),a(n))}),"function"==typeof d.showModal?d.showModal():d.setAttribute("open",""),(r||(e.danger?m:f)).focus()})}function r(e){return n(e,[],()=>!0,!1,null)}const l=window.wp.apiFetch;var c=e.n(l);const i="SugarCommerceStorageBrowser",d=(u=document.currentScript)&&u.id?u.id.replace(/-js$/,""):"";var u;function p(e=d){const t=window[i]=window[i]||{};return t[e]=t[e]||{}}function m(){return p().global||{}}function f(){return p().browser||{}}function g(e,t){const s=((f().i18n||{})[e]||{})[t];return"string"==typeof s?s:""}const h={connectionTest:{method:"GET",path:"/connection"},connectionCheck:{method:"GET",path:"/connection/check"},clearCache:{method:"DELETE",path:"/cache"},listBuckets:{method:"GET",path:"/buckets"},bucketDetails:{method:"GET",path:"/buckets/{bucket}"},browse:{method:"GET",path:"/buckets/{bucket}/browse"},listObjects:{method:"GET",path:"/buckets/{bucket}/objects"},deleteObject:{method:"DELETE",path:"/buckets/{bucket}/objects"},renameObject:{method:"PATCH",path:"/buckets/{bucket}/objects"},moveObject:{method:"POST",path:"/buckets/{bucket}/objects/move"},objectReferences:{method:"GET",path:"/buckets/{bucket}/objects/references"},downloadUrl:{method:"POST",path:"/buckets/{bucket}/objects/download-url"},uploadUrl:{method:"POST",path:"/buckets/{bucket}/objects/upload-url"},listFolders:{method:"GET",path:"/buckets/{bucket}/folders"},createFolder:{method:"POST",path:"/buckets/{bucket}/folders"},deleteFolder:{method:"DELETE",path:"/buckets/{bucket}/folders"},setupCors:{method:"PUT",path:"/buckets/{bucket}/cors"},deleteCors:{method:"DELETE",path:"/buckets/{bucket}/cors"},startUpload:{method:"POST",path:"/buckets/{bucket}/uploads"},uploadStatus:{method:"GET",path:"/buckets/{bucket}/uploads/{id}"},signParts:{method:"POST",path:"/buckets/{bucket}/uploads/{id}/parts"},completeUpload:{method:"POST",path:"/buckets/{bucket}/uploads/{id}/complete"},abortUpload:{method:"DELETE",path:"/buckets/{bucket}/uploads/{id}"}};function b(e,t={},s={}){const o=h[e];if(!o)return Promise.reject(new Error(`Unknown route: ${e}`));const a=m(),n=s.base||a.restUrl||"",r=s.nonce||a.restNonce||"",{method:l,path:i,body:d}=function(e,t={}){const s={...t};let o=e.path.replace(/\{(\w+)}/g,(e,t)=>{const o=s[t];return delete s[t],encodeURIComponent(o??"")});if("GET"===e.method||"DELETE"===e.method){const t=new URLSearchParams;Object.keys(s).forEach(e=>{void 0!==s[e]&&null!==s[e]&&t.append(e,String(s[e]))});const a=t.toString();return a&&(o+=(o.includes("?")?"&":"?")+a),{method:e.method,path:o,body:void 0}}return{method:e.method,path:o,body:s}}(o,t);return c()({url:n+i,method:l,data:d,headers:r?{"X-WP-Nonce":r}:{}}).then(e=>e||{},e=>Promise.reject(function(e){const t=e&&"object"==typeof e?e:{},s=new Error(t.message&&"fetch_error"!==t.code?t.message:g("upload","networkError")||"Network error occurred");return s.code=t.code||"",s.data=t.data||{},s.status="fetch_error"===t.code?0:Number(s.data.status||0),s}(e)))}const y=(e,t=document)=>t.querySelector(e),k=(e,t=document)=>Array.from(t.querySelectorAll(e));function v(e,t,s,o){const a=t=>{const a=t.target instanceof window.Element?t.target.closest(s):null;a&&e.contains(a)&&o(t,a)};return e.addEventListener(t,a),()=>e.removeEventListener(t,a)}class w{constructor(e){this.markup=String(e??"")}toString(){return this.markup}}const x=e=>new w(e);function _(e,...t){const s=e=>e instanceof w?e.markup:Array.isArray(e)?e.map(s).join(""):!1===e||null==e?"":function(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}(e);return new w(e.reduce((e,o,a)=>e+o+(a<t.length?s(t[a]):""),""))}function S(e){const t=document.createElement("template");return t.innerHTML=String(e).trim(),t.content.firstElementChild}function E(e){const t=f().icons||{};return x("string"==typeof t[e]?t[e]:"")}function $(e,t=300,s=!1){return new Promise(o=>{e?(e.style.transition=`opacity ${t}ms`,e.style.opacity="0",setTimeout(()=>{s?e.remove():(e.hidden=!0,e.style.opacity=""),o()},t)):o()})}function C(e,t=""){return!(!e||e.disabled||e.getAttribute("aria-busy")||(void 0===e.dataset.s3Label&&(e.dataset.s3Label=e.textContent),t&&(e.textContent=t),e.disabled=!0,e.classList.add("updating-message"),e.setAttribute("aria-busy","true"),0))}function L(e){e&&(void 0!==e.dataset.s3Label&&(e.textContent=e.dataset.s3Label,delete e.dataset.s3Label),e.disabled=!1,e.classList.remove("updating-message"),e.removeAttribute("aria-busy"))}function T(e){if(!e)return"0 Bytes";const t=["Bytes","KB","MB","GB","TB"],s=Math.min(t.length-1,Math.floor(Math.log(e)/Math.log(1024)));return`${parseFloat((e/Math.pow(1024,s)).toFixed(2))} ${t[s]}`}function A(e=1500){setTimeout(()=>window.location.reload(),e)}function M(e,t="info"){k(".s3-notification").forEach(e=>e.remove());const s=y(".s3-browser-container");if(!s)return;const o=document.createElement("div");o.className=`s3-notification s3-notification-${t}`,o.setAttribute("role","error"===t?"alert":"status"),o.textContent=e??"",s.prepend(o),o.scrollIntoView?.({block:"nearest",behavior:"smooth"}),setTimeout(()=>$(o,300,!0),5e3)}const D=window.wp.i18n,F='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',q=new Map;function P(e){const t=q.get(e);return t?(q.delete(e),document.removeEventListener("keydown",t.onKey,!0),t.opener&&t.opener.isConnected&&t.opener.focus(),$(t.overlay,200,!0)):Promise.resolve()}function j({id:e,title:t,content:s,buttons:o=[]}){document.getElementById(e)?.remove();const a=`${e}-title`,n=S(_`
		<div id="${e}" class="s3-modal-overlay">
			<div
				class="s3-modal"
				role="dialog"
				aria-modal="true"
				aria-labelledby="${a}"
			>
				<div class="s3-modal-header">
					<h2 id="${a}">${t}</h2>
					<button
						type="button"
						class="s3-modal-close"
						aria-label="${(0,D.__)("Close","sugarcommerce")}"
					>
						${E("close").markup?E("close"):x("&times;")}
					</button>
				</div>
				<div class="s3-modal-body">
					<div class="s3-modal-error" role="alert" hidden></div>
					${s}
					<div class="s3-modal-loading" hidden>
						<span class="spinner is-active"></span
						><span class="loading-text"></span>
					</div>
				</div>
				<div class="s3-modal-footer">
					${o.map(e=>_`<button
								type="button"
								class="button ${e.classes||"button-secondary"}"
								data-action="${e.action}"
							>
								${e.text}
							</button>`)}
				</div>
			</div>
		</div>
	`),r=n.querySelector(".s3-modal");document.body.append(n);const l=n.ownerDocument.activeElement;n.addEventListener("click",t=>{if(t.target===n||t.target.closest(".s3-modal-close"))return void P(e);const s=t.target.closest("button[data-action]"),a=s&&o.find(e=>e.action===s.dataset.action);a&&a.callback&&!s.disabled&&a.callback(n)});const c=t=>{if(n.isConnected)return"Escape"===t.key?(t.preventDefault(),void P(e)):void function(e,t){const s=Array.from(t.querySelectorAll(F)).filter(e=>!e.hidden&&null!==e.offsetParent);if("Tab"!==e.key||!s.length)return;const o=s[0],a=s[s.length-1],n=t.ownerDocument.activeElement;!e.shiftKey||n!==o&&t.contains(n)?e.shiftKey||n!==a||(e.preventDefault(),o.focus()):(e.preventDefault(),a.focus())}(t,r)};document.addEventListener("keydown",c,!0),q.set(e,{overlay:n,onKey:c,opener:l});const i=r.querySelector(".s3-modal-body").querySelector(F)||r.querySelector(".s3-modal-footer button");return i?.focus(),n}function O(e,t,s=""){const o=document.getElementById(e);if(!o)return;const a=o.querySelector(".s3-modal-loading");a.querySelector(".loading-text").textContent=s||g("loading","loadingText"),a.hidden=!t,o.querySelectorAll(".s3-modal-footer button").forEach(e=>{e.disabled=t}),t&&(o.querySelector(".s3-modal-error").hidden=!0)}function U(e,t){const s=document.getElementById(e);if(!s)return;const o=s.querySelector(".s3-modal-error");o.textContent=t,o.hidden=!1,O(e,!1)}function B(e){I(!0),document.body.append(S(_`
			<div class="s3-progress-overlay" role="status" aria-live="polite">
				<div class="s3-progress-modal">
					<div class="s3-progress-content">
						<div class="spinner is-active"></div>
						<div class="s3-progress-message">${e}</div>
					</div>
				</div>
			</div>
		`))}function I(e=!1){document.querySelectorAll(".s3-progress-overlay").forEach(t=>{e?t.remove():$(t,200,!0)})}const z=()=>_`<span class="s3-status-success"
		>&#10003; ${(0,D.__)("Yes","sugarcommerce")}</span
	>`,R=()=>_`<span class="s3-status-error"
		>&#10007; ${(0,D.__)("No","sugarcommerce")}</span
	>`,N=(e,t)=>_`<tr>
		<td><strong>${e}</strong></td>
		<td>${t}</td>
	</tr>`,H=(e,t)=>_`<div class="s3-details-section">
		<h4>${e}</h4>
		<table class="s3-details-table">
			${t}
		</table>
	</div>`;function G(e){const t=e.basic||{},s=e.cors||null,o=s&&s.analysis?s.analysis:null,a=e.permissions||null,n=o&&o.recommendations||[],r=o&&o.security_warnings||[];return _`
		<div class="s3-bucket-details-content">
			${H((0,D.__)("Bucket Information","sugarcommerce"),[N((0,D.__)("Bucket Name","sugarcommerce"),_`<code>${e.bucket}</code>`),t.region&&N((0,D.__)("Region","sugarcommerce"),t.region),t.created&&N((0,D.__)("Created","sugarcommerce"),t.created),N((0,D.__)("Provider","sugarcommerce"),e.providerName)])}
			${s&&H((0,D.__)("Upload Capability","sugarcommerce"),[N((0,D.__)("Upload Ready","sugarcommerce"),s.upload_ready?z():R()),N((0,D.__)("Current Domain","sugarcommerce"),s.current_origin),s.details&&_`<tr>
							<td colspan="2">
								<small>${s.details}</small>
							</td>
						</tr>`])}
			${o&&H((0,D.__)("CORS Configuration","sugarcommerce"),[N((0,D.__)("Has CORS","sugarcommerce"),o.has_cors?(0,D.__)("Yes","sugarcommerce"):(0,D.__)("No","sugarcommerce")),o.has_cors&&N((0,D.__)("Rules","sugarcommerce"),o.rules_count||0),o.has_cors&&r.length>0&&N((0,D.__)("Security Warnings","sugarcommerce"),_`<span class="s3-status-warning"
								>${r.length}</span
							>`)])}
			${a&&H((0,D.__)("Permissions","sugarcommerce"),[N((0,D.__)("Read Access","sugarcommerce"),a.read?z():R()),N((0,D.__)("Write Access","sugarcommerce"),a.write?z():R()),N((0,D.__)("Delete Access","sugarcommerce"),a.delete?z():R())])}
			${n.length>0&&_`<div class="s3-details-section">
					<h4>${(0,D.__)("Recommendations","sugarcommerce")}</h4>
					<ul class="s3-recommendations-list">
						${n.map(e=>_`<li>${e}</li>`)}
					</ul>
				</div>`}
		</div>
	`}function W(e){return _`
		<div class="s3-details-content">
			${H((0,D.__)("Basic Information","sugarcommerce"),[N((0,D.__)("Filename","sugarcommerce"),e.filename),N((0,D.__)("Object Key","sugarcommerce"),_`<code>${e.key}</code>`),N((0,D.__)("Size","sugarcommerce"),e.sizeFormatted),N((0,D.__)("Last Modified","sugarcommerce"),e.modifiedFormatted),N((0,D.__)("MIME Type","sugarcommerce"),e.mimeType),N((0,D.__)("Category","sugarcommerce"),e.category)])}
			${H((0,D.__)("Storage Information","sugarcommerce"),[N((0,D.__)("Storage Class","sugarcommerce"),e.storageClass),N((0,D.__)("ETag","sugarcommerce"),_`<code>${e.etag}</code>`),N((0,D.__)("Upload Type","sugarcommerce"),e.isMultipart?_`${(0,D.__)("Multipart","sugarcommerce")}${e.partCount?` (${e.partCount})`:""}`:(0,D.__)("Single part","sugarcommerce"))])}
		</div>
	`}function K(e,t,s){const o=e=>g("buckets",e),a="s3BucketDetailsModal";B(o("loadingDetails")),b("bucketDetails",{bucket:e,provider:t||m().providerId,current_origin:window.location.origin}).then(t=>{I(!0);const n=t.cors||{},l=e=>()=>P(a).then(e),c=[{text:o("browseBucket"),action:"browse",classes:"button-primary",callback:l(()=>s(e))}];n.analysis&&n.analysis.has_cors&&c.push({text:o("revokeCorsRules"),action:"revoke_cors",classes:"button-secondary button-destructive",callback:l(()=>async function(e){const t=e=>g("buckets",e);await r({title:t("revokeTitle").replace("{bucket}",e),text:t("revokeText"),accept:t("revokeAccept"),cancel:g("ui","cancel"),danger:!0})&&(B(t("revokingCors")),b("deleteCors",{bucket:e}).then(()=>{I(),M(t("revokeSuccess").replace("{bucket}",e),"success"),A(2e3)}).catch(e=>{I(),M(t("revokeError").replace("{message}",e.message),"error")}))}(e))}),n.upload_ready||c.push({text:g("cors","corsSetup"),action:"setup_cors",classes:"button-primary",callback:l(()=>async function(e){const t=e=>g("buckets",e);await r({title:t("corsSetupTitle").replace("{bucket}",e),text:t("corsSetupText").replace("{origin}",window.location.origin),accept:t("corsSetupAccept"),cancel:g("ui","cancel")})&&(B(t("settingUpCors")),b("setupCors",{bucket:e,origin:window.location.origin}).then(s=>{I(),M(s.message||t("corsSetupSuccess").replace("{bucket}",e),"success"),A(2e3)}).catch(s=>{I(),M(t("corsSetupError").replace("{message}",s.message),"error"),setTimeout(()=>function(e,t){const s=e=>g("buckets",e),o=m(),a=function(e,t,s){const o=["Content-Type","Content-Length"],a=e=>JSON.stringify(e,null,2),n=e=>Object.prototype.hasOwnProperty.call(s,e)?s[e]:s.default||"";switch(e){case"aws":return{where:n("aws"),rule:a([{ID:"UploadFromBrowser",AllowedOrigins:[t],AllowedMethods:["PUT"],AllowedHeaders:o,ExposeHeaders:[],MaxAgeSeconds:3600}])};case"r2":return{where:n("r2"),rule:a([{AllowedOrigins:[t],AllowedMethods:["PUT"],AllowedHeaders:o,MaxAgeSeconds:3600}])};case"backblaze":return{where:n("backblaze"),rule:a([{corsRuleName:"uploadFromBrowser",allowedOrigins:[t],allowedOperations:["s3_put"],allowedHeaders:["content-type","content-length"],exposeHeaders:[],maxAgeSeconds:3600}])};case"gcs":return{where:n("gcs"),rule:a([{origin:[t],method:["PUT"],responseHeader:o,maxAgeSeconds:3600}])};case"digitalocean":return{where:n("digitalocean"),rule:[`Origin: ${t}`,"Allowed Methods: PUT",`Allowed Headers: ${o.join(", ")}`,"Access Control Max Age: 3600"].join("\n")};default:return{where:n("default"),rule:a({CORSRules:[{ID:"UploadFromBrowser",AllowedOrigins:[t],AllowedMethods:["PUT"],AllowedHeaders:o,MaxAgeSeconds:3600}]})}}}(o.providerType,window.location.origin,{aws:s("corsWhereAws"),r2:s("corsWhereR2"),backblaze:s("corsWhereBackblaze"),gcs:s("corsWhereGcs"),digitalocean:s("corsWhereDigitalocean"),default:s("corsWhereDefault")});j({id:"s3CORSManualSetupModal",title:s("manualCorsSetup"),content:_`
			<div class="s3-cors-setup-content">
				<p>
					<strong>${s("autoSetupFailed")}</strong> ${s("manualSetupInstruction").replace("{provider}",o.providerName||s("s3CompatibleProvider"))}
				</p>
				${t&&_`<p class="s3-cors-setup-reason"><code>${t}</code></p>`}
				<div class="s3-cors-setup-details">
					<h4>${s("requiredCorsConfig")}</h4>
					<p>${a.where.replace("{bucket}",e)}</p>
					<textarea
						readonly
						rows="10"
						class="s3-cors-config-textarea"
					>
${a.rule}</textarea>
				</div>
				<div class="s3-cors-setup-details">
					<h4>${s("whatRuleDoes")}</h4>
					<ul class="s3-cors-rule-list">
						<li>
							<strong>${s("putMethodOnly")}</strong>
							${s("putMethodDesc")}
						</li>
						<li>
							<strong>${s("minimalHeaders")}</strong>
							${s("minimalHeadersDesc")}
						</li>
						<li>
							<strong>${s("singleOrigin")}</strong>
							${s("singleOriginDesc")}
						</li>
						<li>
							<strong>${s("oneHourCache")}</strong>
							${s("oneHourCacheDesc")}
						</li>
					</ul>
				</div>
				<div class="s3-cors-setup-warning">
					<p>
						<strong>${s("note")}</strong>
						${s("configOptimized")}
					</p>
				</div>
			</div>
		`,buttons:[{text:g("ui","close"),action:"close",callback:()=>P("s3CORSManualSetupModal")},{text:s("refreshPage"),action:"refresh",classes:"button-primary",callback:()=>window.location.reload()}]})}(e,s.message),1e3)}))}(e))}),c.push({text:g("ui","close"),action:"close",callback:()=>P(a)}),j({id:a,title:o("detailsTitle").replace("{bucket}",e),content:G({...t,bucket:e,providerName:m().providerName||""}),buttons:c})}).catch(e=>{I(),M(o("loadDetailsError").replace("{message}",e.message),"error")})}function V(e){const t=String(e??"");if(window.navigator.clipboard&&window.isSecureContext)return window.navigator.clipboard.writeText(t).then(()=>!0,()=>!1);const s=document.createElement("textarea");let o=!1;s.value=t,s.setAttribute("readonly",""),s.style.position="fixed",s.style.opacity="0",document.body.append(s),s.select();try{o=document.execCommand("copy")}catch{o=!1}return s.remove(),Promise.resolve(o)}const X=(e,t,s=!1)=>_`
	<li
		class="s3-folder-node${s?" is-root":""}"
		data-prefix="${e}"
		role="none"
	>
		<div
			class="s3-folder-row"
			role="treeitem"
			tabindex="${s?0:-1}"
			aria-expanded="false"
			aria-selected="false"
		>
			<span class="s3-folder-toggle" aria-hidden="true"></span>
			${E(s?"bucket":"folder")}
			<span class="s3-folder-label">${t}</span>
		</div>
		<ul class="s3-folder-children" role="group" hidden></ul>
	</li>
`;const Y=e=>({filename:e.dataset.filename||"",bucket:e.dataset.bucket||"",key:e.dataset.key||"",prefix:e.dataset.prefix||""});function J(e){if(e.dataset.s3Fetching)return;e.dataset.s3Fetching="1";const t=window.open("","_blank");b("downloadUrl",{bucket:e.dataset.bucket,key:e.dataset.key}).then(e=>{t?t.location=e.url:window.location=e.url}).catch(e=>{t?.close(),M(e.message,"error")}).finally(()=>{delete e.dataset.s3Fetching})}function Z(e){const t=Y(e);b("objectReferences",{bucket:t.bucket,key:t.key}).then(e=>e.references||[],()=>[]).then(e=>r(function(e,t){const s=[g("files","deleteText")];return t.length&&s.unshift(((e,t,s,o)=>[(1===e.length?t:s).replace("%d",String(e.length)),o.replace("{products}",e.map(e=>e.label).join(", "))].join(" "))(t,g("files","deleteBreaksOne"),g("files","deleteBreaksMany"),g("files","deleteSoldIn"))),{title:g("files","deleteTitle").replace("{filename}",e.filename),text:s.join(" "),accept:g("files","deleteAccept"),cancel:g("ui","cancel"),danger:!0}}(t,e))).then(s=>{s&&(C(e,g("ui","deleting")),b("deleteObject",{bucket:t.bucket,key:t.key}).then(t=>{M(t.message||g("files","deleteSuccess"),"success"),$(e.closest("tr")).then(()=>A(500))}).catch(t=>{M(t.message,"error"),L(e)}))})}function Q(e){const t=e.closest("tr"),s=t?.querySelector("[data-size-bytes]")||t?.querySelector("[data-key]");if(!s)return void M("Could not find file data","error");const o=s.dataset,a=t.querySelector("[data-bucket]")?.dataset.bucket||m().defaultBucket||"",n={filename:o.filename,key:o.key,sizeBytes:o.sizeBytes,sizeFormatted:o.sizeFormatted,modified:o.modified,modifiedFormatted:o.modifiedFormatted,etag:o.etag,md5:o.md5,isMultipart:"true"===o.isMultipart,storageClass:o.storageClass,mimeType:o.mimeType,category:o.category,partCount:o.partCount||null};j({id:"s3DetailsModal",title:g("fileDetails","title"),content:W(n),buttons:[{text:g("ui","cancel"),action:"close",callback:()=>P("s3DetailsModal")},{text:g("copyLink","copyLink"),action:"copy_link",classes:"button-primary",callback:()=>P("s3DetailsModal").then(()=>ee({filename:n.filename,bucket:a,key:n.key}))}]})}function ee(e){const t="s3CopyLinkModal";j({id:t,title:g("copyLink","copyLink"),content:_`
			<div class="s3-modal-field">
				<label for="s3ExpiresInput"
					>${g("copyLink","linkDuration")}</label
				>
				<input
					type="number"
					id="s3ExpiresInput"
					min="1"
					max="10080"
					value="60"
				/>
				<p class="description">
					${g("copyLink","linkDurationHelp")}
				</p>
			</div>
			<div class="s3-modal-field">
				<label for="s3GeneratedUrl"
					>${g("copyLink","generatedLink")}</label
				>
				<textarea
					id="s3GeneratedUrl"
					rows="4"
					readonly
					placeholder="${g("copyLink","generateLinkFirst")}"
				></textarea>
				<p class="description s3-generated-note"></p>
			</div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(t)},{text:g("copyLink","generateLink"),action:"generate",classes:"button-primary",callback:()=>{const s=document.getElementById("s3ExpiresInput"),o=parseInt(s.value,10)||60;o<1||o>10080?U(t,g("copyLink","invalidDuration")):(O(t,!0,g("copyLink","generatingLink")),b("downloadUrl",{bucket:e.bucket,key:e.key,expires_minutes:o}).then(e=>{const s=document.getElementById("s3GeneratedUrl"),o=new Date(1e3*e.expires_at),a=document.querySelector(`#${t} .s3-generated-note`);s.value=e.url,s.focus(),s.select(),V(e.url).then(e=>e?M(g("copyLink","linkCopied"),"success"):M(g("copyLink","copyFailed"),"info")),O(t,!1),a.replaceChildren(S(_`<span
							><strong
								>${g("copyLink","linkGenerated")||"Link generated successfully!"}</strong
							><br />${(g("copyLink","linkExpiresAt")||"Link expires at {time}").replace("{time}",o.toLocaleString())}</span
						>`))}).catch(e=>U(t,e.message)))}}]}),document.getElementById("s3ExpiresInput")?.select()}function te(e,t,s){const o=e=>({valid:!1,message:g("files",e)});return e.length?t.length>255?o("filenameTooLong"):/[<>:"|?*\/\\]/.test(e)||/^[.\-_]/.test(e)||e.includes("..")?o("filenameInvalid"):t===s?o("filenameSame"):{valid:!0,message:""}:o("filenameRequired")}function se(e,t){const s=e.querySelector(".s3-object-references");b("objectReferences",{bucket:t.bucket,key:t.key}).then(e=>{const t=e.references||[];if(!t.length||!s)return;const o=(1===t.length?g("files","referencedByOne"):g("files","referencedByMany")).replace("%d",String(t.length));s.replaceChildren(S(_`
					<div class="notice notice-warning inline">
						<p><strong>${o}</strong></p>
						<ul>
							${t.map(e=>e.edit_url?_`<li>
											<a
												href="${e.edit_url}"
												target="_blank"
												rel="noopener"
												>${e.label}</a
											>
										</li>`:_`<li>${e.label}</li>`)}
						</ul>
						<p>${g("files","referencesUpdated")}</p>
					</div>
				`)),s.hidden=!1}).catch(()=>{})}function oe(e){const t="s3RenameModal",s=Y(e),{stem:o,extension:a}=function(e){const t=e.lastIndexOf(".");return t>0?{stem:e.slice(0,t),extension:e.slice(t+1)}:{stem:e,extension:""}}(s.filename),n=e=>e+(a?`.${a}`:""),r=()=>{const e=document.getElementById("s3RenameInput").value.trim(),o=te(e,n(e),s.filename);o.valid?(O(t,!0,g("files","renamingFile")),b("renameObject",{bucket:s.bucket,current_key:s.key,new_filename:n(e)}).then(e=>{M(e.message||g("files","renameSuccess"),"success"),P(t),A()}).catch(e=>U(t,e.message))):U(t,o.message)},l=j({id:t,title:g("files","renameFile"),content:_`
			<div class="s3-modal-field">
				<label for="s3RenameInput"
					>${g("files","filenameLabel")}</label
				>
				<input type="text" id="s3RenameInput" maxlength="255" />
				<p class="description">${g("files","filenameHelp")}</p>
			</div>
			<div class="s3-object-references" hidden></div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(t)},{text:g("files","renameFile"),action:"submit",classes:"button-primary",callback:r}]}),c=l.querySelector("#s3RenameInput"),i=l.querySelector('button[data-action="submit"]'),d=l.querySelector(".s3-modal-error");c.value=o,c.select(),i.disabled=!0,c.addEventListener("input",()=>{const e=c.value.trim(),t=te(e,n(e),s.filename);d.hidden=t.valid||!e,d.textContent=t.valid?"":t.message,i.disabled=!t.valid}),c.addEventListener("keydown",e=>{"Enter"===e.key&&(e.preventDefault(),i.disabled||r())}),se(l,s)}function ae(e){const t="s3MoveModal",s=Y(e);let o=null;const a=j({id:t,title:g("files","moveFile"),content:_`
			<p class="description">${g("files","moveTo")}</p>
			<div class="s3-folder-tree-slot"></div>
			<div class="s3-object-references" hidden></div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(t)},{text:g("files","moveHere"),action:"submit",classes:"button-primary",callback:()=>{O(t,!0,g("files","movingFile")),b("moveObject",{bucket:s.bucket,key:s.key,target_prefix:o??""}).then(e=>{P(t),M(e.message||g("files","moveSuccess"),"success"),A()}).catch(e=>U(t,e.message))}}]}),n=a.querySelector('button[data-action="submit"]');n.disabled=!0,a.querySelector(".s3-folder-tree-slot").replaceWith(function({bucket:e,rootLabel:t,onSelect:s}){const o=S(_`
		<div class="s3-folder-tree" data-selected="">
			<ul role="tree" aria-label="${t}">
				${X("",t,!0)}
			</ul>
		</div>
	`),a=t=>{const s=t.querySelector(":scope > .s3-folder-children"),o=t.querySelector(":scope > .s3-folder-row");if("1"===t.dataset.loaded)return s.hidden=!s.hidden,t.classList.toggle("is-open",!s.hidden),void o.setAttribute("aria-expanded",String(!s.hidden));"loading"!==t.dataset.loaded&&(t.dataset.loaded="loading",t.classList.add("is-open"),o.setAttribute("aria-expanded","true"),s.hidden=!1,s.replaceChildren(S(_`<li class="s3-folder-loading" role="none">
					${g("files","loadingFolders")}
				</li>`)),b("listFolders",{bucket:e,prefix:t.dataset.prefix||""}).then(e=>{const o=e.folders||[];if(t.dataset.loaded="1",!o.length)return t.classList.add("is-leaf"),void s.replaceChildren(S(_`<li class="s3-folder-empty" role="none">
								${g("files","noSubfolders")}
							</li>`));s.replaceChildren(...o.map(e=>S(X(e.prefix,e.name))))}).catch(e=>{t.dataset.loaded="",s.replaceChildren(S(_`<li class="s3-folder-empty" role="none">
							${e.message}
						</li>`))}))},n=e=>{o.querySelectorAll(".s3-folder-node").forEach(e=>{e.classList.remove("is-selected"),e.querySelector(":scope > .s3-folder-row").setAttribute("aria-selected","false")}),e.classList.add("is-selected"),e.querySelector(":scope > .s3-folder-row").setAttribute("aria-selected","true"),o.dataset.selected=e.dataset.prefix||"",s(e.dataset.prefix||"")},r=e=>{o.querySelectorAll(".s3-folder-row").forEach(e=>{e.tabIndex=-1}),e.tabIndex=0,e.focus()};return o.addEventListener("click",e=>{const t=e.target.closest(".s3-folder-node");t&&(e.preventDefault(),e.target.closest(".s3-folder-toggle")?a(t):n(t))}),o.addEventListener("keydown",e=>{const t=e.target.closest(".s3-folder-row");if(!t)return;const s=t.closest(".s3-folder-node"),l=Array.from(o.querySelectorAll(".s3-folder-row")).filter(e=>!e.closest("[hidden]")),c=l.indexOf(t);switch(e.key){case"Enter":case" ":e.preventDefault(),n(s);break;case"ArrowRight":e.preventDefault(),"true"!==t.getAttribute("aria-expanded")&&a(s);break;case"ArrowLeft":if(e.preventDefault(),"true"===t.getAttribute("aria-expanded"))a(s);else{const e=s.parentElement.closest(".s3-folder-node");e&&r(e.querySelector(":scope > .s3-folder-row"))}break;case"ArrowDown":e.preventDefault(),l[c+1]&&r(l[c+1]);break;case"ArrowUp":e.preventDefault(),l[c-1]&&r(l[c-1])}}),a(o.querySelector(".s3-folder-node.is-root")),o}({bucket:s.bucket,rootLabel:g("files","moveRoot"),onSelect:e=>{var t,a;o=e,n.disabled=(t=e,a=s.prefix,String(t).replace(/^\/+|\/+$/g,"")===String(a).replace(/^\/+|\/+$/g,""))}})),se(a,s)}function ne(e){return function(e){const t=e.document||document,s="sugarcommerce-dialog-box-"+(o+1),r=a(t,"label",{class:"sugarcommerce-dialog__label",for:s},e.label||""),l=a(t,e.multiline?"textarea":"input",{class:"sugarcommerce-dialog__box",id:s});return e.multiline||(l.type=e.type||"text"),e.placeholder&&(l.placeholder=e.placeholder),l.required=Boolean(e.required),l.value=e.value||"",n(e,[r,l],()=>l.value,null,l)}({title:g("files","insertUnavailableTitle"),text:g("files","insertUnavailable"),label:g("files","insertPathLabel"),value:e,accept:g("files","copyPath"),cancel:g("ui","close")}).then(e=>null!==e&&V(e))}const re={rows:[],loaded:0,loading:!1,timer:null};function le(e){const t=new URLSearchParams({...e,chromeless:1,post_id:f().postId||0,tab:m().tabId});f().host&&t.set("s3_host","1"),window.location.href=`${window.location.href.split("?")[0]}?${t}`}function ce(){re.rows=k(".wp-list-table tbody tr:not(.s3-no-results):not(.no-items)")}function ie(e){const t=y(".wp-list-table tbody");if(!t)return;const s=y(".s3-search-stats"),o=y(".tablenav.bottom");if(t.querySelectorAll(".s3-no-results").forEach(e=>e.remove()),!e)return re.rows.forEach(e=>{e.hidden=!1}),s&&(s.textContent=""),void(o&&(o.hidden=!1));const a=e.toLowerCase();let n=0;if(re.rows.forEach(e=>{const t=(e.querySelector(".column-name")?.textContent||"").toLowerCase();e.hidden=!t.includes(a),n+=e.hidden?0:1}),o&&(o.hidden=!0),0===n){const s=document.createElement("td"),o=document.createElement("tr");s.colSpan=k(".wp-list-table thead th").length||1,s.textContent=g("search","noFilesFound").replace("{term}",e),o.className="s3-no-results",o.append(s),t.append(o)}s&&(s.textContent=0===n?g("search","noMatchesFound"):g("search","itemsMatch").replace("{visible}",String(n)).replace("{total}",String(re.rows.length)))}function de(e){const t=y("#s3-total-count");if(!t)return;const s=1===re.loaded?g("display","singleItem"):g("display","multipleItems");t.textContent=`${re.loaded} ${s}${e?g("display","moreAvailable"):""}`}function ue(e){const t=e.dataset.token;t&&!re.loading&&(re.loading=!0,C(e,g("loading","loadingText")),b("listObjects",{bucket:e.dataset.bucket,prefix:e.dataset.prefix||"",continuation_token:t}).then(t=>{const s=y(".wp-list-table tbody"),o=document.createElement("template");o.innerHTML=t.html||"",s.append(o.content),re.loaded+=t.count||0,ce(),L(e),t.has_more&&t.continuation_token?(e.dataset.token=t.continuation_token,de(!0)):($(e.closest(".pagination-links")||e),de(!1)),ie(y("#s3-js-search")?.value||"")}).catch(t=>{!function(e){let t=y(".s3-ajax-error");var s;t||(t=S(_`<div class="notice notice-error s3-ajax-error" role="alert">
				<p></p>
			</div>`),y(".s3-load-more-wrapper")?.before(t)),t.querySelector("p").textContent=e,(s=t)&&(s.hidden=!1,s.style.display=""),setTimeout(()=>$(t),5e3)}(t.message),L(e)}).finally(()=>{re.loading=!1}))}function pe(){const e=k(".s3-select-file:checked").length,t=y(".s3-selection-bar");document.body.classList.toggle("s3-has-selection",e>0),t&&(t.hidden=0===e,e&&(t.querySelector(".count").textContent=1===e?g("files","oneSelected"):g("files","manySelected").replace("%d",String(e))))}function me(){k(".s3-select-file, .wp-list-table .check-column input").forEach(e=>{e.checked=!1}),pe()}function fe(e){(function(e){if(!e.length)return!1;const t=function(e=window){const t=[];try{e.parent&&e.parent!==e&&t.push(e.parent)}catch{}try{e.top&&e.top!==e&&!t.includes(e.top)&&t.push(e.top)}catch{}for(const e of t)try{if(e.document&&e.document.body)return e}catch{}return null}(),s=function(e){if(!e)return"unknown";try{if(e.S3BrowserHost&&"function"==typeof e.S3BrowserHost.insert)return"host";if(e.edd_fileurl&&e.edd_filename)return"edd";if(e.wc_target_input&&"product_file"===e.wc_media_frame_context)return"woocommerce_file";if(e.wp&&e.wp.media&&e.wp.media.editor)return"wp_editor"}catch{}return"unknown"}(t);if("wp_editor"===s){const s=`${e[0].bucket}/${e[0].key}`;try{if(t.wp.media.editor.activeEditor)t.wp.media.editor.insert(s);else{if(!t.wpActiveEditor)throw new Error("No active editor found");t.wp.media.editor.insert(s,t.wpActiveEditor)}t.wp.media.frame?.close()}catch(e){window.console.error("Editor insertion error:",e),ne(s)}return!0}return!("unknown"===s&&t||!function(e,t=window){const s=m();if(!s.adminOrigin||!s.insertToken)return!1;try{t.parent.postMessage({type:"s3-browser:insert",token:s.insertToken,files:e},s.adminOrigin)}catch{return!1}return!0}(e))||(function(e,t){window.console.warn(`S3 Browser: no insert target. ${function(e){const t=[];if(!e)return"no readable ancestor window";["edd_fileurl","edd_filename","wc_target_input","wc_media_frame_context"].forEach(s=>{try{t.push(`${s}: ${void 0===e[s]?"unset":"set"}`)}catch{t.push(`${s}: unreadable`)}});try{t.push("wp.media: "+(e.wp&&e.wp.media?"present":"absent"))}catch{t.push("wp.media: unreadable")}return t.join(" | ")}(t)}`),ne(`${e.bucket}/${e.key}`)}(e[0],t),!1)})(e)&&me()}function ge(e){const t=e=>({valid:!1,message:g("folders",e)});return e.length?e.length>63?t("folderNameTooLong"):/^[a-zA-Z0-9 ._-]+$/.test(e)?[".","-"].includes(e[0])||[".","-"].includes(e[e.length-1])?t("folderNameStartEnd"):e.includes("..")?t("folderNameConsecutiveDots"):{valid:!0,message:""}:t("folderNameInvalidChars"):t("folderNameRequired")}function he(){v(document,"click",".s3-open-folder",(e,t)=>{e.preventDefault(),C(t,g("folders","opening")),le({bucket:t.dataset.bucket,prefix:t.dataset.prefix})}),v(document,"click",".wp-list-table .row-actions a.s3-delete-folder",(e,t)=>{e.preventDefault(),async function(e){const t=e.dataset.folderName||"";await r({title:g("folders","deleteFolderTitle").replace("{foldername}",t),text:g("folders","deleteFolderText"),accept:g("folders","deleteFolderAccept"),cancel:g("ui","cancel"),danger:!0})&&(B(g("folders","deletingFolderProgress").replace("{name}",t)),b("deleteFolder",{bucket:e.dataset.bucket,folder_path:e.dataset.prefix,recursive:!0}).then(e=>{!function(e){const t=document.querySelector(".s3-progress-overlay .s3-progress-message");t&&(t.textContent=e)}(g("folders","folderDeletedSuccess")),setTimeout(()=>{I(),M(e.message||g("folders","deleteFolderSuccess"),"success"),A()},500)}).catch(e=>{I(),M(e.message,"error")}))}(t)}),v(document,"click","#s3-create-folder",(e,t)=>{e.preventDefault(),function(e,t){const s="s3FolderModal",o=()=>{const o=document.getElementById("s3FolderNameInput").value.trim(),a=ge(o);a.valid?(O(s,!0,g("folders","creatingFolder")),b("createFolder",{bucket:e,prefix:t,folder_name:o}).then(e=>{M(e.message||g("folders","createFolderSuccess").replace("{name}",o),"success"),P(s),A()}).catch(e=>U(s,e.message))):U(s,a.message)},a=j({id:s,title:g("folders","newFolder"),content:_`
			<div class="s3-modal-field">
				<label for="s3FolderNameInput"
					>${g("folders","folderName")}</label
				>
				<input
					type="text"
					id="s3FolderNameInput"
					maxlength="63"
					placeholder="${g("folders","folderNamePlaceholder")}"
				/>
				<p class="description">${g("folders","folderNameHelp")}</p>
			</div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(s)},{text:g("folders","createFolder"),action:"submit",classes:"button-primary",callback:o}]}),n=a.querySelector("#s3FolderNameInput"),r=a.querySelector('button[data-action="submit"]'),l=a.querySelector(".s3-modal-error");r.disabled=!0,n.addEventListener("input",()=>{const e=n.value.trim(),t=ge(e);l.hidden=t.valid||!e.length,l.textContent=t.message,r.disabled=!t.valid}),n.addEventListener("keydown",e=>{"Enter"===e.key&&(e.preventDefault(),o())})}(t.dataset.bucket,t.dataset.prefix||"")})}const be=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],ye=new Int32Array(64);for(let e=0;e<64;e++)ye[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)));function ke(e,t,s){for(let o=0;o<16;o++){const a=t+4*o;s[o]=e[a]|e[a+1]<<8|e[a+2]<<16|e[a+3]<<24}}function ve(e,t){let[s,o,a,n]=e;for(let e=0;e<64;e++){let r,l;e<16?(r=o&a|~o&n,l=e):e<32?(r=n&o|~n&a,l=5*e+1&15):e<48?(r=o^a^n,l=3*e+5&15):(r=a^(o|~n),l=7*e&15);const c=n;n=a,a=o;const i=s+r+ye[e]+t[l]|0;o=o+(i<<be[e]|i>>>32-be[e])|0,s=c}e[0]=e[0]+s|0,e[1]=e[1]+o|0,e[2]=e[2]+a|0,e[3]=e[3]+n|0}function we(e){return btoa(String.fromCharCode(...function(e){const t=e instanceof Uint8Array?e:new Uint8Array(e),s=t.length,o=new Int32Array([1732584193,-271733879,-1732584194,271733878]),a=new Int32Array(16),n=s-s%64;for(let e=0;e<n;e+=64)ke(t,e,a),ve(o,a);const r=s-n,l=new Uint8Array(r<56?64:128),c=s%536870912*8,i=Math.floor(s/536870912),d=l.length-8;l.set(t.subarray(n)),l[r]=128;for(let e=0;e<4;e++)l[d+e]=c>>>8*e&255,l[d+4+e]=i>>>8*e&255;for(let e=0;e<l.length;e+=64)ke(l,e,a),ve(o,a);const u=new Uint8Array(16);for(let e=0;e<4;e++)u[4*e]=255&o[e],u[4*e+1]=o[e]>>>8&255,u[4*e+2]=o[e]>>>16&255,u[4*e+3]=o[e]>>>24&255;return u}(e)))}function xe(e={}){return{threshold:e.threshold||67108864,singlePutMax:e.singlePutMax||5368709120,maxSize:e.maxSize||5497558138880,concurrency:Math.max(1,e.concurrency||4),signBatch:Math.max(1,e.signBatch||20),retries:Math.max(1,e.retries||4)}}function _e(e,t,s){return Math.max(0,Math.min(t,e-(s-1)*t))}function Se(e,t){e.inFlight.delete(t),t<1||t>e.partCount||e.done.has(t)||(e.done.add(t),e.doneBytes+=_e(e.size,e.partSize,t))}function Ee(e){return[e.name,e.size,e.lastModified].join("|")}function $e(e,t){return e?(e.endsWith("/")?e:e+"/")+t:t}function Ce(e,t){e.classList.add(`s3-upload-${t}`),e.querySelector(".s3-upload-status").innerHTML=E({success:"done",error:"failed",cancelled:"cancel"}[t]).markup}function Le(e,t,{headers:s={},onProgress:o,strings:a={}}={}){const n=new window.XMLHttpRequest,r=(e,t)=>{const s=new Error(e);return s.status=t,s};return{promise:new Promise((l,c)=>{n.upload.addEventListener("progress",e=>{o&&o(e.loaded,e.lengthComputable?e.total:0)}),n.addEventListener("load",()=>{n.status>=200&&n.status<300?l():c(r(function(e){const t=/<Message>([^<]*)<\/Message>/.exec(e||"");return t?t[1]:""}(n.responseText)||`${a.uploadFailedStatus||"Upload failed with status"} ${n.status}`,n.status))}),n.addEventListener("error",()=>c(r(a.networkError||"Network error",0))),n.addEventListener("abort",()=>c(r(a.uploadCancelled||"Upload cancelled",-1))),n.open("PUT",e,!0),Object.keys(s).forEach(e=>n.setRequestHeader(e,s[e])),n.send(t)}),abort:()=>n.abort()}}const Te=new Map;function Ae(e){document.querySelectorAll(".s3-upload-notice").forEach(e=>e.remove());const t=S(_`<div class="s3-upload-notice" role="alert">${e}</div>`);y(".s3-upload-list")?.before(t),setTimeout(()=>$(t,500,!0),8e3)}function Me(e){const t=y("#s3-upload-container");t&&(t.hidden=!e,t.style.display=e?"":"none"),y("#s3-toggle-upload")?.classList.toggle("active",e),y("#s3-toggle-upload")?.setAttribute("aria-expanded",String(e))}s()(()=>{const e=p();var t;(function(e,t,s=document){return!(!e||e.started||!t)&&Array.from(s.querySelectorAll("[data-storage-browser]")).some(e=>e.dataset.storageBrowser===t)})(e,d)&&(e.started=!0,function(){const e=document;ce(),re.loaded=re.rows.length;const t=y("#s3-load-more");de(!!t&&!t.hidden),v(e,"click",".s3-insert-file",(e,t)=>{e.preventDefault(),fe([{fileName:t.dataset.filename,bucket:t.dataset.bucket,key:t.dataset.key}])}),v(e,"change",".s3-select-file, .wp-list-table thead .check-column input, .wp-list-table tfoot .check-column input",(e,t)=>{t.classList.contains("s3-select-file")||k(".s3-select-file").forEach(e=>{e.closest("tr")?.hidden||(e.checked=t.checked)}),pe()}),v(e,"click",".s3-clear-selection",e=>{e.preventDefault(),me()}),v(e,"click",".s3-insert-selected",e=>{e.preventDefault(),fe(k(".s3-select-file:checked").map(e=>({fileName:e.dataset.filename,bucket:e.dataset.bucket,key:e.dataset.key})))}),v(e,"click",".s3-browser-container a.bucket-name, .s3-browser-container a.browse-bucket-button, .s3-browser-container .browse-bucket-button",(e,t)=>{e.preventDefault(),e.stopPropagation(),t.dataset.bucket&&le({bucket:t.dataset.bucket,prefix:""})}),v(e,"click",".s3-browser-container a.s3-folder-link",(e,t)=>{e.preventDefault(),le({bucket:t.dataset.bucket||y("#s3-load-more")?.dataset.bucket||m().defaultBucket,prefix:t.dataset.prefix})});const s=y("#s3-js-search"),o=y("#s3-js-search-clear");s?.addEventListener("input",()=>{o&&(o.hidden=!s.value,o.style.display=s.value?"":"none"),clearTimeout(re.timer),re.timer=setTimeout(()=>ie(s.value),200)}),o?.addEventListener("click",()=>{s.value="",s.dispatchEvent(new Event("input")),s.focus()}),v(e,"click","#s3-load-more",(e,t)=>{e.preventDefault(),ue(t)}),v(e,"click",".s3-refresh-button",(e,t)=>{e.preventDefault(),function(e){C(e,g("ui","refreshing"))&&b("clearCache",{type:e.dataset.type,bucket:e.dataset.bucket||"",prefix:e.dataset.prefix||""}).then(e=>{M(e.message||g("cache","cacheRefreshed"),"success"),A()}).catch(t=>{M(t.message,"error"),L(e)})}(t)}),v(e,"mouseover",".s3-has-tooltip",(e,t)=>function(e){const t=e.getBoundingClientRect();e.removeAttribute("data-tooltip-position"),t.left+100>window.innerWidth-20?e.setAttribute("data-tooltip-position","right"):t.left-100<20&&e.setAttribute("data-tooltip-position","left")}(t)),f().autoLoad&&window.addEventListener("scroll",()=>{const e=y("#s3-load-more");!re.loading&&e&&null!==e.offsetParent&&e.getBoundingClientRect().top<window.innerHeight+200&&ue(e)},{passive:!0})}(),v(document,"click",".wp-list-table .row-actions a",(e,t)=>{const s={"s3-download-file":J,"s3-delete-file":Z,"s3-rename-file":oe,"s3-move-file":ae,"s3-copy-link":e=>ee(Y(e)),"s3-show-details":Q},o=Object.keys(s).find(e=>t.classList.contains(e));o&&(e.preventDefault(),s[o](t))}),he(),t=e=>le({bucket:e,prefix:""}),v(document,"click",".s3-bucket-details",(e,s)=>{e.preventDefault(),e.stopPropagation(),s.dataset.bucket&&K(s.dataset.bucket,s.dataset.provider,t)}),function(){const e=y(".s3-upload-zone");if(!e)return;const t=y(".s3-file-input"),s=function({request:e,put:t=Le,checksum:s,settings:o,strings:a={},wait:n=e=>new Promise(t=>setTimeout(t,e))}){const r=(e,t,s={})=>Object.keys(s).reduce((e,t)=>e.split(`{${t}}`).join(String(s[t])),a[e]||t),l=()=>{const e=new Error(r("uploadCancelled","Upload cancelled"));return e.cancelled=!0,e};return{upload:function(c,{bucket:i,key:d,onProgress:u=()=>{},onNote:p=()=>{}}){if(function(e,t){return e>=t.threshold||e>t.singlePutMax}(c.size,o))return function(c,i,d,u,p){const m={state:null,checksums:!0,cancelled:!1,halted:!1,puts:new Map,signing:null},f=()=>u(function(e){let t=0;e.inFlight.forEach(e=>{t+=e});const s=Math.min(e.size,e.doneBytes+t);return{loaded:s,total:e.size,percent:e.size?Math.floor(s/e.size*100):0}}(m.state)),g=()=>{m.puts.forEach(e=>e.abort()),m.puts.clear()},h=async(t,s)=>{const{state:a}=m;if(a.urls.has(t))return a.urls.get(t);if(m.signing)return await m.signing.catch(()=>{}),h(t,s);const n=function(e,t,s,o){return[e].concat(t.filter(t=>t!==e&&!s.has(t))).slice(0,o)}(t,s,a.urls,o.signBatch);m.signing=e("signParts",{bucket:i,id:a.id,parts:n}).then(e=>{Object.keys(e&&e.urls||{}).forEach(t=>a.urls.set(Number(t),e.urls[t]))});try{await m.signing}finally{m.signing=null}if(!a.urls.has(t))throw new Error(r("failedPresignedUrl","Could not get an upload URL."));return a.urls.get(t)},b=async(e,i,d)=>{const{state:u}=m;try{const o=await h(e,i),{start:n,end:r}=function(e,t,s){const o=(s-1)*t;return{start:o,end:o+_e(e,t,s)}}(u.size,u.partSize,e),d=await c.slice(n,r).arrayBuffer();if(m.cancelled||m.halted)throw l();const p=m.checksums?{"Content-MD5":s(d)}:{},g=t(o,d,{headers:p,strings:a,onProgress:t=>{u.inFlight.set(e,t),f()}});m.puts.set(e,g);try{await g.promise}finally{m.puts.delete(e)}Se(u,e),f()}catch(t){if(u.inFlight.delete(e),m.cancelled||m.halted||t.cancelled)throw l();if(403===t.status&&u.urls.delete(e),!(0===(g=t.status)||403===g||408===g||429===g||g>=500)||d>=o.retries)throw new Error(`${r("partFailed","Part {part} failed: {reason}",{part:e,reason:t.message})} ${r("resumeHint","")}`.trim());return p(r("retrying","Retrying part {part}…",{part:e})),await n(function(e){return 1e3*Math.pow(2,e-1)}(d)),b(e,i,d+1)}var g},y=async()=>{const e=function(e){const t=[];for(let s=1;s<=e.partCount;s++)e.done.has(s)||t.push(s);return t}(m.state);let t=0;m.halted=!1;const s=async()=>{for(;!m.halted&&t<e.length;){if(m.cancelled)throw l();const s=e[t++];await b(s,e.slice(t),1)}},a=[];for(let t=0;t<Math.min(o.concurrency,e.length);t++)a.push(s());try{await Promise.all(a)}catch(e){throw m.halted=!0,g(),e}},k=async t=>{p(r("assembling","Assembling…"));try{return await e("completeUpload",{bucket:i,id:m.state.id})}catch(e){const s=e.data&&e.data.missing;if(!t||"s3_upload_incomplete"!==e.code||!s)throw e;return function(e,t){t.forEach(t=>{e.done.delete(t)&&(e.doneBytes-=_e(e.size,e.partSize,t))})}(m.state,s),await y(),k(!1)}};return{promise:(async()=>{if(c.size>o.maxSize)throw new Error(r("tooLarge","{filename} is too large.",{filename:c.name}));const t=await e("startUpload",{bucket:i,key:d,size:c.size,mime_type:c.type||"application/octet-stream",fingerprint:Ee(c)});if(m.state=function(e,t){const s={id:e.id,size:t,partSize:e.part_size,partCount:e.part_count,done:new Set,doneBytes:0,inFlight:new Map,urls:new Map};return(e.done||[]).forEach(e=>Se(s,e)),s}(t,c.size),m.cancelled)throw e("abortUpload",{bucket:i,id:m.state.id}).catch(()=>{}),l();return!1===t.checksums&&(m.checksums=!1,p(r("noChecksums",""))),t.resumed&&m.state.done.size&&p(r("resuming","Resuming: {done} of {total} parts already sent.",{done:m.state.done.size,total:m.state.partCount})),f(),await y(),k(!0)})(),abort:()=>{m.cancelled=!0,g(),m.state&&e("abortUpload",{bucket:i,id:m.state.id}).catch(()=>{})}}}(c,i,d,u,p);let m=null,f=!1;return{promise:e("uploadUrl",{bucket:i,key:d}).then(e=>{if(f)throw l();if(!e||!e.url)throw new Error(e&&e.message||r("failedPresignedUrl","Could not get an upload URL."));return m=t(e.url,c,{headers:{"Content-Type":c.type||"application/octet-stream"},strings:a,onProgress:(e,t)=>{const s=t||c.size;u({loaded:e,total:s,percent:s?Math.round(e/s*100):0})}}),m.promise.then(()=>({key:d}),e=>{if(-1===e.status)throw l();if(0===e.status)throw new Error(r("corsError",e.message));throw e})}),abort:()=>{f=!0,m&&m.abort()}}}}}({request:b,checksum:we,settings:xe(m().multipart),strings:(f().i18n||{}).upload||{}}),o=t=>function(e,t,s,o){const a=m(),n=a.fileValidation||{allowedExtensions:a.allowedExtensions,allowedMimeTypes:a.allowedMimeTypes},r=[],l=[];if(Array.from(e).forEach(e=>{const t=function(e,t){const s=t.allowedExtensions||[],o=e.name.toLowerCase().split(".").pop();return s.length&&!s.includes(o)?{valid:!1,error:g("validation","invalidFileType").replace("{extension}",o)}:e.type&&t.allowedMimeTypes&&!Object.values(t.allowedMimeTypes).includes(e.type)?{valid:!1,error:g("validation","invalidMimeType").replace("{mimeType}",e.type)}:{valid:!0,error:""}}(e,n);t.valid?r.push(e):l.push({name:e.name,error:t.error})}),l.length&&Ae(_`
			<div class="s3-validation-errors">
				<h4>${g("validation","validationFailed")}</h4>
				<ul>
					${l.map(e=>_`<li><strong>${e.name}:</strong> ${e.error}</li>`)}
				</ul>
			</div>
		`),!r.length)return;l.length&&M(g("validation","someFilesRejected").replace("{accepted}",String(r.length)).replace("{rejected}",String(l.length)),"info");const c=y(".s3-upload-list");Me(!0);const i=r.map(e=>{const a=`upload_${Date.now()}_${Math.random().toString(36).slice(2,11)}`,n=function(e,t){const s=S(_`
		<div class="s3-upload-item" id="${t}">
			<div class="s3-upload-item-info">
				<span class="s3-filename">${e.name}</span>
				<span class="s3-filesize"
					>${T(e.size)}</span
				>
			</div>
			<div class="s3-progress-container">
				<div
					class="s3-progress-bar"
					role="progressbar"
					aria-valuemin="0"
					aria-valuemax="100"
					aria-valuenow="0"
					aria-label="${e.name}"
				>
					<div class="s3-progress" style="width: 0"></div>
				</div>
				<span class="s3-progress-text">0%</span>
				<span class="s3-transfer-data"></span>
			</div>
			<div class="s3-upload-status">
				<button
					type="button"
					class="s3-cancel-upload"
					data-upload-id="${t}"
					aria-label="${(0,D.__)("Cancel upload","sugarcommerce")}"
					title="${(0,D.__)("Cancel upload","sugarcommerce")}"
				>
					${E("cancel")}
				</button>
			</div>
		</div>
	`);return s.s3Speed={loaded:0,time:Date.now()},s}(e,a);c.append(n);const r=o.upload(e,{bucket:t,key:$e(s,e.name),onProgress:e=>function(e,{loaded:t,total:s,percent:o}){e.querySelector(".s3-progress").style.width=`${o}%`,e.querySelector(".s3-progress-bar").setAttribute("aria-valuenow",String(o)),e.querySelector(".s3-progress-text").textContent=`${o}%`;const a=Date.now(),n=(a-e.s3Speed.time)/1e3;if(n>.5){const o=Math.max(0,t-e.s3Speed.loaded)/n;e.querySelector(".s3-transfer-data").textContent=`${T(t)} / ${T(s)} • ${T(o)}/s`,e.s3Speed={loaded:t,time:a}}}(n,e),onNote:e=>function(e,t){let s=e.querySelector(".s3-upload-part-note");s||(s=document.createElement("div"),s.className="s3-upload-part-note",s.setAttribute("aria-live","polite"),e.querySelector(".s3-progress-container").after(s)),s.textContent=t}(n,e)});return Te.set(a,r),r.promise.then(()=>(Ce(n,"success"),!0)).catch(e=>{if(e.cancelled)return Ce(n,"cancelled"),setTimeout(()=>$(n,800,!0),3e3),!1;Ce(n,"error");const t=e.message||g("upload","uploadFailed");return/CORS|403|401/.test(t)?Ae(_`${g("upload","corsError")}`):Ae(_`${g("upload","uploadFailed")} ${t}`),!1}).finally(()=>Te.delete(a))});Promise.all(i).then(e=>{e.some(Boolean)&&setTimeout(()=>{M(g("upload","uploadComplete"),"success"),window.location.reload()},3e3)})}(t,e.dataset.bucket,e.dataset.prefix||"",s);["dragover","dragenter"].forEach(t=>e.addEventListener(t,t=>{t.preventDefault(),e.classList.add("s3-dragover")})),e.addEventListener("dragleave",t=>{t.preventDefault(),e.classList.remove("s3-dragover")}),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("s3-dragover"),t.dataTransfer?.files?.length&&o(t.dataTransfer.files)}),t?.addEventListener("change",()=>{t.files.length&&(o(t.files),t.value="")}),y(".s3-upload-list")?.addEventListener("click",async e=>{const t=e.target.closest(".s3-cancel-upload");if(!t)return;e.preventDefault();const s=t.dataset.uploadId,o=document.getElementById(s),a=o?.querySelector(".s3-filename")?.textContent||"";Te.has(s)&&await r({title:g("upload","cancelUploadTitle").replace("{filename}",a),accept:g("upload","cancelUploadAccept"),cancel:g("upload","keepUploading"),danger:!0})&&Te.has(s)&&Te.get(s).abort()}),y("#s3-toggle-upload")?.addEventListener("click",()=>{const e=y("#s3-upload-container"),t=e&&(e.hidden||"none"===e.style.display);Me(t),t||Te.size||y(".s3-upload-list")?.replaceChildren()}),y(".s3-close-upload")?.addEventListener("click",()=>{Te.size?M(g("ui","waitForUploads"),"info"):(Me(!1),y(".s3-upload-list")?.replaceChildren())}),window.addEventListener("beforeunload",e=>{Te.size&&e.preventDefault()})}(),function(e=M,t=window){t.addEventListener("message",s=>{const o=s.data,a=m().insertToken;o&&"s3-browser:notice"===o.type&&a&&o.token===a&&s.source===t.parent&&e(String(o.message||""),"error")})}())})})();