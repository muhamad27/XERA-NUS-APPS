// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCKA4hTmffoXtbThTPTvM6N0lXvUMrc1BE",
    authDomain: "xera-nus.firebaseapp.com",
    projectId: "xera-nus",
    storageBucket: "xera-nus.firebasestorage.app",
    messagingSenderId: "325265989992",
    appId: "1:325265989992:web:68587471e8ea36eaa0b6dd",
    measurementId: "G-J05C7X9QZ8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const promptsRef = collection(db, "prompts");

let prompts = [];
let currentEditId = null;

// Real-time synchronization
const q = query(promptsRef, orderBy("createdAt", "desc"));
onSnapshot(q, (snapshot) => {
    prompts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    render();
});

function formatDate(p) {
    if (p.createdAt && p.createdAt.toDate) {
        const d = p.createdAt.toDate();
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    }
    return p.date || '';
}

function render() {
    const grid = document.getElementById('promptGrid');
    const queryStr = document.getElementById('searchInput') ? document.getElementById('searchInput').value.toLowerCase() : "";

    let html = '';
    prompts.forEach((p, i) => {
        const searchStr = (p.title + ' ' + p.content + ' ' + (p.tag || '')).toLowerCase();
        if (!queryStr || searchStr.includes(queryStr)) {
            const displayDate = formatDate(p);
            html += `
                <div class="card">
                    <div class="card-header">
                        <div class="card-date">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-left: 4px;">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            ${displayDate}
                        </div>
                    </div>
                    <div class="card-title">${p.title || 'بێ ناونیشان'}</div>
                    <div class="card-content" onclick="viewPrompt(${i})">
                        ${p.content}
                    </div>
                    <div class="card-footer">
                        <button class="btn-action btn-copy" data-id="${i}">
                            <span>کۆپی</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                        </button>
                        <button class="btn-action btn-edit" data-id="${i}">
                            <span>دەستکاری</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button class="btn-action btn-delete" data-id="${i}">
                            <span>سڕینەوە</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                </div>
            `;
        }
    });
    grid.innerHTML = html;

    // Attach listeners since module functions are not global
    document.querySelectorAll('.btn-copy').forEach(btn => btn.onclick = (e) => copyPrompt(e.currentTarget.dataset.id));
    document.querySelectorAll('.btn-edit').forEach(btn => btn.onclick = (e) => editPrompt(e.currentTarget.dataset.id));
    document.querySelectorAll('.btn-delete').forEach(btn => btn.onclick = (e) => deletePrompt(e.currentTarget.dataset.id));
    window.viewPrompt = (i) => viewPrompt(i);
}

window.openAppsModal = function() {
    document.getElementById('appsModal').style.display = 'flex';
}

window.openAddModal = function() {
    currentEditId = null;
    document.getElementById('modalTitle').innerText = 'زیادکردنی پڕۆمپت';
    document.getElementById('pTitle').value = '';
    document.getElementById('pContent').value = '';
    document.getElementById('pTags').value = '';
    document.getElementById('promptModal').style.display = 'flex';
}

function editPrompt(index) {
    const p = prompts[index];
    currentEditId = p.id;
    document.getElementById('modalTitle').innerText = 'دەستکاری کردنی پڕۆمپت';
    document.getElementById('pTitle').value = p.title;
    document.getElementById('pContent').value = p.content;
    document.getElementById('pTags').value = p.tag || '';
    document.getElementById('promptModal').style.display = 'flex';
}

window.savePrompt = async function() {
    const title = document.getElementById('pTitle').value;
    const content = document.getElementById('pContent').value;
    const tag = document.getElementById('pTags').value;
    const saveBtn = document.getElementById('saveBtn');

    if (!title || !content) return alert("تکایە خانەکان پڕبکەرەوە");

    saveBtn.disabled = true;
    saveBtn.innerText = "چاودێری...";

    try {
        if (currentEditId) {
            const docRef = doc(db, "prompts", currentEditId);
            await updateDoc(docRef, { title, content, tag });
        } else {
            await addDoc(promptsRef, {
                title, content, tag,
                createdAt: new Date(),
                date: new Date().toLocaleDateString('ku-IQ', { month: 'short', day: 'numeric', year: 'numeric' })
            });
        }
        closeModal('promptModal');
    } catch (e) {
        alert("هەڵەیەک ڕوویدا: " + e.message);
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerText = "پاشەکەوتکردن";
    }
}

function viewPrompt(index) {
    const p = prompts[index];
    document.getElementById('viewTitle').innerText = p.title;
    document.getElementById('viewContent').innerText = p.content;
    document.getElementById('viewModal').style.display = 'flex';
}

async function deletePrompt(index) {
    if (confirm("دڵنیای لە سڕینەوەی ئەم پڕۆمپتە؟")) {
        try {
            await deleteDoc(doc(db, "prompts", prompts[index].id));
        } catch (e) {
            alert("هەڵەیەک ڕوویدا لە کاتی سڕینەوە");
        }
    }
}

function copyPrompt(index) {
    navigator.clipboard.writeText(prompts[index].content);
    alert("کۆپی کرا!");
}

window.closeModal = function(id) {
    document.getElementById(id).style.display = 'none';
}

window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = 'none';
    }
}

window.render = render;
render();
