'use strict';
// Reveal the real portrait only after successful load. A local monogram remains if offline.
for (const portrait of document.querySelectorAll('.portrait-image')) {
    const loaded = () => portrait.classList.add('loaded');
    const failed = () => portrait.remove();
    portrait.addEventListener('load', loaded, { once: true });
    portrait.addEventListener('error', failed, { once: true });
    if (portrait.complete) {
        if (portrait.naturalWidth > 0)
            loaded();
        else
            failed();
    }
}
