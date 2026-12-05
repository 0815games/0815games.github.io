// Experimentelle Aktionsbarriere für einen späteren eingeschränkten Trupplauf.
// Standardmäßig AUS und derzeit von keinem Spielfluss eingeschaltet. Sie
// schützt nur die explizit markierten Methoden, NICHT direkte state-Zugriffe,
// bereits laufende asynchrone Aktionen, andere Tabs oder manipulierte Clients.
// Sie ersetzt weder den Gast-Speicherschutz noch eine Serverautorisierung.
window.CoopWalkActionGuard = (() => {
    let token=null, canRelease=null, generation=0;
    return Object.freeze({
        isBlocked:()=>token!==null,
        generation:()=>generation,
        acquire:options=>{
            if (token) throw new Error('Trupp-Aktionssperre bereits aktiv.');
            const state=window.Game?.state;
            if (!options || typeof options.canRelease!=='function' || !state || state.view!=='map' ||
                !state.player || state.enemy || state.inDialog || state.dungeonLevel || state.isGameOver ||
                window.MiniGames?.active || window.MiniGames?.dice?.rolling || window.MiniGames?.defusal?.isRunning ||
                window.Tutorial?.offen || window.Tutorial?.aktionLaeuft)
                throw new Error('Trupp-Aktionssperre nicht bereit.');
            // Release-Bedingung muss eine unabhängige Rückkehr-/Sicherheits-
            // prüfung liefern. Ein Promise ist ausdrücklich keine Bestätigung.
            canRelease=options.canRelease;token=Object.freeze({});generation++;return token;
        },
        release:proof=>{
            if (!token || token!==proof) throw new Error('Ungültige Trupp-Aktionsfreigabe.');
            const permitted=canRelease();
            if (permitted && typeof permitted.then==='function') Promise.resolve(permitted).catch(()=>{});
            if (permitted!==true) throw new Error('Trupp-Aktionsfreigabe nicht bestätigt.');
            token=null;canRelease=null;generation++;
        }
    });
})();
