// Suggests the Spanish version to visitors from Spanish-speaking countries (or with Spanish as their first browser
// language). Suggest only, never redirect: Google must still see both versions (CLAUDE.md URL rules).
// Runs only on /guides/* (wrangler.jsonc run_worker_first); every other request is served straight from dist/.
const ES_COUNTRIES = new Set('ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ'.split(' '));

export const wantsSpanish = (country, acceptLanguage = '') =>
  ES_COUNTRIES.has(country) || /^es\b/i.test(acceptLanguage.trim());

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    if (!wantsSpanish(request.cf?.country, request.headers.get('accept-language') ?? '')) return res;
    if (!(res.headers.get('content-type') ?? '').includes('text/html')) return res;
    let href;
    return new HTMLRewriter()
      .on('link[rel="alternate"][hreflang="es"]', { element: (el) => { href = el.getAttribute('href'); } })
      .on('body', {
        element: (el) => {
          if (!href) return;
          el.prepend(
            `<p class="lang-suggest" lang="es" style="margin:0;padding:.6rem 1rem;text-align:center;background:#fff4d6;border-bottom:1px solid #e8d9a8;font:1rem/1.4 system-ui,sans-serif"><a href="${href}" hreflang="es" style="color:#1a1a1a;font-weight:600">Esta página está en español →</a></p>`,
            { html: true },
          );
        },
      })
      .transform(res);
  },
};
