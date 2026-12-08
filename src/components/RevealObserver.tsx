/**
 * Scroll reveal:
 * - [data-reveal]         → the element gets .is-visible when it enters the viewport
 * - [data-reveal-stagger] → its children get .is-visible one after another
 *
 * Plain inline script at the end of the page, not a client component: it runs as soon
 * as the HTML is parsed instead of after React hydrates. Content in the first screen
 * (e.g. the resume preview on /cv, the LCP element) is hidden by the reveal styles until
 * this runs, so waiting for hydration used to push LCP back by 2+ seconds on phones.
 * Safe because the site has no client-side navigation: every page is a full load.
 */
const revealScript = `(function(){
var STEP=80,MAX=8,DUR=900;
function show(el,d){if(d)el.style.setProperty('--reveal-delay',d+'ms');el.classList.add('is-visible');if(d)setTimeout(function(){el.style.removeProperty('--reveal-delay')},d+DUR)}
var singles=[].slice.call(document.querySelectorAll('[data-reveal]'));
var groups=[].slice.call(document.querySelectorAll('[data-reveal-stagger]'));
function kids(g){return [].slice.call(g.children)}
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){
singles.forEach(function(el){show(el)});groups.forEach(function(g){kids(g).forEach(function(c){show(c)})});return}
var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);
if(el.hasAttribute('data-reveal-stagger'))kids(el).forEach(function(c,i){show(c,Math.min(i,MAX)*STEP)});else show(el)})},
{rootMargin:'0px 0px -10% 0px',threshold:0.05});
singles.forEach(function(el){io.observe(el)});groups.forEach(function(g){io.observe(g)});
})();`;

export function RevealObserver() {
  return <script dangerouslySetInnerHTML={{ __html: revealScript }} />;
}
