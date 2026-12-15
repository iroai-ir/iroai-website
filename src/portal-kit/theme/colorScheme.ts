export const COLOR_SCHEME_STORAGE_KEY = 'portal-color-scheme'

/** Inline, render-blocking script that applies the stored color scheme before first paint. */
export const COLOR_SCHEME_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  COLOR_SCHEME_STORAGE_KEY,
)});if(s==='light'||s==='dark'){document.documentElement.setAttribute('data-theme',s)}}catch(e){}})();`
