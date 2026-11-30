
let loadingPromise = null;

export function loadPageAgent() {
  if (window.PageAgent || window.pageAgent) {
    return Promise.resolve();
  }

  if (loadingPromise) {
    return loadingPromise;
  }

  loadingPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src =
      "https://cdn.jsdelivr.net/npm/page-agent@1.12.4/dist/iife/page-agent.demo.js?autoInit=false";

    script.async = true;
    script.crossOrigin = "anonymous";

    script.onload = () => resolve();
    script.onerror = () => {
      loadingPromise = null;
      reject(new Error("Page Agent loading failed"));
    };

    document.body.appendChild(script);
  });

  return loadingPromise;
}
