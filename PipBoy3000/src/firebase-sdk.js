// Modulares Firebase v10 SDK (gebündelt via esbuild; ersetzt die externen 8.10.1-CDN-Skripte).
import { initializeApp, getApps, getApp } from 'firebase/app';
import {
    getAuth,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    updateProfile
} from 'firebase/auth';
import {
    getDatabase,
    ref,
    get,
    set,
    update,
    remove,
    push,
    onValue,
    onDisconnect,
    runTransaction,
    query,
    orderByChild,
    limitToLast
} from 'firebase/database';

function wrapUser(user) {
    if (!user) return null;
    return {
        uid: user.uid,
        email: user.email || null,
        displayName: user.displayName || null,
        updateProfile(profile) {
            return updateProfile(user, profile);
        }
    };
}

function makeDbWrapper(modDb) {
    const activeListeners = new Map();
    const infoValues = new Map();

    for (const infoPath of ['.info/connected', '.info/serverTimeOffset']) {
        try {
            onValue(ref(modDb, infoPath), snap => {
                infoValues.set(infoPath, snap && typeof snap.val === 'function' ? snap.val() : null);
            });
        } catch (_) { /* ignore in mock/unsupported environments */ }
    }

    function readInfoOnce(baseRef, normPath) {
        if (normPath === '.info/connected' && infoValues.get(normPath) === true) {
            return Promise.resolve({ val: () => true, exists: () => true });
        }
        return new Promise((resolve, reject) => {
            let settled = false;
            let lastSnap = null;
            let unsub = null;
            let timer = null;
            const cleanupUnsub = () => {
                if (typeof unsub === 'function') {
                    const fn = unsub;
                    unsub = null;
                    try { fn(); } catch (_) {}
                }
            };
            const finish = snap => {
                if (settled) return;
                settled = true;
                if (timer) clearTimeout(timer);
                cleanupUnsub();
                resolve(snap);
            };
            timer = setTimeout(() => {
                if (lastSnap) return finish(lastSnap);
                const cached = infoValues.has(normPath) ? infoValues.get(normPath) : null;
                finish({ val: () => cached, exists: () => cached !== null && cached !== undefined });
            }, normPath === '.info/connected' ? 600 : 1200);
            try {
                const sub = onValue(baseRef, snap => {
                    lastSnap = snap;
                    const val = snap && typeof snap.val === 'function' ? snap.val() : null;
                    infoValues.set(normPath, val);
                    if (normPath !== '.info/connected' || val === true) {
                        finish(snap);
                    }
                }, err => {
                    if (settled) return;
                    settled = true;
                    if (timer) clearTimeout(timer);
                    cleanupUnsub();
                    reject(err);
                });
                if (settled) {
                    if (typeof sub === 'function') {
                        try { sub(); } catch (_) {}
                    }
                } else {
                    unsub = sub;
                }
            } catch (err) {
                if (timer) clearTimeout(timer);
                reject(err);
            }
        });
    }

    function trackListener(pathKey, cb, unsub) {
        let list = activeListeners.get(pathKey);
        if (!list) {
            list = [];
            activeListeners.set(pathKey, list);
        }
        list.push({ cb, unsub });
    }

    function clearListeners(pathKey, cb) {
        const list = activeListeners.get(pathKey);
        if (!list || !list.length) return;
        if (typeof cb === 'function') {
            const keep = [];
            for (const entry of list) {
                if (entry.cb === cb) {
                    try { entry.unsub(); } catch (_) {}
                } else {
                    keep.push(entry);
                }
            }
            if (keep.length) activeListeners.set(pathKey, keep);
            else activeListeners.delete(pathKey);
            return;
        }
        for (const entry of list) {
            try { entry.unsub(); } catch (_) {}
        }
        activeListeners.delete(pathKey);
    }

    function makeRef(baseRef, pathKey, constraints = []) {
        const target = () => (constraints.length ? query(baseRef, ...constraints) : baseRef);

        return {
            get key() {
                return baseRef.key;
            },
            once(eventType = 'value') {
                if (eventType !== 'value') {
                    return Promise.reject(new Error(`Unsupported event type: ${eventType}`));
                }
                const normPath = String(pathKey || '').replace(/^\/+/, '');
                if (normPath === '.info' || normPath.startsWith('.info/')) {
                    return readInfoOnce(baseRef, normPath);
                }
                return get(target());
            },
            set(value) {
                return set(baseRef, value === undefined ? null : value);
            },
            update(value) {
                return update(baseRef, value);
            },
            remove() {
                return remove(baseRef);
            },
            push(value) {
                if (value === undefined) {
                    const pushed = push(baseRef);
                    return makeRef(pushed, `${pathKey}/${pushed.key}`);
                }
                return push(baseRef, value);
            },
            on(eventType, callback, cancelCallback) {
                if (eventType !== 'value') return callback;
                const unsub = onValue(target(), callback, cancelCallback);
                trackListener(pathKey, callback, unsub);
                return callback;
            },
            off(_eventType, callback) {
                clearListeners(pathKey, callback);
            },
            transaction(updateFn, onComplete, applyLocally = true) {
                const p = runTransaction(baseRef, updateFn, { applyLocally: applyLocally !== false });
                if (typeof onComplete === 'function') {
                    p.then(
                        res => onComplete(null, res.committed, res.snapshot),
                        err => onComplete(err, false, null)
                    );
                }
                return p;
            },
            orderByChild(field) {
                return makeRef(baseRef, pathKey, [...constraints, orderByChild(field)]);
            },
            limitToLast(limit) {
                return makeRef(baseRef, pathKey, [...constraints, limitToLast(limit)]);
            },
            onDisconnect() {
                const od = onDisconnect(baseRef);
                return {
                    remove: () => od.remove(),
                    set: (v) => od.set(v === undefined ? null : v),
                    cancel: () => od.cancel()
                };
            }
        };
    }

    return {
        ref(path = '') {
            const norm = String(path || '').replace(/^\/+/, '');
            const dbRef = norm ? ref(modDb, norm) : ref(modDb);
            return makeRef(dbRef, norm);
        }
    };
}

function makeAuthWrapper(modAuth) {
    return {
        get currentUser() {
            return wrapUser(modAuth.currentUser);
        },
        onAuthStateChanged(nextOrObserver, errorCb) {
            return onAuthStateChanged(modAuth, user => nextOrObserver(wrapUser(user)), errorCb);
        },
        async signInWithEmailAndPassword(email, password) {
            const cred = await signInWithEmailAndPassword(modAuth, email, password);
            return { ...cred, user: wrapUser(cred.user) };
        },
        async createUserWithEmailAndPassword(email, password) {
            const cred = await createUserWithEmailAndPassword(modAuth, email, password);
            return { ...cred, user: wrapUser(cred.user) };
        },
        signOut() {
            return signOut(modAuth);
        }
    };
}

if (typeof window !== 'undefined') {
    window.FirebaseModular = {
        sdkVersion: '10.14.1',
        createClient(config) {
            const app = getApps().length ? getApp() : initializeApp(config);
            const modAuth = getAuth(app);
            const modDb = getDatabase(app);
            return {
                app,
                auth: makeAuthWrapper(modAuth),
                db: makeDbWrapper(modDb)
            };
        }
    };
}
