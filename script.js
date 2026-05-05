// ==================== CONFIGURATION FIREBASE ====================
const firebaseConfig = {
    apiKey: "AIzaSyDS1tSmzepLUvXf-35Wu0XIrAyFwUim2ac",
    authDomain: "my-idea-9968a.firebaseapp.com",
    databaseURL: "https://my-idea-9968a-default-rtdb.firebaseio.com",
    projectId: "my-idea-9968a",
    storageBucket: "my-idea-9968a.firebasestorage.app",
    messagingSenderId: "49662380623",
    appId: "1:49662380623:web:c77c91d36b8b9db8ef383a"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

// ==================== SERVICE ACCOUNT (notifications push) ====================
const serviceAccount = {
    "type": "service_account",
    "project_id": "my-idea-9968a",
    "private_key_id": "fd4d5a9eed70066a04659baaa3c71c6ad2b6bbe6",
    "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDIStiDxvA9I5WK\nNvGoTMSv8Ed4Zn53DFgN8zEVmOyrnCFcAJmUJISlXBsCF//bUZAZgynvRyVaiFSt\nJF7fS3EY1yb7/QeHP3Qz6dZ2l/EItjLurdesPZqhCuNeSmSDIgjVYuo+qhg6+RH8\n+GHcF8M7AYyP934L/BQUy4f7rzHcM1H0EdiOnRsPKYKBiZidxMAZEmLANDKM6e2W\n0acOh3hPqMH9RQqXWeiSDqVTGwo6dwxtH4KZpUg21uLFIf6VVkL9zcvOrKDvyaV/\nm3t7hkfPYf+rU2iKCym4lcxOfMuXC4Hzs+F8uGUyzulOCVVIonpCA0DsCNJjhA3V\nC/1IsqfNAgMBAAECggEAJ3NajyYllp1GLJmi4qfwS8kzgpsJiNBVHbZLcjoTT7/q\ncDEsDtpciCeKqFBq1FuN2wCTR26HhHv61bmmuCunZKGoK5UMoQ6WCE2kMOq/jpw4\njvuN0f62UMcQvrc/cfbHr6QSiHI/YIpDiUSxHcVObnZhJdA1Mw4dNHVcXO4Gj5zw\nmSBvls4B6zFbs5DIgsOFFG4car6XhUFugHV9rOeTa9BA5Vm/TC36TAyL+dQTbpd0\nBtcPeBCiDtm6KIT659EAPXLMxXGtLL5EvuuJdCRHt5zDdSThkktxGKfcjP1TMdlu\nW2HLUAQxKvua3lzQ1kJzsnD22nl7Hug6adVovV/GXwKBgQD3NCTIcohGANT2+iN/\nhFGhIi+G3155qzgk/V3meOhoIugpuJ33sK+KestKyVb/Gr4R1xbtJlaRTG3PXR69\nWaZC4SiIItcKqmS8VF957NLtrw1kdGg+JSXGLW0g0lI1fCrieNKlDJHxKKsJ2Ydr\nvWCOdIZMgPdeZFbMXDGgKlZMHwKBgQDPa19ALWwlzCzsSkwMHlZv7dlVLEj9ZNf+\nmpUtIGFPZCOruKBv53aWQRd3FrCxOP2dXEV7PXY8rp8eFz6c+DikHNzohN2d1qn3\nN05xPLiH7iBeIlYYS0XiEbMDV+BfKszJd8NinkTpUmwGNQ/ED2lZB2nzMJtm4VUw\n2gruO5zOkwKBgQDGtCRI9z8wveRxbdlw26Rd2EPJruya8hUcLoj3BAMUCdMCDkLz\n4RMJRfD4+WQzhIR5hKIKGAIHox61Sw21eEVbhu70lsSx7wswEsX4FHPr2AT01Vkh\ncuytIsCQXF72XQt/pUz0nGkHJwBs12yyHrRpbaKyBgxQ1GistgKx0rYxUwKBgQCJ\nJUCsyZvZfiAx+IpB9QlIJudt5sM4MKaUpRd/6AoPmXHwiDok49HIVa+zQWCBPeKL\nWshiTWhRhVCWb94pogKpmKAEal2ykI5/dKU8QF7vGedy9pcgpxzE9tj7m+4yXrVb\nfQHGwklkUOg2Tn1nMJ2CjWFjuD74joNqsrFJhkcPWwKBgHSF9uJflJOqER7GKts3\n9KZf17l1Q96+tBQ4yXeudlb9LA8SjF6DpXJklxHDbrDz/HfbhWT1njv+9NB0zF3G\nzYqskWDLQxDixZTGJG+9Q/Ymq9ms5yfFn1HLwSs+XYXV+Y8AuM75B6nuYhQLQk30\nqMB6CAhrqv2dP0X1n2pwWCDq\n-----END PRIVATE KEY-----\n",
    "client_email": "firebase-adminsdk-fbsvc@my-idea-9968a.iam.gserviceaccount.com",
    "client_id": "115965207501056303262",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40my-idea-9968a.iam.gserviceaccount.com",
    "universe_domain": "googleapis.com"
};

// ==================== ÉTAT GLOBAL ====================
let allProjects = [];
let currentView = 'projects';
let selectedProjectId = null;
let currentFilterUser = null, currentFilterStatus = null;

// Messages unifiés (admin)
let adminMessages = [];
let lastMessagesVisit = Date.now();
let filterDateStart = null, filterDateEnd = null, filterType = null;

// Assistance
let usersList = [];
let currentChatUser = null;
let chatMessages = [];
let assistanceListener = null;

// Demandes de retrait
let withdrawalRequests = [];
let payoutFilterStatus = 'all'; // all, pending, paid, rejected

// Éléments DOM
const mainContainer = document.getElementById('mainContent');
const viewContainer = document.getElementById('viewContainer');
const toggleBtn = document.getElementById('toggleSidebar');
const sidebar = document.getElementById('sidebar');
const globalSearch = document.getElementById('globalSearch');

// ==================== AUTH ====================
auth.onAuthStateChanged(async (user) => {
    if (!user || user.email !== 'ipoteivan23@gmail.com') {
        window.location.href = 'admin-login.html';
    } else {
        if (window.receiveFCMToken) window.receiveFCMToken();
        initFirebaseListeners();
        loadProjectsOnce();
        loadAdminMessages();
        loadWithdrawalRequests();
        listenToUserActions();
    }
});

// ==================== NOTIFICATIONS PUSH ====================
async function getAccessToken() {
    if (!window.KJUR) throw new Error("KJUR not loaded");
    const jwtHeader = { alg: "RS256", typ: "JWT" };
    const now = Math.floor(Date.now() / 1000);
    const jwtPayload = {
        iss: serviceAccount.client_email,
        scope: "https://www.googleapis.com/auth/firebase.messaging",
        aud: serviceAccount.token_uri,
        iat: now,
        exp: now + 3600
    };
    const sJWT = KJUR.jws.JWS.sign("RS256", JSON.stringify(jwtHeader), JSON.stringify(jwtPayload), serviceAccount.private_key);
    const resp = await fetch(serviceAccount.token_uri, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${sJWT}`
    });
    const data = await resp.json();
    return data.access_token;
}

async function sendPushNotification(userId, title, body) {
    if (!userId) return;
    try {
        const tokenSnap = await db.ref(`fcmTokens/${userId}`).once('value');
        const tokens = tokenSnap.val();
        if (!tokens) return;
        const userToken = Object.keys(tokens)[0];
        const accessToken = await getAccessToken();
        await fetch(`https://fcm.googleapis.com/v1/projects/${serviceAccount.project_id}/messages:send`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
            body: JSON.stringify({ message: { token: userToken, notification: { title, body } } })
        });
    } catch(e) { console.error("Push error", e); }
}

// ==================== NOTIFICATION UNIFIÉE (admin → user + trace admin) ====================
async function sendUserNotification(userId, title, body, userEmail = null, projectTitle = null, amount = null, type = 'project') {
    if (!userId) return;
    // Message pour l'utilisateur
    await db.ref(`users/${userId}/messages`).push({ title, body, date: Date.now(), read: false, from: 'admin' });
    // Push
    await sendPushNotification(userId, title, body);
    // Ajouter un message dans l'administration (unifié)
    await addAdminMessage({
        type: type, // 'project', 'payout', 'global', 'message'
        action: title,
        details: body,
        userEmail: userEmail || `user_${userId.slice(0,6)}`,
        projectTitle: projectTitle,
        amount: amount,
        projectId: null,
        payoutId: null,
        date: Date.now(),
        read: false
    });
}

// Ajouter un message admin (unifié)
async function addAdminMessage(msg) {
    const ref = db.ref('admin_messages').push();
    const fullMsg = { ...msg, id: ref.key };
    await ref.set(fullMsg);
    adminMessages.unshift(fullMsg);
    if (currentView === 'messages') renderMessagesView();
}

// ==================== OVERLAYS ====================
function overlayMessage(title, message, type = "info") {
    const modal = document.getElementById('genericModal');
    document.getElementById('modalTitle').innerHTML = `<i class="fas fa-${type==='success'?'check-circle':type==='error'?'exclamation-triangle':'info-circle'}"></i> ${title}`;
    const input = document.getElementById('modalInput');
    input.style.display = 'none';
    const oldMsg = document.querySelector('#genericModal .modal-msg');
    if (oldMsg) oldMsg.remove();
    const msgDiv = document.createElement('div');
    msgDiv.className = 'modal-msg';
    msgDiv.innerHTML = `<p>${message}</p>`;
    document.querySelector('#genericModal .modal-content').appendChild(msgDiv);
    modal.style.display = 'flex';
    const close = () => {
        modal.style.display = 'none';
        input.style.display = 'block';
        msgDiv.remove();
        cleanup();
    };
    const cleanup = () => {
        document.getElementById('modalConfirm').removeEventListener('click', close);
        document.getElementById('modalCancel').removeEventListener('click', close);
    };
    document.getElementById('modalConfirm').onclick = close;
    document.getElementById('modalCancel').onclick = close;
}

function overlayPrompt(title, info, placeholder, callback) {
    const modal = document.getElementById('genericModal');
    document.getElementById('modalTitle').innerHTML = `<i class="fas fa-question-circle"></i> ${title}`;
    const input = document.getElementById('modalInput');
    input.style.display = 'block';
    input.placeholder = placeholder;
    input.value = '';
    const infoDiv = document.getElementById('modalInfo');
    infoDiv.innerHTML = `<p><i class="fas fa-info-circle"></i> ${info}</p>`;
    modal.style.display = 'flex';
    const confirm = () => {
        const val = input.value.trim();
        modal.style.display = 'none';
        callback(val);
        cleanup();
    };
    const cancel = () => {
        modal.style.display = 'none';
        cleanup();
    };
    const cleanup = () => {
        document.getElementById('modalConfirm').removeEventListener('click', confirm);
        document.getElementById('modalCancel').removeEventListener('click', cancel);
    };
    document.getElementById('modalConfirm').onclick = confirm;
    document.getElementById('modalCancel').onclick = cancel;
}

function overlayConfirm(title, message, onConfirm) {
    const modal = document.getElementById('genericModal');
    document.getElementById('modalTitle').innerHTML = `<i class="fas fa-question-circle"></i> ${title}`;
    const input = document.getElementById('modalInput');
    input.style.display = 'none';
    const infoDiv = document.getElementById('modalInfo');
    infoDiv.innerHTML = `<p>${message}</p>`;
    modal.style.display = 'flex';
    const confirm = () => {
        modal.style.display = 'none';
        onConfirm();
        cleanup();
    };
    const cancel = () => {
        modal.style.display = 'none';
        cleanup();
    };
    const cleanup = () => {
        document.getElementById('modalConfirm').removeEventListener('click', confirm);
        document.getElementById('modalCancel').removeEventListener('click', cancel);
    };
    document.getElementById('modalConfirm').onclick = confirm;
    document.getElementById('modalCancel').onclick = cancel;
}

// ==================== GESTION DES PROJETS ====================
let projectsListenerInitialized = false;
function initFirebaseListeners() {
    if (projectsListenerInitialized) return;
    projectsListenerInitialized = true;
    db.ref('ideas').on('child_added', (snap) => {
        const p = { id: snap.key, ...snap.val() };
        allProjects.push(p);
        if (currentView === 'projects' && !selectedProjectId) renderProjectsGrid();
    });
    db.ref('ideas').on('child_changed', (snap) => {
        const newP = { id: snap.key, ...snap.val() };
        const idx = allProjects.findIndex(p => p.id === newP.id);
        if (idx !== -1) allProjects[idx] = newP;
        else allProjects.push(newP);
        if (currentView === 'projects') {
            if (selectedProjectId === newP.id) renderProjectDetail();
            else renderProjectsGrid();
        }
    });
    db.ref('ideas').on('child_removed', (snap) => {
        allProjects = allProjects.filter(p => p.id !== snap.key);
        if (currentView === 'projects') {
            if (selectedProjectId === snap.key) { selectedProjectId = null; renderProjectsGrid(); }
            else renderProjectsGrid();
        }
    });
}

async function loadProjectsOnce() {
    const snap = await db.ref('ideas').once('value');
    const data = snap.val();
    allProjects = [];
    if (data) for (let id in data) allProjects.push({ id, ...data[id] });
    allProjects.sort((a,b) => (b.updatedAt||0) - (a.updatedAt||0));
    if (currentView === 'projects') renderProjectsGrid();
}

function renderProjectsGrid() {
    if (selectedProjectId) { renderProjectDetail(); return; }
    let filtered = [...allProjects];
    const search = globalSearch.value.toLowerCase();
    if (search) filtered = filtered.filter(p => (p.userEmail || '').toLowerCase().includes(search) || (p.title || '').toLowerCase().includes(search));
    if (currentFilterUser) filtered = filtered.filter(p => p.userEmail === currentFilterUser);
    if (currentFilterStatus) filtered = filtered.filter(p => p.status === currentFilterStatus);
    const uniqueEmails = [...new Set(allProjects.map(p => p.userEmail).filter(Boolean))];
    const filtersHtml = `
        <div class="filter-bar">
            <select id="userFilterSelect"><option value="">Tous utilisateurs</option>${uniqueEmails.map(e => `<option value="${e}" ${currentFilterUser===e?'selected':''}>${e}</option>`).join('')}</select>
            <select id="statusFilterSelect"><option value="">Tous statuts</option>
            <option value="submitted" ${currentFilterStatus==='submitted'?'selected':''}>Soumis</option><option value="accepted">Accepté</option><option value="in_progress">En cours</option>
            <option value="completed">Terminé</option><option value="ready_for_test">Prêt test</option><option value="test_done">Testé</option><option value="feedback_given">Avis donné</option>
            <option value="payment_pending">Paiement en attente</option><option value="validated">Validé</option><option value="refused">Refusé</option></select>
        </div>
    `;
    let gridHtml = `<div class="projects-grid">`;
    if (filtered.length === 0) gridHtml += `<div class="empty-message">Aucun projet</div>`;
    else {
        filtered.forEach(p => {
            gridHtml += `
                <div class="project-card" data-id="${p.id}">
                    <div class="card-title"><i class="fas fa-project-diagram"></i> ${escapeHtml(p.title)}</div>
                    <div class="card-email"><i class="fas fa-envelope"></i> ${escapeHtml(p.userEmail)}</div>
                    <div class="card-date"><i class="fas fa-calendar"></i> ${new Date(p.createdAt).toLocaleDateString()}</div>
                    <div class="card-status"><span class="status-badge status-${p.status}">${getStatusLabel(p.status)}</span></div>
                </div>
            `;
        });
    }
    gridHtml += `</div>`;
    setViewContent(`<div class="page-header"><h2><i class="fas fa-folder-open"></i> Tous les projets</h2></div>${filtersHtml}${gridHtml}`, () => {
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => { selectedProjectId = card.dataset.id; renderProjectsGrid(); });
        });
        const uf = document.getElementById('userFilterSelect');
        if (uf) uf.onchange = e => { currentFilterUser = e.target.value || null; renderProjectsGrid(); };
        const sf = document.getElementById('statusFilterSelect');
        if (sf) sf.onchange = e => { currentFilterStatus = e.target.value || null; renderProjectsGrid(); };
    });
}

function renderProjectDetail() {
    const p = allProjects.find(p => p.id === selectedProjectId);
    if (!p) { selectedProjectId = null; renderProjectsGrid(); return; }
    const steps = ['submitted','accepted','in_progress','completed','ready_for_test','test_done','feedback_given','payment_pending','validated'];
    let timelineHtml = `<div class="timeline">` + steps.map(s => `<div class="timeline-step ${p.status===s?'active':''}">${getStatusLabel(s)}</div>`).join('') + `</div>`;
    let actionBtns = `
        <button class="btn-action" data-action="setPrice"><i class="fas fa-tag"></i> Prix</button>
        <button class="btn-action" data-action="setPassword"><i class="fas fa-key"></i> Mot de passe</button>
        <button class="btn-action" data-action="setLink"><i class="fas fa-link"></i> Lien test</button>
    `;
    if (p.status === 'submitted') actionBtns += `<button class="btn-action" data-action="accept"><i class="fas fa-check-circle"></i> Accepter</button><button class="btn-action" data-action="refuse"><i class="fas fa-times-circle"></i> Refuser</button>`;
    else if (p.status === 'accepted') actionBtns += `<button class="btn-action" data-action="start"><i class="fas fa-play"></i> Démarrer</button>`;
    else if (p.status === 'in_progress') actionBtns += `<button class="btn-action" data-action="complete"><i class="fas fa-check-double"></i> Terminer</button>`;
    else if (p.status === 'completed') actionBtns += p.deliveryLink ? `<button class="btn-action" data-action="makeReady"><i class="fas fa-rocket"></i> Mise à disposition</button>` : `<button class="btn-action" disabled>🔒 Lien requis</button>`;
    if (p.feedback && p.feedbackStatus === 'pending') actionBtns += `<button class="btn-action" data-action="approveFeedback"><i class="fas fa-thumbs-up"></i> Approuver avis</button><button class="btn-action" data-action="rejectFeedback"><i class="fas fa-thumbs-down"></i> Refuser avis</button>`;
    if (p.feedbackStatus === 'approved' && p.status === 'payment_pending') actionBtns += `<button class="btn-action" data-action="pay"><i class="fas fa-money-bill-wave"></i> Payer</button>`;
    const infoFields = [
        { label: "Titre", value: p.title }, { label: "Description", value: p.description }, { label: "Email", value: p.userEmail },
        { label: "Téléphone", value: p.phone || '-' }, { label: "Wave", value: p.waveNumber || '-' },
        { label: "Récompense", value: `${p.rewardAmount || 0} CFA` },
        { label: "Lien test", value: p.deliveryLink ? `<a href="${p.deliveryLink}" target="_blank">${p.deliveryLink}</a>` : 'Non défini' },
        { label: "Mot de passe test", value: p.testPassword || 'Non défini' },
        { label: "Créé le", value: new Date(p.createdAt).toLocaleString() }, { label: "Mis à jour", value: new Date(p.updatedAt).toLocaleString() },
        { label: "Statut actuel", value: `<span class="status-badge status-${p.status}">${getStatusLabel(p.status)}</span>` }
    ];
    if (p.feedback) infoFields.push({ label: "Avis utilisateur", value: `Note: ${p.feedback.rating}/5 - ${escapeHtml(p.feedback.title)}<br>${escapeHtml(p.feedback.comment)}` });
    let infoCardsHtml = infoFields.map(f => `<div class="info-card"><div class="info-card-title">${f.label}</div><div class="info-card-value">${f.value}</div></div>`).join('');
    const html = `
        <div class="page-header">
            <button class="back-btn" id="backToProjects"><i class="fas fa-arrow-left"></i> Retour</button>
            <button class="chat-btn" id="openChatFromProject"><i class="fas fa-comment-dots"></i> Chat</button>
            <h2>${escapeHtml(p.title)}</h2>
        </div>
        <div class="project-detail-view">
            <div class="detail-col">${infoCardsHtml}</div>
            <div class="detail-col">
                <h3>Avancement</h3>${timelineHtml}<div class="action-buttons" id="actionButtons">${actionBtns}</div>
                <div class="info-line"><i class="fas fa-paper-plane"></i> Message personnel
                <textarea id="adminMessage" rows="2" style="width:100%; border-radius:20px; padding:8px; background:#334155; border:1px solid #475569; color:white;"></textarea>
                <button class="btn-action" id="sendPersonalMsg"><i class="fas fa-envelope"></i> Envoyer</button></div>
            </div>
        </div>
    `;
    setViewContent(html, () => {
        document.getElementById('backToProjects').onclick = () => { selectedProjectId = null; renderProjectsGrid(); };
        document.getElementById('openChatFromProject').onclick = () => openAssistanceWithUser(p.userId, p.userEmail);
        attachDetailActions(p);
    });
}

async function attachDetailActions(p) {
    document.querySelectorAll('[data-action]').forEach(btn => btn.addEventListener('click', async (e) => {
        const action = e.target.dataset.action;
        if (action === 'setPrice') {
            overlayPrompt("💰 Définir la récompense", `Montant pour "${p.title}"`, "Montant en CFA", async (val) => {
                if (val && !isNaN(val)) {
                    await db.ref(`ideas/${p.id}`).update({ rewardAmount: parseInt(val), updatedAt: Date.now() });
                    overlayMessage("Succès", `Récompense définie à ${parseInt(val)} CFA`, "success");
                    // Message admin
                    await addAdminMessage({ type: 'project', action: 'Prix défini', details: `${val} CFA pour "${p.title}"`, userEmail: p.userEmail, projectTitle: p.title, projectId: p.id, date: Date.now(), read: false });
                    renderProjectDetail();
                }
            });
        } else if (action === 'setPassword') {
            overlayPrompt("🔑 Mot de passe test", `Mot de passe pour "${p.title}"`, "Code", async (val) => {
                if (val) {
                    await db.ref(`ideas/${p.id}`).update({ testPassword: val, updatedAt: Date.now() });
                    overlayMessage("Succès", "Mot de passe enregistré", "success");
                    await addAdminMessage({ type: 'project', action: 'Mot de passe défini', details: `Mot de passe pour "${p.title}"`, userEmail: p.userEmail, projectTitle: p.title, projectId: p.id, date: Date.now(), read: false });
                    renderProjectDetail();
                }
            });
        } else if (action === 'setLink') {
            overlayPrompt("🔗 Lien de test", `URL du projet "${p.title}"`, "https://...", async (val) => {
                if (val) {
                    await db.ref(`ideas/${p.id}`).update({ deliveryLink: val, updatedAt: Date.now() });
                    overlayMessage("Succès", "Lien enregistré", "success");
                    await addAdminMessage({ type: 'project', action: 'Lien de test défini', details: `Lien pour "${p.title}"`, userEmail: p.userEmail, projectTitle: p.title, projectId: p.id, date: Date.now(), read: false });
                    renderProjectDetail();
                }
            });
        } else if (action === 'accept') await changeStatus(p, 'accepted');
        else if (action === 'refuse') await changeStatus(p, 'refused');
        else if (action === 'start') await changeStatus(p, 'in_progress');
        else if (action === 'complete') await changeStatus(p, 'completed');
        else if (action === 'makeReady') {
            if (!p.deliveryLink) { overlayMessage("Erreur", "Définissez d'abord un lien de test", "error"); return; }
            await changeStatus(p, 'ready_for_test');
        } else if (action === 'approveFeedback') await approveFeedback(p);
        else if (action === 'rejectFeedback') await rejectFeedback(p);
        else if (action === 'pay') await payProject(p);
    }));
    document.getElementById('sendPersonalMsg')?.addEventListener('click', async () => {
        const msg = document.getElementById('adminMessage').value.trim();
        if (!msg) { overlayMessage("Message vide", "Veuillez écrire un message", "error"); return; }
        await sendUserNotification(p.userId, "Message de l'administrateur", msg, p.userEmail, p.title, null, 'message');
        await db.ref(`assistance_messages/${p.userId}`).push({ text: msg, sender: 'admin', timestamp: Date.now() });
        document.getElementById('adminMessage').value = '';
        overlayMessage("Envoyé", "Message envoyé à l'utilisateur", "success");
    });
}

async function changeStatus(p, newStatus) {
    const label = getStatusLabel(newStatus);
    await db.ref(`ideas/${p.id}`).update({ status: newStatus, updatedAt: Date.now() });
    await sendUserNotification(p.userId, `Statut mis à jour`, `Votre projet "${p.title}" est maintenant ${label}.`, p.userEmail, p.title, null, 'project');
    await addAdminMessage({ type: 'project', action: `Statut changé en ${label}`, details: `Projet "${p.title}"`, userEmail: p.userEmail, projectTitle: p.title, projectId: p.id, date: Date.now(), read: false });
    renderProjectDetail();
    if (currentView === 'projects') renderProjectsGrid();
}

async function approveFeedback(p) {
    await db.ref(`ideas/${p.id}`).update({ feedbackStatus: 'approved', status: 'payment_pending', updatedAt: Date.now() });
    await sendUserNotification(p.userId, "Avis approuvé", `Votre avis pour "${p.title}" a été approuvé. Paiement en attente.`, p.userEmail, p.title, null, 'project');
    await addAdminMessage({ type: 'project', action: 'Avis approuvé', details: `Avis pour "${p.title}" approuvé`, userEmail: p.userEmail, projectTitle: p.title, projectId: p.id, date: Date.now(), read: false });
    renderProjectDetail();
}

async function rejectFeedback(p) {
    overlayPrompt("Raison du refus", `Refus de l'avis pour "${p.title}"`, "Motif", async (reason) => {
        if (!reason) return;
        await db.ref(`ideas/${p.id}`).update({ feedbackStatus: 'rejected', rejectionReason: reason, updatedAt: Date.now() });
        await sendUserNotification(p.userId, "Avis refusé", `Votre avis pour "${p.title}" a été refusé. Raison: ${reason}`, p.userEmail, p.title, null, 'project');
        await addAdminMessage({ type: 'project', action: 'Avis refusé', details: `Raison: ${reason}`, userEmail: p.userEmail, projectTitle: p.title, projectId: p.id, date: Date.now(), read: false });
        renderProjectDetail();
    });
}

async function payProject(p) {
    if (!p.rewardAmount || p.rewardAmount <= 0) {
        overlayMessage("Impossible", "Définissez d'abord un montant (bouton Prix)", "error");
        return;
    }
    // Créditer le wallet
    const walletRef = db.ref(`wallets/${p.userId}/solde`);
    const snap = await walletRef.once('value');
    const current = snap.val() || 0;
    const newSolde = current + p.rewardAmount;
    await walletRef.set(newSolde);
    await db.ref(`transactions/${p.userId}`).push({
        type: 'credit', montant: p.rewardAmount, description: `Paiement du projet "${p.title}"`, projetId: p.id, date: Date.now(), statut: 'completed'
    });
    await db.ref(`ideas/${p.id}`).update({ status: 'validated', updatedAt: Date.now() });
    await sendUserNotification(p.userId, "Projet payé", `Félicitations ! ${p.rewardAmount} FCFA ajoutés à votre portefeuille.`, p.userEmail, p.title, p.rewardAmount, 'project');
    await addAdminMessage({ type: 'project', action: 'Paiement effectué', details: `${p.rewardAmount} FCFA pour "${p.title}"`, userEmail: p.userEmail, projectTitle: p.title, projectId: p.id, amount: p.rewardAmount, date: Date.now(), read: false });
    renderProjectDetail();
    if (currentView === 'projects') renderProjectsGrid();
}

// ==================== MESSAGES UNIFIÉS ====================
async function loadAdminMessages() {
    db.ref('admin_messages').on('value', (snap) => {
        const data = snap.val();
        adminMessages = [];
        if (data) {
            for (let id in data) adminMessages.push({ ...data[id], id });
        }
        adminMessages.sort((a,b) => b.date - a.date);
        if (currentView === 'messages') renderMessagesView();
    });
}

function loadMessagesView() {
    currentView = 'messages';
    renderMessagesView();
}

function renderMessagesView() {
    let filtered = [...adminMessages];
    if (filterDateStart) {
        const start = new Date(filterDateStart).setHours(0,0,0,0);
        filtered = filtered.filter(m => m.date >= start);
    }
    if (filterDateEnd) {
        const end = new Date(filterDateEnd).setHours(23,59,59,999);
        filtered = filtered.filter(m => m.date <= end);
    }
    if (filterType && filterType !== 'all') {
        filtered = filtered.filter(m => m.type === filterType);
    }
    const unreadCount = filtered.filter(m => !m.read).length;
    const filtersHtml = `
        <div class="message-filters">
            <input type="date" id="filterDateStart" placeholder="Début" value="${filterDateStart || ''}">
            <input type="date" id="filterDateEnd" placeholder="Fin" value="${filterDateEnd || ''}">
            <select id="filterTypeSelect">
                <option value="all">Tous types</option>
                <option value="project" ${filterType==='project'?'selected':''}>Projets</option>
                <option value="payout" ${filterType==='payout'?'selected':''}>Paiements</option>
                <option value="message" ${filterType==='message'?'selected':''}>Messages</option>
                <option value="global" ${filterType==='global'?'selected':''}>Global</option>
            </select>
        </div>
    `;
    let listHtml = `<div class="message-list">`;
    if (filtered.length === 0) listHtml += `<div class="empty-message">Aucun message</div>`;
    else {
        filtered.forEach(msg => {
            const readClass = msg.read ? 'read' : 'unread';
            let icon = '';
            if (msg.type === 'project') icon = '<i class="fas fa-project-diagram"></i>';
            else if (msg.type === 'payout') icon = '<i class="fas fa-money-bill-wave"></i>';
            else if (msg.type === 'message') icon = '<i class="fas fa-envelope"></i>';
            else icon = '<i class="fas fa-bullhorn"></i>';
            listHtml += `
                <div class="message-item ${readClass}" data-msg-id="${msg.id}" data-type="${msg.type}" data-project-id="${msg.projectId || ''}" data-payout-id="${msg.payoutId || ''}">
                    <div class="message-header">
                        <div class="message-title">${icon} ${escapeHtml(msg.action)}</div>
                        <div class="message-date">${new Date(msg.date).toLocaleString()}</div>
                    </div>
                    <div class="message-preview">${escapeHtml(msg.details)}</div>
                    <div class="message-footer">
                        <span>${escapeHtml(msg.userEmail)}</span>
                        ${!msg.read ? `<button class="mark-read-btn" data-id="${msg.id}"><i class="fas fa-eye"></i> Vu</button>` : ''}
                    </div>
                </div>
            `;
        });
    }
    listHtml += `</div>`;
    const html = `<div class="page-header"><h2><i class="fas fa-envelope"></i> Messages</h2></div>${filtersHtml}<div class="messages-wrapper"><div class="messages-container">${listHtml}</div></div>`;
    setViewContent(html, () => {
        document.querySelectorAll('.mark-read-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const msgId = btn.dataset.id;
                const msg = adminMessages.find(m => m.id === msgId);
                if (msg && !msg.read) {
                    msg.read = true;
                    await db.ref(`admin_messages/${msgId}/read`).set(true);
                    renderMessagesView();
                }
            });
        });
        document.querySelectorAll('.message-item').forEach(el => {
            el.addEventListener('click', (e) => {
                if (e.target.closest('.mark-read-btn')) return;
                const type = el.dataset.type;
                const projectId = el.dataset.projectId;
                const payoutId = el.dataset.payoutId;
                if (type === 'project' && projectId) {
                    selectedProjectId = projectId;
                    currentView = 'projects';
                    document.querySelector('.nav-btn[data-view="projects"]').click();
                } else if (type === 'payout' && payoutId) {
                    const req = withdrawalRequests.find(r => r.id === payoutId);
                    if (req) showPayoutDetail(req);
                    else {
                        // Rediriger vers l'onglet paiements et ouvrir le détail
                        currentView = 'payouts';
                        document.querySelector('.nav-btn[data-view="payouts"]').click();
                        setTimeout(() => {
                            const card = document.querySelector(`.payout-card[data-id="${payoutId}"]`);
                            if (card) card.click();
                        }, 300);
                    }
                }
            });
        });
        document.getElementById('filterDateStart')?.addEventListener('change', e => { filterDateStart = e.target.value || null; renderMessagesView(); });
        document.getElementById('filterDateEnd')?.addEventListener('change', e => { filterDateEnd = e.target.value || null; renderMessagesView(); });
        document.getElementById('filterTypeSelect')?.addEventListener('change', e => { filterType = e.target.value; renderMessagesView(); });
    });
}

// ==================== ASSISTANCE CHAT ====================
async function loadAssistanceView() {
    currentView = 'assistance';
    if (assistanceListener) { db.ref('assistance_messages').off('value', assistanceListener); assistanceListener = null; }
    const projSnap = await db.ref('ideas').once('value');
    const usersMap = new Map();
    if (projSnap.val()) {
        for (let p of Object.values(projSnap.val())) {
            if (p.userId && p.userEmail && !usersMap.has(p.userId)) {
                usersMap.set(p.userId, { userId: p.userId, email: p.userEmail, lastMessage: '' });
            }
        }
    }
    const msgSnap = await db.ref('assistance_messages').once('value');
    if (msgSnap.val()) {
        for (let [uid, msgs] of Object.entries(msgSnap.val())) {
            const arr = Object.values(msgs);
            if (arr.length) {
                const last = arr.sort((a,b)=>b.timestamp - a.timestamp)[0];
                if (usersMap.has(uid)) usersMap.get(uid).lastMessage = last.text;
            }
        }
    }
    usersList = Array.from(usersMap.values());
    renderAssistanceView();
    assistanceListener = db.ref('assistance_messages').on('value', async () => {
        if (currentView !== 'assistance') return;
        const newMsgs = await db.ref('assistance_messages').once('value');
        if (newMsgs.val()) {
            for (let [uid, msgs] of Object.entries(newMsgs.val())) {
                const arr = Object.values(msgs);
                if (arr.length) {
                    const last = arr.sort((a,b)=>b.timestamp - a.timestamp)[0];
                    const user = usersList.find(u => u.userId === uid);
                    if (user) user.lastMessage = last.text;
                }
            }
        }
        const userItems = document.querySelectorAll('.user-item');
        userItems.forEach(el => {
            const email = el.dataset.email;
            const user = usersList.find(u => u.email === email);
            if (user?.lastMessage) el.querySelector('.last-msg').textContent = user.lastMessage.substring(0,50);
        });
        if (currentChatUser) {
            await loadChatMessages(currentChatUser.userId);
            const chatDiv = document.getElementById('chatMessagesList');
            if (chatDiv) {
                chatDiv.innerHTML = chatMessages.map(m => `<div class="message-bubble ${m.sender === 'admin' ? 'message-admin' : 'message-user'}">${escapeHtml(m.text)}<div>${new Date(m.timestamp).toLocaleTimeString()}</div></div>`).join('');
                chatDiv.scrollTop = chatDiv.scrollHeight;
            }
        }
    });
}

function renderAssistanceView() {
    let userHtml = `<div class="list-header"><i class="fas fa-users"></i> Utilisateurs</div><div class="user-list">`;
    if (usersList.length === 0) userHtml += `<div class="empty-message">Aucun utilisateur</div>`;
    else {
        usersList.forEach(u => {
            userHtml += `<div class="user-item" data-userid="${u.userId}" data-email="${u.email}">
                <div class="user-email"><i class="fas fa-user-circle"></i> ${escapeHtml(u.email)}</div>
                <div class="last-msg">${escapeHtml(u.lastMessage || 'Aucun message')}</div>
            </div>`;
        });
    }
    userHtml += `</div>`;
    let chatHtml = `<div class="chat-header"><span class="chat-user-email">${currentChatUser ? `<i class="fas fa-comment"></i> ${escapeHtml(currentChatUser.email)}` : '<i class="fas fa-comment"></i> Aucune discussion'}</span>
        <button class="chat-projets-btn" id="showUserProjectsBtn" ${!currentChatUser ? 'disabled' : ''}><i class="fas fa-list"></i> Projets</button></div>
        <div class="chat-messages" id="chatMessagesList">`;
    if (!currentChatUser) chatHtml += `<div class="empty-message">Sélectionnez un utilisateur</div>`;
    else if (chatMessages.length === 0) chatHtml += `<div class="empty-message">Aucun message. Écrivez ci-dessous.</div>`;
    else chatHtml += chatMessages.map(m => `<div class="message-bubble ${m.sender === 'admin' ? 'message-admin' : 'message-user'}">${escapeHtml(m.text)}<div>${new Date(m.timestamp).toLocaleTimeString()}</div></div>`).join('');
    chatHtml += `</div><div class="chat-footer"><input type="text" id="chatInput" placeholder="Écrire un message..." ${!currentChatUser ? 'disabled' : ''}><button id="sendChatBtn" ${!currentChatUser ? 'disabled' : ''}><i class="fas fa-paper-plane"></i> Envoyer</button></div>`;
    const globalHtml = `<div class="global-message-cadre"><h4><i class="fas fa-bullhorn"></i> Message global</h4><textarea id="globalMessageTitle" placeholder="Titre" rows="2"></textarea><textarea id="globalMessageBody" placeholder="Contenu" rows="4"></textarea><button id="sendGlobalMsgBtn"><i class="fas fa-share-alt"></i> Envoyer à tous</button></div>`;
    const html = `<div class="page-header"><h2><i class="fas fa-headset"></i> Assistance client</h2></div><div class="assistance-pane"><div class="user-list-cadre">${userHtml}</div><div class="chat-cadre">${chatHtml}</div>${globalHtml}</div>`;
    setViewContent(html, () => {
        document.querySelectorAll('.user-item').forEach(el => {
            el.addEventListener('click', async () => {
                currentChatUser = { userId: el.dataset.userid, email: el.dataset.email };
                await loadChatMessages(currentChatUser.userId);
                renderAssistanceView();
            });
        });
        if (currentChatUser) {
            document.getElementById('sendChatBtn').onclick = () => sendChatMessage();
            document.getElementById('chatInput').addEventListener('keypress', e => { if(e.key === 'Enter') sendChatMessage(); });
            document.getElementById('showUserProjectsBtn').onclick = () => showUserProjectsModal(currentChatUser.userId);
        }
        document.getElementById('sendGlobalMsgBtn').onclick = () => sendGlobalMessage();
    });
}

async function loadChatMessages(userId) {
    const snap = await db.ref(`assistance_messages/${userId}`).once('value');
    chatMessages = snap.val() ? Object.values(snap.val()).sort((a,b)=>a.timestamp - b.timestamp) : [];
}
async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text || !currentChatUser) return;
    await db.ref(`assistance_messages/${currentChatUser.userId}`).push({ text, sender: 'admin', timestamp: Date.now() });
    await sendUserNotification(currentChatUser.userId, "Nouveau message de l'assistance", text, currentChatUser.email, "Chat", null, 'message');
    input.value = '';
    await loadChatMessages(currentChatUser.userId);
    renderAssistanceView();
}
async function sendGlobalMessage() {
    const title = document.getElementById('globalMessageTitle').value.trim();
    const body = document.getElementById('globalMessageBody').value.trim();
    if (!title || !body) { overlayMessage("Champs requis", "Titre et contenu obligatoires", "error"); return; }
    const usersSnap = await db.ref('users').once('value');
    const users = usersSnap.val();
    if (!users) return;
    let count = 0;
    for (let uid in users) {
        await sendUserNotification(uid, `📢 ${title}`, body, users[uid].email, "Message global", null, 'global');
        count++;
    }
    overlayMessage("Envoyé", `Message global envoyé à ${count} utilisateurs`, "success");
    document.getElementById('globalMessageTitle').value = '';
    document.getElementById('globalMessageBody').value = '';
}
function showUserProjectsModal(userId) {
    const projects = allProjects.filter(p => p.userId === userId);
    const modal = document.getElementById('projectListModal');
    const content = document.getElementById('projectListModalContent');
    if (!projects.length) content.innerHTML = '<p>Aucun projet</p>';
    else {
        content.innerHTML = projects.map(p => `<div class="project-item" data-id="${p.id}" style="padding:8px; border-bottom:1px solid #475569; cursor:pointer;"><i class="fas fa-project-diagram"></i> ${escapeHtml(p.title)}</div>`).join('');
        document.querySelectorAll('.project-item').forEach(el => {
            el.addEventListener('click', () => {
                modal.style.display = 'none';
                selectedProjectId = el.dataset.id;
                currentView = 'projects';
                document.querySelector('.nav-btn[data-view="projects"]').click();
            });
        });
    }
    modal.style.display = 'flex';
    document.getElementById('closeProjectModal').onclick = () => modal.style.display = 'none';
}
function openAssistanceWithUser(userId, email) {
    currentChatUser = { userId, email };
    currentView = 'assistance';
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.nav-btn[data-view="assistance"]').classList.add('active');
    loadAssistanceView().then(() => loadChatMessages(userId).then(() => renderAssistanceView()));
}

// ==================== PAIEMENTS (RETRAITS) ====================
async function loadWithdrawalRequests() {
    db.ref('retraits').on('value', (snap) => {
        const data = snap.val();
        withdrawalRequests = [];
        if (data) for (let id in data) withdrawalRequests.push({ id, ...data[id] });
        withdrawalRequests.sort((a,b) => b.createdAt - a.createdAt);
        if (currentView === 'payouts') renderPayoutsView();
    });
}

function renderPayoutsView() {
    let filtered = [...withdrawalRequests];
    if (payoutFilterStatus !== 'all') {
        filtered = filtered.filter(req => req.statut === payoutFilterStatus);
    }
    const filtersHtml = `
        <div class="payouts-filter-bar">
            <select id="payoutStatusFilter">
                <option value="all" ${payoutFilterStatus==='all'?'selected':''}>Tous</option>
                <option value="pending" ${payoutFilterStatus==='pending'?'selected':''}>En attente</option>
                <option value="paid" ${payoutFilterStatus==='paid'?'selected':''}>Payés</option>
                <option value="rejected" ${payoutFilterStatus==='rejected'?'selected':''}>Refusés</option>
            </select>
        </div>
    `;
    let gridHtml = `<div class="projects-grid" style="grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));">`;
    if (filtered.length === 0) gridHtml += `<div class="empty-message">Aucune demande</div>`;
    else {
        filtered.forEach(req => {
            let cardClass = 'payout-card';
            if (req.statut === 'paid') cardClass += ' validated';
            if (req.statut === 'rejected') cardClass += ' rejected';
            const disabled = req.statut !== 'pending';
            const btnClass = disabled ? 'btn-disabled' : '';
            gridHtml += `
                <div class="${cardClass}" data-id="${req.id}" data-statut="${req.statut}">
                    <div class="card-title"><i class="fas fa-user"></i> ${escapeHtml(req.userEmail || req.userId)}</div>
                    <div class="card-email"><i class="fas fa-phone-alt"></i> Wave: ${escapeHtml(req.numeroWave)}</div>
                    <div class="card-title"><i class="fas fa-project-diagram"></i> Projet: ${escapeHtml(req.projectTitle || 'Non spécifié')}</div>
                    <div class="card-date"><i class="fas fa-money-bill-wave"></i> ${req.montant.toLocaleString()} FCFA</div>
                    <div class="card-date"><i class="fas fa-calendar-alt"></i> ${new Date(req.createdAt).toLocaleString()}</div>
                    <div class="payout-actions">
                        <button class="btn-action btn-validate ${btnClass}" data-id="${req.id}" data-user="${req.userId}" data-montant="${req.montant}" ${disabled ? 'disabled' : ''}><i class="fas fa-check-circle"></i> Valider</button>
                        <button class="btn-action btn-reject ${btnClass}" data-id="${req.id}" data-user="${req.userId}" ${disabled ? 'disabled' : ''}><i class="fas fa-times-circle"></i> Refuser</button>
                    </div>
                </div>
            `;
        });
    }
    gridHtml += `</div>`;
    const html = `<div class="page-header"><h2><i class="fas fa-money-bill-wave"></i> Demandes de retrait</h2></div>${filtersHtml}${gridHtml}`;
    setViewContent(html, () => {
        document.querySelectorAll('.payout-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.btn-validate') || e.target.closest('.btn-reject')) return;
                const id = card.dataset.id;
                const req = withdrawalRequests.find(r => r.id === id);
                if (req) showPayoutDetail(req);
            });
        });
        document.querySelectorAll('.btn-validate:not(.btn-disabled)').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.dataset.id;
                const req = withdrawalRequests.find(r => r.id === id);
                if (req) {
                    overlayConfirm("Valider le retrait", `Confirmer le paiement de ${req.montant} FCFA à ${req.userEmail} ?`, async () => {
                        await confirmWithdrawal(req.userId, req.montant, req.id, req.userEmail, req.projectTitle);
                    });
                }
            });
        });
        document.querySelectorAll('.btn-reject:not(.btn-disabled)').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.dataset.id;
                const req = withdrawalRequests.find(r => r.id === id);
                if (req) {
                    overlayPrompt("Refuser la demande", "Motif du refus", "Raison", async (reason) => {
                        if (!reason) return;
                        await rejectWithdrawal(req.id, req.userId, reason, req.userEmail, req.projectTitle);
                    });
                }
            });
        });
        document.getElementById('payoutStatusFilter')?.addEventListener('change', e => {
            payoutFilterStatus = e.target.value;
            renderPayoutsView();
        });
    });
}

function showPayoutDetail(req) {
    const modal = document.getElementById('payoutDetailModal');
    const content = document.getElementById('payoutDetailContent');
    let statusText = '';
    if (req.statut === 'pending') statusText = 'En attente';
    else if (req.statut === 'paid') statusText = 'Payé';
    else statusText = 'Refusé';
    let extra = '';
    if (req.statut === 'rejected' && req.rejectionReason) extra = `<div class="info-card"><div class="info-card-title">Raison du refus</div><div class="info-card-value" style="background:#ef4444;">${escapeHtml(req.rejectionReason)}</div></div>`;
    content.innerHTML = `
        <div class="info-card"><div class="info-card-title">Utilisateur</div><div class="info-card-value">${escapeHtml(req.userEmail)}</div></div>
        <div class="info-card"><div class="info-card-title">Numéro Wave</div><div class="info-card-value">${escapeHtml(req.numeroWave)}</div></div>
        <div class="info-card"><div class="info-card-title">Projet</div><div class="info-card-value">${escapeHtml(req.projectTitle || 'Non spécifié')}</div></div>
        <div class="info-card"><div class="info-card-title">Montant</div><div class="info-card-value">${req.montant.toLocaleString()} FCFA</div></div>
        <div class="info-card"><div class="info-card-title">Date de la demande</div><div class="info-card-value">${new Date(req.createdAt).toLocaleString()}</div></div>
        <div class="info-card"><div class="info-card-title">Statut</div><div class="info-card-value">${statusText}</div></div>
        ${extra}
    `;
    modal.style.display = 'flex';
    document.getElementById('closePayoutDetailBtn').onclick = () => modal.style.display = 'none';
}

async function confirmWithdrawal(userId, montant, requestId, userEmail, projectTitle) {
    try {
        const walletRef = db.ref(`wallets/${userId}/solde`);
        const snap = await walletRef.once('value');
        const current = snap.val() || 0;
        if (current < montant) throw new Error("Solde insuffisant");
        await walletRef.set(current - montant);
        await db.ref(`retraits/${requestId}`).update({ statut: 'paid', paidAt: Date.now() });
        const txSnap = await db.ref(`transactions/${userId}`).orderByChild('retraitId').equalTo(requestId).once('value');
        txSnap.forEach(ch => ch.ref.update({ statut: 'confirmed' }));
        await sendUserNotification(userId, "Retrait approuvé", `Votre retrait de ${montant.toLocaleString()} FCFA a été validé.`, userEmail, projectTitle, montant, 'payout');
        await addAdminMessage({ type: 'payout', action: 'Retrait validé', details: `${montant} FCFA pour ${userEmail}`, userEmail: userEmail, projectTitle: projectTitle, payoutId: requestId, amount: montant, date: Date.now(), read: false });
        overlayMessage("Succès", "Retrait validé et portefeuille mis à jour", "success");
        loadWithdrawalRequests();
        if (currentView === 'payouts') renderPayoutsView();
    } catch(e) { overlayMessage("Erreur", e.message, "error"); }
}

async function rejectWithdrawal(requestId, userId, reason, userEmail, projectTitle) {
    await db.ref(`retraits/${requestId}`).update({ statut: 'rejected', rejectionReason: reason, rejectedAt: Date.now() });
    await sendUserNotification(userId, "Retrait refusé", `Votre demande de retrait a été refusée. Raison: ${reason}`, userEmail, projectTitle, null, 'payout');
    await addAdminMessage({ type: 'payout', action: 'Retrait refusé', details: `${reason} (${userEmail})`, userEmail: userEmail, projectTitle: projectTitle, payoutId: requestId, date: Date.now(), read: false });
    overlayMessage("Demande refusée", "L'utilisateur a été notifié", "info");
    loadWithdrawalRequests();
    if (currentView === 'payouts') renderPayoutsView();
}

// ==================== ÉCOUTE DES ACTIONS UTILISATEUR ====================
function listenToUserActions() {
    db.ref('ideas').on('child_added', (snap) => {
        const p = snap.val();
        addAdminMessage({ type: 'project', action: 'Nouveau projet créé', details: `Projet "${p.title}" par ${p.userEmail}`, userEmail: p.userEmail, projectTitle: p.title, projectId: snap.key, date: Date.now(), read: false });
        sendPushNotification("ipoteivan23@gmail.com", "Nouveau projet", `${p.title} - ${p.userEmail}`);
    });
    db.ref('retraits').on('child_added', (snap) => {
        const r = snap.val();
        if (r.statut === 'pending') {
            addAdminMessage({ type: 'payout', action: 'Nouvelle demande de retrait', details: `${r.userEmail} demande ${r.montant} FCFA`, userEmail: r.userEmail, projectTitle: r.projectTitle, payoutId: snap.key, amount: r.montant, date: Date.now(), read: false });
            sendPushNotification("ipoteivan23@gmail.com", "Demande de retrait", `${r.userEmail} - ${r.montant} FCFA`);
        }
    });
}

// ========== TRANSITION DOUCE ==========
function setViewContent(html, callback) {
    if (!viewContainer) return;
    viewContainer.classList.add('fade-out');
    setTimeout(() => {
        viewContainer.innerHTML = html;
        viewContainer.classList.remove('fade-out');
        if (callback) callback();
    }, 200);
}

// ========== NAVIGATION ==========
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentView = btn.dataset.view;
        if (currentView === 'projects') renderProjectsGrid();
        else if (currentView === 'messages') loadMessagesView();
        else if (currentView === 'assistance') loadAssistanceView();
        else if (currentView === 'payouts') renderPayoutsView();
    });
});
toggleBtn.onclick = () => {
    sidebar.classList.toggle('closed');
    document.querySelector('.main-content').classList.toggle('full');
    toggleBtn.classList.toggle('shifted');
    if (currentView === 'projects') renderProjectsGrid();
};
globalSearch.addEventListener('input', () => { if (currentView === 'projects') renderProjectsGrid(); });

// ========== UTILITAIRES ==========
function getStatusLabel(s) {
    const map = { submitted:'Soumis', accepted:'Accepté', in_progress:'En cours', completed:'Terminé', ready_for_test:'Prêt test', test_done:'Testé', feedback_given:'Avis donné', payment_pending:'Paiement en attente', validated:'Validé', refused:'Refusé' };
    return map[s] || s;
}
function escapeHtml(str) { return (str||'').replace(/[&<>]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[m])); }
