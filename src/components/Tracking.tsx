/*
 * Inline script (no hydration wait, every page is a full load):
 * 1. window.nyrTrack(name, params) forwards an event to whichever analytics is present
 *    (dataLayer / gtag, Plausible, Umami); a no-op when there is none.
 * 2. First-touch attribution for the session (UTM tags, external referrer, landing page) is
 *    kept in sessionStorage and sent with a request by the contact form. No personal data.
 * 3. Clicks on phone / Telegram links, the form coming into view and service page views.
 */
const script = (view: string) => `(function(){
function T(n,p){p=p||{};p.page=location.pathname;try{
if(window.dataLayer)window.dataLayer.push(Object.assign({event:n},p));
if(typeof window.gtag==='function')window.gtag('event',n,p);
if(typeof window.plausible==='function')window.plausible(n,{props:p});
if(window.umami&&typeof window.umami.track==='function')window.umami.track(n,p);
}catch(e){}}
window.nyrTrack=T;
try{var K='nyr-attr';if(!sessionStorage.getItem(K)){var u=new URL(location.href),utm={};
['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function(k){var v=u.searchParams.get(k);if(v)utm[k]=v.slice(0,100)});
var r=document.referrer;try{if(r&&new URL(r).host===location.host)r=''}catch(e){r=''}
sessionStorage.setItem(K,JSON.stringify({utm:utm,referrer:(r||'').slice(0,300),landing:location.pathname}))}}catch(e){}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';
if(h.indexOf('tel:')===0)T('phone_click');else if(h.indexOf('t.me/')>-1)T('telegram_click')},true);
var f=document.querySelector('#contact form');if(f&&'IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){T('form_open');o.disconnect()}},{threshold:0.3});o.observe(f)}
var v=${view};if(v)T('service_view',v);
})();`;

/** `view`: the service page being viewed, e.g. { category: "electronics", service: "soldering" }. */
export function Tracking({ view }: { view?: Record<string, string> }) {
  return <script dangerouslySetInnerHTML={{ __html: script(view ? JSON.stringify(view).replace(/</g, "\\u003c") : "null") }} />;
}
