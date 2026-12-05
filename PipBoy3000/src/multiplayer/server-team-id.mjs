// Nur für einen späteren vertrauenswürdigen Node-Dienst, nicht im Browser.
// Die Autorität muss die ID atomar reservieren und Wiederverwendung ablehnen;
// Zufall allein ersetzt keine Transaktion oder Authentifizierung.
import {randomBytes} from 'node:crypto';

export function createServerTeamId() {
    return randomBytes(16).toString('hex');
}
