// Pip-Boy 3003 - Item-Symbole & Phosphor-Vektor-Icons an einer Stelle
//
//   UI.itemSymbol(id, type, groesse)  -> HTML, Item-Bild oder Phosphor-SVG-Rueckfall
//   UI.itemReihe(item)                -> Innenleben der Shop- und Lagerzeilen
//   UI.pipIcon(type, cls)             -> Scharfes Vektor-SVG im Pip-Boy-Stil
window.UI = window.UI || {};

window.UI.itemTypEmoji = function(type) {
    switch(type) {
        case 'weapon': return '🔫'; case 'body': return '🛡️'; case 'head': return '🪖';
        case 'legs': return '👖'; case 'feet': return '🥾'; case 'arms': return '🦾';
        case 'back': return '🎒'; case 'consumable': return '💉'; case 'junk': return '⚙️';
        case 'component': return '🔩'; case 'ammo': return '🧨'; case 'blueprint': return '📜';
        case 'weapon_mod': return '🔧';
        case 'armor_mod': return '🛡️';
        case 'grenade': return '💣';
        case 'tool': return '⛺'; default: return '📦';
    }
};

const PIP_SVG_PATHS = {
    weapon: '<path d="M3 10h13l2-2h3v3h-3l-2 2H9l-1 5H5l1-5H3z"/><path d="M12 13v2"/>',
    body: '<path d="M6 4l4-1h4l4 1 2 4-3 2v10H7V10L4 8z"/><path d="M9 10h6"/>',
    head: '<path d="M5 14a7 7 0 0 1 14 0v2H5z"/><path d="M8 12h8"/><path d="M4 16h16"/>',
    legs: '<path d="M7 4h10l1 16h-4l-2-9-2 9H6z"/>',
    feet: '<path d="M6 5h5v9l6 2v4H6z"/>',
    arms: '<path d="M5 7l5-3 4 4-3 4 2 6H8l-2-6z"/><circle cx="15" cy="9" r="2"/>',
    back: '<rect x="6" y="6" width="12" height="14" rx="2"/><path d="M9 6V4h6v2"/><path d="M6 12h12"/>',
    consumable: '<path d="M6 18L18 6"/><path d="M15 3l6 6"/><path d="M11 7l6 6"/><path d="M4 20l3-3"/>',
    junk: '<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    component: '<path d="M7 6h10l3 6-3 6H7l-3-6z"/><circle cx="12" cy="12" r="2.5"/>',
    ammo: '<path d="M8 20V9l2-5 2 5v11z"/><path d="M14 20V11l2-4 2 4v9z"/><path d="M7 20h12"/>',
    blueprint: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M8 9h8M8 13h6M8 17h4"/>',
    weapon_mod: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2z"/>',
    armor_mod: '<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6z"/><path d="M9 12h6M12 9v6"/>',
    grenade: '<circle cx="12" cy="14" r="6"/><path d="M10 8V5h4v3"/><path d="M14 6l3-2"/>',
    tool: '<path d="M12 4L3 20h18z"/><path d="M12 12v8"/>',
    rad: '<circle cx="12" cy="12" r="2.2"/><path d="M12 4a8 8 0 0 1 6.9 4l-3.5 2a4 4 0 0 0-6.8 0L5.1 8A8 8 0 0 1 12 4z"/><path d="M12 20a8 8 0 0 1-6.9-4l3.5-2a4 4 0 0 0 3.4 2v4z"/>',
    skull: '<path d="M12 3a7 7 0 0 0-7 7c0 2.7 1.5 4.8 3 5.8V19h8v-3.2c1.5-1 3-3.1 3-5.8a7 7 0 0 0-7-7z"/><circle cx="9.5" cy="10.5" r="1.3"/><circle cx="14.5" cy="10.5" r="1.3"/><path d="M10 19v-2M14 19v-2"/>',
    crosshair: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
    quest: '<path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.9L12 16.4l-5.3 2.8 1-5.9-4.2-4.1 5.9-.9z"/>',
    crate: '<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M4 10h16M9 10v9M15 10v9"/>'
};

window.UI.pipIcon = function(type, cls) {
    const body = PIP_SVG_PATHS[type] || PIP_SVG_PATHS.crate;
    const extraCls = cls ? ` ${cls}` : 'w-5 h-5';
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${extraCls} inline-block align-middle shrink-0" aria-hidden="true">${body}</svg>`;
};

// Groessen, die im Spiel vorkommen. Bewusst wenige: das Symbol soll in jeder
// Liste gleich gross sein, sonst wirken die Zeilen unruhig.
const ITEM_SYMBOL_KLASSEN = {
    klein: 'w-6 h-6',      // 24 px - enge Listen (Lager, Wiki-Zeilen)
    mittel: 'w-8 h-8',     // 32 px - Shop, Crafting, Charakterseite
    gross: 'w-12 h-12',    // 48 px - Inventargitter
    gross2: 'w-14 h-14',   // 56 px - Detaildialog, wo das Bild die Hauptsache ist
    voll: 'w-32 h-32'      // 128 px - Detaildialog gross (Originalgroesse)
};

window.UI.itemSymbol = function(id, type, groesse) {
    const emoji = this.itemTypEmoji(type);
    const klasse = ITEM_SYMBOL_KLASSEN[groesse] || ITEM_SYMBOL_KLASSEN.mittel;
    const svgFallback = `<span class="${klasse} inline-flex items-center justify-center text-[#39ff14]">${this.pipIcon(type, 'w-full h-full')}</span>`;

    const pfad = (typeof Game !== 'undefined' && typeof Game.itemBildPfad === 'function')
        ? Game.itemBildPfad(id) : null;
    if(!pfad) return svgFallback;

    // onerror ersetzt kaputtes <img> sauber durch Phosphor-Vektor-SVG (oder Text-Emoji-Knoten falls SVG blockiert)
    return `<img src="${pfad}" alt="" class="${klasse} object-contain inline-block align-middle artwork-soft"
                 onerror="if(window.UI&&UI.pipIcon){const s=document.createElement('span');s.className='${klasse} inline-flex items-center justify-center text-[#39ff14]';s.innerHTML=UI.pipIcon(${JSON.stringify(type || '')},'w-full h-full');this.replaceWith(s);}else{this.replaceWith(document.createTextNode(${JSON.stringify(emoji)}));}">`;
};

// Innenleben einer Zeile in Shop, Verkauf und Lager: Symbol, Name, Anzahl.
window.UI.itemReihe = function(item, def, farbe, groesse) {
    const d = def || (Game.items && Game.items[item.id]) || {};
    const name = (item.props && item.props.name) ? item.props.name : (d.name || item.id);
    const typ = item.props && item.props.type ? item.props.type : d.type;
    const ton = farbe || 'text-green-300';
    const anzahl = item.count > 1 ? `<span class="text-xs opacity-60 font-normal ml-1">(${item.count}x)</span>` : '';
    return `
        <div class="flex items-center gap-2 overflow-hidden">
            ${this.itemSymbol(item.id, typ, groesse || 'mittel')}
            <span class="font-bold ${ton} truncate">${name}${anzahl}</span>
        </div>`;
};
