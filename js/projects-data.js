'use strict';
// Project catalogue and local demo host. Each row: title, category, art label, description, demo URL, image file, accent.
// Resolve bundled demos and image assets against this portfolio, not another website.
const base = new URL('./', document.baseURI).href;
const projects = [
    ['Clinic Care System', 'Systems', 'CLINIC / CARE', 'Clinic workflow demo with staff sign-in and fictional records.', 'https://rmartin20xx.github.io/clinic_care_system/', 'cliniccare.webp', '#196b7b'],
    ['Universal Corporate ERP — Project Akuma', 'Systems', 'AKUMA', 'V3.2 multi-company ERP prototype for HR, attendance, payroll, accounting and operations.', null, null, '#383ac0'],
    ['Farm2Home', 'Web', 'FARM TO HOME', 'Responsive farm-to-home storefront with a shared cart, demo checkout and customer feedback.', 'https://farm2homemp2.netlify.app/', 'farm2home.png', '#3d6838'],
    ['MERS WonderCare', 'Web', 'WONDER / CARE', 'Preschool website with admissions, galleries, news and childcare information.', 'https://enhanceminiprojectone.netlify.app/', 'mers.webp', '#88556f'],
    ['Tawi-Tawi Haven Hotel', 'Web', 'HAVEN / HOTEL', 'React hotel booking capstone with sample rooms, rates and simulated reservations.', 'apps/tawi-tawi-haven/', 'tawi-tawi-haven.webp', '#3e708a'],
    ['AI IT Support Ticket Assistant', 'Systems', 'IT / SUPPORT', 'Interactive help desk demo with rule-based ticket triage, assignment and resolution.', 'https://rovm-it-support.netlify.app/', null, '#3158b6'],
    ['Student Records', 'Systems', 'REGISTRAR', 'Searchable fictional student directory with browser-based record management.', 'apps/student-records/', 'registrar.webp', '#574ba0'],
    ['PSE Signal Lab', 'Systems', 'SIGNAL / LAB', 'Philippine stock research dashboard with forecasts, watchlists, backtesting and paper trading.', 'apps/pse-signal-lab/', null, '#31766d'],
    ['Cherry Club', 'Games', '7 • 7 • 7', 'Three-reel arcade-style machine with virtual credits, adjustable bets and sounds.', 'games/cherry-club/', null, '#8a3c36'],
    ['Tic Tac Toe', 'Games', 'X O X', 'Play against the computer or a friend and track wins and draws.', 'games/tic-tac-toe/', 'tictactoe.webp', '#384eaa'],
    ['Devengers Jakenpoi', 'Games', 'ROCK / PAPER', 'Filipino rock-paper-scissors game in a first-to-three match.', 'games/jakenpoi/', null, '#815828'],
    ['Snake Arcade', 'Games', 'SNAKE', 'Classic arcade game with swipes, arrows, touch controls and personal bests.', 'games/snake/', 'snake.webp', '#26634c'],
    ["ChronoGuard","Systems","CHRONOGUARD","React/Vite V0.8 workforce management demo covering attendance, employee records, shifts, approvals and audit workflows. Fictional data only; production authentication, database and optional AI integration are not connected.","https://rovm-chronoguard.netlify.app/","chronoguard.svg","#196b7b"],
    ["Biometric LAN Connector","Systems","BIOMETRIC / LAN","Independent Python attendance-only integration prototype with TCP/IP diagnostics, local ADMS receiver, simulator, duplicate detection and pilot preflight. Hardware compatibility is not yet verified.",null,null,"#315872"]
];
