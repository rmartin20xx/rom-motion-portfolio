'use strict';
// Browser-native print dialog supports paper and Save as PDF without a backend.
document.querySelector('#print-resume').addEventListener('click', () => window.print());
