import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {initializeAuth,browserSessionPersistence,onAuthStateChanged,signInWithEmailAndPassword,signOut} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {getDatabase,ref,get,onValue,runTransaction,update,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
import {createAdminPanel} from './admin-panel.mjs?v=20261031-update3';
import {createAdminPlayers} from './admin-players.mjs?v=20261128-admfull1';
import {createAdminRoster} from './admin-roster.mjs?v=20261128-admfull1';

// The HTML contains only public Firebase web configuration, not an admin key.
// A distinct named app plus session-only Auth avoids replacing or signing out
// the game's default, locally persisted Firebase account in another tab.
const meta=name=>document.querySelector(`meta[name="ironpath-admin-${name}"]`)?.content;
const config={apiKey:meta('api-key'),authDomain:meta('auth-domain'),databaseURL:meta('database-url'),projectId:meta('project-id'),appId:meta('app-id')};
if(!Object.values(config).every(value=>typeof value==='string'&&value.length>0)||config.authDomain!==`${config.projectId}.firebaseapp.com`)throw Error('Invalid admin Firebase configuration');
const app=initializeApp(config,'ironpath-maintenance-admin');
const auth=initializeAuth(app,{persistence:browserSessionPersistence});
const db=getDatabase(app);
createAdminPanel({document,window,auth,db,databaseUrl:config.databaseURL,
 sdk:{onAuthStateChanged,signInWithEmailAndPassword,signOut,ref,get,onValue,runTransaction,serverTimestamp}});
// Konto & Charakter plus the full roster share this auth session; every write
// is re-authorized by the published account Rules. The roster highlights the
// row the editor loaded, and refreshes after each successful operator write.
const players=createAdminPlayers({document,window,auth,db,
 sdk:{onAuthStateChanged,ref,get,update,runTransaction},
 onSelected:uid=>roster?.highlight?.(uid),
 onSaved:()=>roster?.refreshIfLoaded?.()});
const roster=createAdminRoster({document,window,auth,db,
 sdk:{onAuthStateChanged,ref,get},
 selectPlayer:uid=>players.loadByUid(uid)});
