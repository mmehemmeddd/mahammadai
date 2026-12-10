// ============================================================================
// KİBERTƏHLÜKƏSİZLİK AKADEMİYASI — OYUNLAŞDIRILMIŞ TƏDRİS VƏ İRƏLİLƏYİŞ MÜHƏRRİKİ
// 8 Modul × 5 Dərs = 40 Dərs | 3 Mərhələli Dərs Studiyası | localStorage Yaddaş
// ============================================================================

(function () {
    const STORAGE_KEY = "mahammad_academy_state_v1";
    const MAX_HEARTS = 5;
    const HEART_REGEN_MS = 10 * 60 * 1000; // Hər 10 dəqiqədən bir +1 can avtomatik bərpası
    const XP_PER_CORRECT = 15;

    const RANKS = [
        { minXp: 0, title: "Kiber Kursant", badge: "🛡️" },
        { minXp: 300, title: "Müdafiə Analitiki", badge: "🔍" },
        { minXp: 800, title: "Şəbəkə Mühafizəçisi", badge: "🌐" },
        { minXp: 1600, title: "SOC Mühəndisi", badge: "⚡" },
        { minXp: 2600, title: "Baş Kiber Arxitektor", badge: "👑" }
    ];

    const HEART_RECOVERY_DRILLS = [
        {
            q: "Naməlum mənbədən gələn təcili 'Şifrənizi yeniləyin' məktubunda ilk təhlükəsiz addım nədir?",
            opts: [
                "Linkə klikləmədən rəsmi sayta öz əlfəcininizlə birbaşa daxil olub yoxlamaq",
                "Dərhal linkə klikləyib şifrəni yazmaq",
                "Məktubu həmkarlara yönləndirib klikləmələrini istəmək"
            ],
            ans: 0
        },
        {
            q: "İstifadəçi parollarını verilənlər bazasında saxlamaq üçün ən doğru üsul hansıdır?",
            opts: [
                "Unikal Salt ilə Argon2id və ya bcrypt hash-ləmə",
                "Açıq mətn (plaintext) şəklində saxlamaq",
                "Base64 kodlaşdırması ilə saxlamaq"
            ],
            ans: 0
        },
        {
            q: "Linux serverində məxfi SSH açar faylı (`id_ed25519`) hansı icazə ilə qorunmalıdır?",
            opts: [
                "chmod 600 (yalnız sahibi oxuyub-yaza bilsin)",
                "chmod 777 (hamı oxuyub dəyişə bilsin)",
                "chmod 666 (hamı yaza bilsin)"
            ],
            ans: 0
        },
        {
            q: "SQL Injection riskini kökündən bağlayan standart müdafiə mexanizmi hansıdır?",
            opts: [
                "Prepared Statements (Parametrləşdirilmiş sorğular)",
                "Cədvəl adlarını gizlətmək",
                "Yalnız frontend JavaScript yoxlaması"
            ],
            ans: 0
        }
    ];

    let allModules = [];
    let flatLessons = [];
    let activeFilter = "all"; // 'all' | 'unlocked' | 'completed'

    // Aktiv Dərs Studiyası Vəziyyəti
    let studioState = {
        module: null,
        lesson: null,
        stage: 1, // 1: Nəzəriyyə, 2: Praktiki Analiz, 3: İnteraktiv Suallar, 4: Yekun, 0: Can Bərpası
        labSolved: false,
        qIndex: 0,
        qAnswered: false,
        selectedFillOption: null,
        sessionXp: 0,
        correctCount: 0,
        recoveryDrillIndex: 0
    };

    function getTodayIso() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const d = String(now.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
    }

    function getYesterdayIso() {
        const d = new Date();
        d.setDate(d.getDate() - 1);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function formatRichText(str) {
        let safe = escapeHtml(str);
        safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        safe = safe.replace(/`([^`]+)`/g, "<code class=\"acad-inline-code\">$1</code>");
        return safe;
    }

    function loadAcademyState() {
        const fallback = {
            xp: 0,
            hearts: MAX_HEARTS,
            lastHeartUpdate: Date.now(),
            streak: 0,
            lastActiveDate: "",
            completedLessons: {},
            completedModules: []
        };
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            const state = {
                xp: typeof parsed.xp === "number" ? parsed.xp : 0,
                hearts: typeof parsed.hearts === "number" ? Math.min(MAX_HEARTS, Math.max(0, parsed.hearts)) : MAX_HEARTS,
                lastHeartUpdate: typeof parsed.lastHeartUpdate === "number" ? parsed.lastHeartUpdate : Date.now(),
                streak: typeof parsed.streak === "number" ? parsed.streak : 0,
                lastActiveDate: typeof parsed.lastActiveDate === "string" ? parsed.lastActiveDate : "",
                completedLessons: (parsed.completedLessons && typeof parsed.completedLessons === "object") ? parsed.completedLessons : {},
                completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : []
            };
            applyHeartRegeneration(state);
            return state;
        } catch (e) {
            return fallback;
        }
    }

    function saveAcademyState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
    }

    function applyHeartRegeneration(state) {
        if (state.hearts >= MAX_HEARTS) {
            state.hearts = MAX_HEARTS;
            state.lastHeartUpdate = Date.now();
            return;
        }
        const elapsed = Date.now() - (state.lastHeartUpdate || Date.now());
        if (elapsed >= HEART_REGEN_MS) {
            const recovered = Math.floor(elapsed / HEART_REGEN_MS);
            state.hearts = Math.min(MAX_HEARTS, state.hearts + recovered);
            state.lastHeartUpdate = state.hearts >= MAX_HEARTS
                ? Date.now()
                : state.lastHeartUpdate + recovered * HEART_REGEN_MS;
            saveAcademyState(state);
        }
    }

    function touchDailyStreak(state) {
        const today = getTodayIso();
        if (state.lastActiveDate === today) return;
        if (state.lastActiveDate === getYesterdayIso()) {
            state.streak = (state.streak || 0) + 1;
        } else {
            state.streak = 1;
        }
        state.lastActiveDate = today;
    }

    function syncCompletedModules(state) {
        const completedMods = [];
        for (const mod of allModules) {
            const allDone = mod.lessons.every(l => !!state.completedLessons[l.id]);
            if (allDone) completedMods.push(mod.id);
        }
        state.completedModules = completedMods;
    }

    function getRankInfo(xp) {
        let current = RANKS[0];
        let next = null;
        for (let i = 0; i < RANKS.length; i++) {
            if (xp >= RANKS[i].minXp) {
                current = RANKS[i];
                next = RANKS[i + 1] || null;
            }
        }
        let percent = 100;
        let nextLabel = "Maksimum Rütbə";
        if (next) {
            const span = next.minXp - current.minXp;
            const gained = xp - current.minXp;
            percent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
            nextLabel = `${next.title} üçün ${next.minXp - xp} XP qaldı`;
        }
        return { current, next, percent, nextLabel };
    }

    function buildCurriculumIndex() {
        const p1 = Array.isArray(window.ACADEMY_MODULES_PART1) ? window.ACADEMY_MODULES_PART1 : [];
        const p2 = Array.isArray(window.ACADEMY_MODULES_PART2) ? window.ACADEMY_MODULES_PART2 : [];
        allModules = [...p1, ...p2];
        flatLessons = [];
        for (const mod of allModules) {
            for (let i = 0; i < mod.lessons.length; i++) {
                flatLessons.push({
                    moduleId: mod.id,
                    moduleNumber: mod.number,
                    moduleTitle: mod.title,
                    moduleIcon: mod.icon,
                    lessonIndexInModule: i,
                    lesson: mod.lessons[i]
                });
            }
        }
    }

    function isLessonUnlocked(lessonId, state) {
        const idx = flatLessons.findIndex(item => item.lesson.id === lessonId);
        if (idx <= 0) return true;
        const prevLessonId = flatLessons[idx - 1].lesson.id;
        return !!state.completedLessons[prevLessonId];
    }

    function getNextRecommendedItem(state) {
        for (const item of flatLessons) {
            if (!state.completedLessons[item.lesson.id]) {
                return item;
            }
        }
        return flatLessons[0] || null;
    }

    function renderHeartsHtml(hearts) {
        let out = "";
        for (let i = 0; i < MAX_HEARTS; i++) {
            out += i < hearts
                ? `<span class="acad-heart full" title="Aktiv Can">❤️</span>`
                : `<span class="acad-heart empty" title="İtirilmiş Can">🖤</span>`;
        }
        return out;
    }

    function showFloatingBadge(text, isNegative) {
        const el = document.createElement("div");
        el.className = "acad-float-pop" + (isNegative ? " negative" : "");
        el.textContent = text;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1400);
    }

    function notifyUser(msg) {
        if (typeof window.showToast === "function") {
            window.showToast(msg);
        }
    }

    // ========================================================================
    // ƏSAS AKADEMİYA XƏRİTƏSİ VƏ HUD RENDERİ
    // ========================================================================
    function renderAcademyDashboard() {
        const state = loadAcademyState();
        syncCompletedModules(state);
        saveAcademyState(state);

        const rankInfo = getRankInfo(state.xp);
        const completedCount = Object.keys(state.completedLessons).length;
        const totalCount = flatLessons.length || 40;
        const overallPct = Math.round((completedCount / totalCount) * 100);

        // HUD elementləri
        const rankEl = document.getElementById("acadRankTitle");
        const rankNextEl = document.getElementById("acadRankNext");
        const rankBarEl = document.getElementById("acadRankBar");
        const xpEl = document.getElementById("acadStatXp");
        const streakEl = document.getElementById("acadStatStreak");
        const heartsEl = document.getElementById("acadStatHearts");
        const progressEl = document.getElementById("acadStatProgress");
        const overallBarEl = document.getElementById("acadOverallBar");
        const refillBtn = document.getElementById("acadQuickRefillBtn");

        if (rankEl) rankEl.textContent = `${rankInfo.current.badge} ${rankInfo.current.title}`;
        if (rankNextEl) rankNextEl.textContent = rankInfo.nextLabel;
        if (rankBarEl) rankBarEl.style.width = `${rankInfo.percent}%`;
        if (xpEl) xpEl.textContent = `${state.xp} XP`;
        if (streakEl) streakEl.textContent = `${state.streak} gün`;
        if (heartsEl) heartsEl.innerHTML = `${renderHeartsHtml(state.hearts)} <span class="acad-heart-num">${state.hearts}/${MAX_HEARTS}</span>`;
        if (progressEl) progressEl.textContent = `${completedCount}/${totalCount} Dərs (${state.completedModules.length}/8 Modul)`;
        if (overallBarEl) overallBarEl.style.width = `${overallPct}%`;
        if (refillBtn) refillBtn.style.display = state.hearts < MAX_HEARTS ? "inline-flex" : "none";

        // Davam et düyməsi mətni
        const nextItem = getNextRecommendedItem(state);
        const continueBtnText = document.getElementById("acadContinueBtnText");
        if (continueBtnText && nextItem) {
            const allFinished = completedCount === totalCount;
            continueBtnText.textContent = allFinished
                ? `🏆 Bütün 40 Dərs Tamamlandı! Təkrar Bax`
                : `▶ Davam Et: M${nextItem.moduleNumber}.${nextItem.lessonIndexInModule + 1} — ${nextItem.lesson.title}`;
        }

        // Modulların Xəritəsi
        const mapContainer = document.getElementById("academyModulesContainer");
        if (!mapContainer) return;
        mapContainer.innerHTML = "";

        allModules.forEach((mod) => {
            const modCompletedLessons = mod.lessons.filter(l => !!state.completedLessons[l.id]).length;
            const isModDone = modCompletedLessons === mod.lessons.length;
            const firstLessonUnlocked = isLessonUnlocked(mod.lessons[0].id, state);
            const modPct = Math.round((modCompletedLessons / mod.lessons.length) * 100);

            if (activeFilter === "completed" && !isModDone) return;
            if (activeFilter === "unlocked" && (!firstLessonUnlocked || isModDone)) return;

            const modCard = document.createElement("div");
            modCard.className = "acad-module-card" + (isModDone ? " mod-completed" : (!firstLessonUnlocked ? " mod-locked" : ""));

            let statusPillHtml = "";
            if (isModDone) {
                statusPillHtml = `<span class="acad-mod-pill done">✅ TAMAMLANDI (5/5)</span>`;
            } else if (firstLessonUnlocked) {
                statusPillHtml = `<span class="acad-mod-pill active">⚡ AÇIQDIR (${modCompletedLessons}/5)</span>`;
            } else {
                statusPillHtml = `<span class="acad-mod-pill locked">🔒 KİLİDLİ (0/5)</span>`;
            }

            let lessonsListHtml = "";
            mod.lessons.forEach((lesson, lIdx) => {
                const isDone = !!state.completedLessons[lesson.id];
                const unlocked = isLessonUnlocked(lesson.id, state);
                const savedInfo = state.completedLessons[lesson.id];
                const codeTag = `M${mod.number}.D${lIdx + 1}`;

                let stateClass = "locked";
                let actionLabel = "🔒 Kilidli";
                if (isDone) {
                    stateClass = "done";
                    actionLabel = `✅ Tamamlandı (${savedInfo.correctCount}/${savedInfo.totalQuestions})`;
                } else if (unlocked) {
                    stateClass = "unlocked";
                    actionLabel = "▶ Dərsə Başla";
                }

                lessonsListHtml += `
                    <div class="acad-lesson-node ${stateClass}" onclick="window.openAcademyLesson('${lesson.id}')">
                        <div class="acad-lesson-left">
                            <span class="acad-lesson-code">${codeTag}</span>
                            <div>
                                <div class="acad-lesson-name">${escapeHtml(lesson.title)}</div>
                                <div class="acad-lesson-sub">⏱ ${escapeHtml(lesson.duration)} • 3 Mərhələ • ${lesson.questions.length} İnteraktiv Sual • ⚡ +${lesson.questions.length * XP_PER_CORRECT} XP</div>
                            </div>
                        </div>
                        <div class="acad-lesson-right">
                            <span class="acad-node-btn ${stateClass}">${actionLabel}</span>
                        </div>
                    </div>
                `;
            });

            modCard.innerHTML = `
                <div class="acad-module-top">
                    <div class="acad-module-heading">
                        <span class="acad-module-icon">${mod.icon}</span>
                        <div>
                            <div class="acad-module-eyebrow">MODUL 0${mod.number} // ${escapeHtml(mod.level).toUpperCase()}</div>
                            <h3 class="acad-module-title">${escapeHtml(mod.title)}</h3>
                            <p class="acad-module-subtitle">${escapeHtml(mod.subtitle)}</p>
                        </div>
                    </div>
                    <div class="acad-module-status-col">
                        ${statusPillHtml}
                        <div class="acad-mod-bar-track">
                            <div class="acad-mod-bar-fill" style="width:${modPct}%"></div>
                        </div>
                    </div>
                </div>
                <div class="acad-lessons-roadmap">
                    ${lessonsListHtml}
                </div>
            `;

            mapContainer.appendChild(modCard);
        });

        if (mapContainer.children.length === 0) {
            mapContainer.innerHTML = `
                <div class="acad-empty-filter">
                    Bu filtr üzrə modul tapılmadı. <strong>"Bütün Modullar"</strong> görünüşünə keçərək bütün 8 modula baxa bilərsiniz.
                </div>
            `;
        }
    }

    // ========================================================================
    // 3 MƏRHƏLƏLİ İNTERAKTİV DƏRS STUDİYASI
    // ========================================================================
    function findLessonEntry(lessonId) {
        return flatLessons.find(item => item.lesson.id === lessonId) || null;
    }

    function openAcademyLesson(lessonId) {
        const state = loadAcademyState();
        const entry = findLessonEntry(lessonId);
        if (!entry) return;

        if (!isLessonUnlocked(lessonId, state)) {
            const idx = flatLessons.findIndex(i => i.lesson.id === lessonId);
            const prevTitle = idx > 0 ? flatLessons[idx - 1].lesson.title : "əvvəlki dərsi";
            notifyUser(`🔒 Bu dərs kilidlidir! Əvvəlcə "${prevTitle}" dərsini tamamlayın.`);
            return;
        }

        const modObj = allModules.find(m => m.id === entry.moduleId);
        studioState = {
            module: modObj,
            lesson: entry.lesson,
            lessonOrderText: `MODUL 0${entry.moduleNumber} • DƏRS 0${entry.lessonIndexInModule + 1}`,
            stage: state.hearts > 0 ? 1 : 0,
            labSolved: false,
            qIndex: 0,
            qAnswered: false,
            selectedFillOption: null,
            sessionXp: 0,
            correctCount: 0,
            recoveryDrillIndex: Math.floor(Math.random() * HEART_RECOVERY_DRILLS.length)
        };

        const overlay = document.getElementById("academyStudioOverlay");
        if (overlay) {
            overlay.classList.add("active");
            document.body.style.overflow = "hidden";
        }
        renderStudioView();
    }

    function closeAcademyStudio() {
        const overlay = document.getElementById("academyStudioOverlay");
        if (overlay) overlay.classList.remove("active");
        document.body.style.overflow = "";
        renderAcademyDashboard();
    }

    function openHeartRecoveryDirect() {
        const state = loadAcademyState();
        if (state.hearts >= MAX_HEARTS) {
            notifyUser("❤️ Canlarınız artıq tamdır (5/5)!");
            return;
        }
        const nextItem = getNextRecommendedItem(state) || flatLessons[0];
        if (!nextItem) return;
        const modObj = allModules.find(m => m.id === nextItem.moduleId);
        studioState = {
            module: modObj,
            lesson: nextItem.lesson,
            lessonOrderText: "MÜDAFİƏ TƏKRARI // CAN BƏRPASI",
            stage: 0,
            labSolved: false,
            qIndex: 0,
            qAnswered: false,
            selectedFillOption: null,
            sessionXp: 0,
            correctCount: 0,
            recoveryDrillIndex: Math.floor(Math.random() * HEART_RECOVERY_DRILLS.length)
        };
        const overlay = document.getElementById("academyStudioOverlay");
        if (overlay) {
            overlay.classList.add("active");
            document.body.style.overflow = "hidden";
        }
        renderStudioView();
    }

    function renderStudioHeader(state) {
        const titleEl = document.getElementById("studioLessonTitle");
        const eyebrowEl = document.getElementById("studioLessonEyebrow");
        const heartsEl = document.getElementById("studioHeartsDisplay");
        const xpEl = document.getElementById("studioSessionXp");

        if (eyebrowEl) eyebrowEl.textContent = studioState.lessonOrderText || "";
        if (titleEl && studioState.lesson) titleEl.textContent = studioState.lesson.title;
        if (heartsEl) heartsEl.innerHTML = renderHeartsHtml(state.hearts);
        if (xpEl) xpEl.textContent = `+${studioState.sessionXp} XP`;

        for (let s = 1; s <= 3; s++) {
            const stepPill = document.getElementById(`studioStepPill${s}`);
            if (!stepPill) continue;
            stepPill.classList.remove("active", "done");
            if (studioState.stage === s) stepPill.classList.add("active");
            else if (studioState.stage > s) stepPill.classList.add("done");
        }
    }

    function renderStudioView() {
        const state = loadAcademyState();
        renderStudioHeader(state);

        const body = document.getElementById("studioBodyContainer");
        if (!body || !studioState.lesson) return;
        body.scrollTop = 0;

        if (studioState.stage === 0) {
            renderHeartRecoveryStage(body, state);
        } else if (studioState.stage === 1) {
            renderStage1Theory(body);
        } else if (studioState.stage === 2) {
            renderStage2Lab(body);
        } else if (studioState.stage === 3) {
            renderStage3Questions(body, state);
        } else if (studioState.stage === 4) {
            renderStage4Summary(body, state);
        }
    }

    // MƏRHƏLƏ 0: Canlar bitdikdə sürətli müdafiə təkrarı ilə +5 Can bərpası
    function renderHeartRecoveryStage(body, state) {
        const drill = HEART_RECOVERY_DRILLS[studioState.recoveryDrillIndex % HEART_RECOVERY_DRILLS.length];
        const optsHtml = drill.opts.map((opt, idx) => `
            <button type="button" class="acad-opt-btn" onclick="window.submitHeartRecoveryAnswer(${idx})">
                <span class="acad-opt-letter">${String.fromCharCode(65 + idx)}</span>
                <span>${escapeHtml(opt)}</span>
            </button>
        `).join("");

        body.innerHTML = `
            <div class="acad-recovery-box">
                <div class="acad-stage-tag coral">❤️ CAN EHTİYATI: ${state.hearts} / ${MAX_HEARTS}</div>
                <h3 class="acad-stage-heading">Müdafiə Qaydasını Təkrarlayın və Canları Bərpa Edin!</h3>
                <p class="acad-theory-p">
                    Dərsə davam etmək üçün ən azı 1 aktiv can tələb olunur. Canlar hər 10 dəqiqədən bir avtomatik bərpa olunur və ya aşağıdakı təməl təhlükəsizlik sualını doğru cavablandıraraq dərhal <strong>5/5 ❤️ tam can</strong> qazana bilərsiniz:
                </p>
                <div class="acad-question-card">
                    <div class="acad-q-text">${escapeHtml(drill.q)}</div>
                    <div class="acad-opts-list">${optsHtml}</div>
                    <div id="recoveryFeedbackBox"></div>
                </div>
            </div>
        `;
    }

    window.submitHeartRecoveryAnswer = function (chosenIdx) {
        const drill = HEART_RECOVERY_DRILLS[studioState.recoveryDrillIndex % HEART_RECOVERY_DRILLS.length];
        const fb = document.getElementById("recoveryFeedbackBox");
        if (chosenIdx === drill.ans) {
            const state = loadAcademyState();
            state.hearts = MAX_HEARTS;
            state.lastHeartUpdate = Date.now();
            saveAcademyState(state);
            showFloatingBadge("+5 ❤️ Bərpa Olundu!", false);
            if (fb) {
                fb.innerHTML = `
                    <div class="acad-feedback-panel ok">
                        <strong>✅ Doğru Cavab! Canlarınız tam bərpa edildi (5/5 ❤️).</strong>
                        <div style="margin-top:0.85rem;">
                            <button type="button" class="acad-primary-btn" onclick="window.resumeLessonAfterRecovery()">Dərsə Davam Et →</button>
                        </div>
                    </div>
                `;
            }
            renderStudioHeader(state);
        } else {
            if (fb) {
                fb.innerHTML = `
                    <div class="acad-feedback-panel fail">
                        <strong>❌ Yanlış seçim.</strong> Təhlükəsizlik prinsipini yenidən düşünüb doğru müdafiə variantını seçin.
                    </div>
                `;
            }
        }
    };

    window.resumeLessonAfterRecovery = function () {
        studioState.stage = studioState.qIndex > 0 ? 3 : 1;
        renderStudioView();
    };

    // MƏRHƏLƏ 1: Ətraflı Nəzəriyyə, Real İnsident və Vacib Qeyd
    function renderStage1Theory(body) {
        const lesson = studioState.lesson;
        const paragraphsHtml = (lesson.theory || [])
            .map(p => `<p class="acad-theory-p">${formatRichText(p)}</p>`)
            .join("");

        body.innerHTML = `
            <div class="acad-stage-wrap">
                <div class="acad-stage-meta-row">
                    <span class="acad-stage-tag">MƏRHƏLƏ 01 // ƏTRAFLI NƏZƏRİYYƏ VƏ REAL MİSAL</span>
                    <span class="acad-stage-duration">⏱ Oxuma vaxtı: ${escapeHtml(lesson.duration)}</span>
                </div>

                <div class="acad-theory-article">
                    ${paragraphsHtml}
                </div>

                <div class="acad-realcase-box">
                    <div class="acad-callout-header">🔎 REAL HƏYAT İNSİDENTİ & PRAKTİKİ NÜMUNƏ</div>
                    <p>${formatRichText(lesson.realCase)}</p>
                </div>

                <div class="acad-important-box">
                    <div class="acad-callout-header">📌 VACİB QEYD</div>
                    <p>${formatRichText(lesson.importantNote)}</p>
                </div>

                <div class="acad-stage-footer">
                    <button type="button" class="acad-secondary-btn" onclick="window.askAIAboutCurrentAcademyLesson()">
                        🤖 Mahammad AI-dan Əlavə İzah Soruş
                    </button>
                    <button type="button" class="acad-primary-btn" onclick="window.goToAcademyStage(2)">
                        Mərhələ 2: Praktiki Analizə Keç →
                    </button>
                </div>
            </div>
        `;
    }

    // MƏRHƏLƏ 2: Praktiki Ssenari / Kod / Log / Başlıq Analizi
    function renderStage2Lab(body) {
        const lab = studioState.lesson.lab;
        const optsHtml = lab.options.map((opt, idx) => `
            <button type="button" class="acad-opt-btn lab-opt-btn" data-idx="${idx}" onclick="window.submitStage2Lab(${idx})">
                <span class="acad-opt-letter">${String.fromCharCode(65 + idx)}</span>
                <span>${formatRichText(opt)}</span>
            </button>
        `).join("");

        body.innerHTML = `
            <div class="acad-stage-wrap">
                <div class="acad-stage-meta-row">
                    <span class="acad-stage-tag">MƏRHƏLƏ 02 // PRAKTİKİ SSENARİ & KOD / LOG ANALİZİ</span>
                    <span class="acad-stage-duration">🔬 Laboratoriya Tapşırığı</span>
                </div>

                <h3 class="acad-stage-heading">${escapeHtml(lab.title)}</h3>
                <p class="acad-theory-p">${formatRichText(lab.prompt)}</p>

                <div class="acad-terminal-card">
                    <div class="acad-terminal-topbar">
                        <div class="acad-term-dots">
                            <span></span><span></span><span></span>
                        </div>
                        <span class="acad-term-label">${escapeHtml(lab.codeLabel || "SECURITY ARTIFACT")}</span>
                    </div>
                    <pre class="acad-terminal-pre"><code>${escapeHtml(lab.code)}</code></pre>
                </div>

                <div class="acad-question-card">
                    <div class="acad-q-text">🕵️ ${formatRichText(lab.question)}</div>
                    <div class="acad-opts-list" id="stage2LabOptions">
                        ${optsHtml}
                    </div>
                    <div id="stage2LabFeedback"></div>
                </div>

                <div class="acad-stage-footer">
                    <button type="button" class="acad-secondary-btn" onclick="window.goToAcademyStage(1)">
                        ← Nəzəriyyəyə Qayıt
                    </button>
                    <button type="button" class="acad-primary-btn" id="btnProceedStage3" onclick="window.goToAcademyStage(3)" ${studioState.labSolved ? "" : "disabled"}>
                        Mərhələ 3: İnteraktiv Suallara Keç (${studioState.lesson.questions.length} Sual) →
                    </button>
                </div>
            </div>
        `;
    }

    window.submitStage2Lab = function (chosenIdx) {
        const lab = studioState.lesson.lab;
        const buttons = document.querySelectorAll("#stage2LabOptions .lab-opt-btn");
        const fb = document.getElementById("stage2LabFeedback");
        const nextBtn = document.getElementById("btnProceedStage3");

        buttons.forEach(b => b.classList.remove("correct", "wrong"));

        if (chosenIdx === lab.correct) {
            studioState.labSolved = true;
            if (buttons[chosenIdx]) buttons[chosenIdx].classList.add("correct");
            buttons.forEach(b => (b.disabled = true));
            if (nextBtn) nextBtn.disabled = false;
            if (fb) {
                fb.innerHTML = `
                    <div class="acad-feedback-panel ok">
                        <strong>✅ Dəqiq Analiz!</strong>
                        <p style="margin-top:6px;">${formatRichText(lab.explanation)}</p>
                    </div>
                `;
            }
        } else {
            if (buttons[chosenIdx]) buttons[chosenIdx].classList.add("wrong");
            if (fb) {
                fb.innerHTML = `
                    <div class="acad-feedback-panel fail">
                        <strong>⚠️ Bu seçim əsas problemi əks etdirmir.</strong>
                        <p style="margin-top:6px;">Yuxarıdakı çıxışdakı konfiqurasiya və ya log anomaliyasına yenidən diqqət yetirib doğru bəndi seçin.</p>
                    </div>
                `;
            }
        }
    };

    window.goToAcademyStage = function (stageNum) {
        const state = loadAcademyState();
        if (stageNum === 3 && state.hearts <= 0) {
            studioState.stage = 0;
            renderStudioView();
            return;
        }
        studioState.stage = stageNum;
        renderStudioView();
    };

    // MƏRHƏLƏ 3: 6+ Qarışıq Formatlı İnteraktiv Sual (+15 XP / -1 Can)
    function getQuestionTypeBadge(type) {
        if (type === "tf") return "⚖️ DOĞRU / YANLIŞ";
        if (type === "fill") return "🧩 BOŞLUQ DOLDURMA";
        if (type === "scenario") return "🚨 PRAKTİKİ SSENARİ SEÇİMİ";
        return "📝 ÇOXSEÇİMLİ TEST";
    }

    function renderStage3Questions(body, state) {
        if (state.hearts <= 0) {
            studioState.stage = 0;
            renderStudioView();
            return;
        }

        const questions = studioState.lesson.questions;
        const total = questions.length;
        const idx = studioState.qIndex;
        const q = questions[idx];
        const qPct = Math.round(((idx) / total) * 100);

        studioState.qAnswered = false;
        studioState.selectedFillOption = null;

        let interactiveAreaHtml = "";

        if (q.type === "fill") {
            const parts = q.question.split("______");
            const sentenceHtml = parts.length > 1
                ? `${formatRichText(parts[0])} <span class="acad-blank-slot" id="acadBlankSlot">______</span> ${formatRichText(parts.slice(1).join("______"))}`
                : formatRichText(q.question);

            const chipsHtml = q.options.map((word, wIdx) => `
                <button type="button" class="acad-word-chip" data-widx="${wIdx}" onclick="window.selectAcademyFillWord(${wIdx})">
                    ${escapeHtml(word)}
                </button>
            `).join("");

            interactiveAreaHtml = `
                <div class="acad-q-text fill-sentence">${sentenceHtml}</div>
                <div class="acad-word-bank-label">Uyğun termini seçərək boşluğu doldurun:</div>
                <div class="acad-word-bank" id="acadWordBank">${chipsHtml}</div>
                <div style="margin-top:1.1rem;">
                    <button type="button" class="acad-primary-btn" id="btnConfirmFill" onclick="window.confirmAcademyFillAnswer()" disabled>
                        Cavabı Yoxla
                    </button>
                </div>
            `;
        } else if (q.type === "tf") {
            const tfHtml = q.options.map((opt, oIdx) => `
                <button type="button" class="acad-tf-btn" data-oidx="${oIdx}" onclick="window.submitStage3Answer(${oIdx})">
                    <span class="acad-tf-icon">${oIdx === 0 ? "✓" : "✕"}</span>
                    <span>${escapeHtml(opt)}</span>
                </button>
            `).join("");

            interactiveAreaHtml = `
                <div class="acad-q-text">${formatRichText(q.question)}</div>
                <div class="acad-tf-grid" id="stage3OptionsWrap">${tfHtml}</div>
            `;
        } else {
            const listHtml = q.options.map((opt, oIdx) => `
                <button type="button" class="acad-opt-btn stage3-opt-btn" data-oidx="${oIdx}" onclick="window.submitStage3Answer(${oIdx})">
                    <span class="acad-opt-letter">${String.fromCharCode(65 + oIdx)}</span>
                    <span>${formatRichText(opt)}</span>
                </button>
            `).join("");

            interactiveAreaHtml = `
                <div class="acad-q-text ${q.type === "scenario" ? "scenario-box" : ""}">${formatRichText(q.question)}</div>
                <div class="acad-opts-list" id="stage3OptionsWrap">${listHtml}</div>
            `;
        }

        body.innerHTML = `
            <div class="acad-stage-wrap">
                <div class="acad-stage-meta-row">
                    <span class="acad-stage-tag">${getQuestionTypeBadge(q.type)}</span>
                    <span class="acad-stage-duration">Sual ${idx + 1} / ${total}</span>
                </div>

                <div class="acad-q-progress-track">
                    <div class="acad-q-progress-fill" style="width:${qPct}%"></div>
                </div>

                <div class="acad-question-card">
                    ${interactiveAreaHtml}
                    <div id="stage3FeedbackArea"></div>
                </div>
            </div>
        `;
    }

    window.selectAcademyFillWord = function (wIdx) {
        if (studioState.qAnswered) return;
        const q = studioState.lesson.questions[studioState.qIndex];
        studioState.selectedFillOption = wIdx;

        const slot = document.getElementById("acadBlankSlot");
        if (slot) {
            slot.textContent = q.options[wIdx];
            slot.classList.add("filled");
        }

        document.querySelectorAll("#acadWordBank .acad-word-chip").forEach((chip, idx) => {
            chip.classList.toggle("selected", idx === wIdx);
        });

        const confirmBtn = document.getElementById("btnConfirmFill");
        if (confirmBtn) confirmBtn.disabled = false;
    };

    window.confirmAcademyFillAnswer = function () {
        if (studioState.selectedFillOption === null || studioState.qAnswered) return;
        window.submitStage3Answer(studioState.selectedFillOption);
    };

    window.submitStage3Answer = function (chosenIdx) {
        if (studioState.qAnswered) return;
        studioState.qAnswered = true;

        const state = loadAcademyState();
        const questions = studioState.lesson.questions;
        const q = questions[studioState.qIndex];
        const isCorrect = chosenIdx === q.correct;

        // Düymələri kilidlə və rəngləndir
        const optButtons = document.querySelectorAll("#stage3OptionsWrap button, #acadWordBank button");
        optButtons.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === q.correct) btn.classList.add("correct");
            else if (idx === chosenIdx && !isCorrect) btn.classList.add("wrong");
        });
        const confirmFill = document.getElementById("btnConfirmFill");
        if (confirmFill) confirmFill.style.display = "none";

        const slot = document.getElementById("acadBlankSlot");
        if (slot) {
            slot.classList.add(isCorrect ? "slot-correct" : "slot-wrong");
            if (!isCorrect) {
                slot.textContent = `${q.options[chosenIdx]} → ${q.options[q.correct]}`;
            }
        }

        if (isCorrect) {
            state.xp += XP_PER_CORRECT;
            touchDailyStreak(state);
            saveAcademyState(state);
            studioState.sessionXp += XP_PER_CORRECT;
            studioState.correctCount += 1;
            showFloatingBadge(`+${XP_PER_CORRECT} XP! ⚡`, false);
        } else {
            if (state.hearts === MAX_HEARTS) {
                state.lastHeartUpdate = Date.now();
            }
            state.hearts = Math.max(0, state.hearts - 1);
            saveAcademyState(state);
            showFloatingBadge("-1 ❤️ Can", true);
        }

        renderStudioHeader(state);

        const isLastQuestion = studioState.qIndex >= questions.length - 1;
        const outOfHearts = state.hearts <= 0;

        let nextBtnHtml = "";
        if (outOfHearts && !isLastQuestion) {
            nextBtnHtml = `
                <button type="button" class="acad-primary-btn coral-btn" onclick="window.goToAcademyStage(0)">
                    ❤️ Canlar Bitdi — Müdafiə Təkrarı ilə Bərpa Et →
                </button>
            `;
        } else if (isLastQuestion) {
            nextBtnHtml = `
                <button type="button" class="acad-primary-btn" onclick="window.finishAcademyLesson()">
                    🎉 Dərsi Tamamla və Nəticəyə Bax →
                </button>
            `;
        } else {
            nextBtnHtml = `
                <button type="button" class="acad-primary-btn" onclick="window.nextStage3Question()">
                    Növbəti Sual (${studioState.qIndex + 2}/${questions.length}) →
                </button>
            `;
        }

        const fbArea = document.getElementById("stage3FeedbackArea");
        if (fbArea) {
            if (isCorrect) {
                fbArea.innerHTML = `
                    <div class="acad-feedback-panel ok">
                        <div class="acad-fb-title">✅ Doğru Cavab! (+${XP_PER_CORRECT} XP)</div>
                        <p>${formatRichText(q.explanation)}</p>
                        <div style="margin-top:1rem;">${nextBtnHtml}</div>
                    </div>
                `;
            } else {
                fbArea.innerHTML = `
                    <div class="acad-feedback-panel fail">
                        <div class="acad-fb-title">❌ Niyə səhvdir? (-1 ❤️ Can)</div>
                        <p><strong>Doğru Cavab:</strong> ${formatRichText(q.options[q.correct])}</p>
                        <p style="margin-top:6px;"><strong>İzah:</strong> ${formatRichText(q.explanation)}</p>
                        <div style="margin-top:1rem;">${nextBtnHtml}</div>
                    </div>
                `;
            }
        }
    };

    window.nextStage3Question = function () {
        studioState.qIndex += 1;
        renderStudioView();
    };

    window.finishAcademyLesson = function () {
        const state = loadAcademyState();
        const lesson = studioState.lesson;
        const totalQ = lesson.questions.length;

        touchDailyStreak(state);
        const existing = state.completedLessons[lesson.id];
        state.completedLessons[lesson.id] = {
            completedAt: new Date().toISOString(),
            correctCount: existing ? Math.max(existing.correctCount || 0, studioState.correctCount) : studioState.correctCount,
            totalQuestions: totalQ,
            earnedXp: (existing ? existing.earnedXp || 0 : 0) + studioState.sessionXp
        };
        syncCompletedModules(state);
        saveAcademyState(state);

        studioState.stage = 4;
        renderStudioView();
        renderAcademyDashboard();
    };

    // MƏRHƏLƏ 4: Dərs Yekunu və Növbəti Dərsin Kilidinin Açılması
    function renderStage4Summary(body, state) {
        const lesson = studioState.lesson;
        const totalQ = lesson.questions.length;
        const accuracy = Math.round((studioState.correctCount / totalQ) * 100);

        const curIdx = flatLessons.findIndex(i => i.lesson.id === lesson.id);
        const nextEntry = (curIdx >= 0 && curIdx + 1 < flatLessons.length) ? flatLessons[curIdx + 1] : null;

        const nextBtnHtml = nextEntry
            ? `<button type="button" class="acad-primary-btn" onclick="window.openAcademyLesson('${nextEntry.lesson.id}')">
                   🚀 Növbəti Dərs: ${escapeHtml(nextEntry.lesson.title)} →
               </button>`
            : `<button type="button" class="acad-primary-btn" onclick="window.closeAcademyStudio()">
                   👑 Bütün Akademiya Tamamlandı! Sertifikat Xəritəsinə Bax
               </button>`;

        body.innerHTML = `
            <div class="acad-summary-card">
                <div class="acad-summary-trophy">🏆</div>
                <div class="acad-stage-tag">DƏRS UĞURLA TAMAMLANDI!</div>
                <h3 class="acad-stage-heading" style="margin-top:0.75rem;">${escapeHtml(lesson.title)}</h3>
                <p class="acad-theory-p">
                    Təbriklər! Bu dərsin nəzəriyyəsini, praktiki analizini və interaktiv bilik yoxlamasını uğurla bitirdiniz. Növbəti mərhələ artıq xəritədə açıqdır!
                </p>

                <div class="acad-summary-stats">
                    <div class="acad-sum-box">
                        <span class="acad-sum-val">+${studioState.sessionXp} XP</span>
                        <span class="acad-sum-lbl">Qazanılan XP</span>
                    </div>
                    <div class="acad-sum-box">
                        <span class="acad-sum-val">${studioState.correctCount} / ${totalQ} (${accuracy}%)</span>
                        <span class="acad-sum-lbl">Düzgün Cavab</span>
                    </div>
                    <div class="acad-sum-box">
                        <span class="acad-sum-val">${state.hearts} / ${MAX_HEARTS} ❤️</span>
                        <span class="acad-sum-lbl">Qalan Can</span>
                    </div>
                    <div class="acad-sum-box">
                        <span class="acad-sum-val">🔥 ${state.streak} Gün</span>
                        <span class="acad-sum-lbl">Aktiv Seriya</span>
                    </div>
                </div>

                <div class="acad-stage-footer" style="justify-content:center; margin-top:1.75rem;">
                    <button type="button" class="acad-secondary-btn" onclick="window.closeAcademyStudio()">
                        🗺️ Modul Xəritəsinə Qayıt
                    </button>
                    ${nextBtnHtml}
                </div>
            </div>
        `;
    }

    // ========================================================================
    // QLOBAL İNTERFEYS FUNKSİYALARI
    // ========================================================================
    window.openAcademyLesson = openAcademyLesson;
    window.closeAcademyStudio = closeAcademyStudio;
    window.openHeartRecoveryDirect = openHeartRecoveryDirect;

    window.continueAcademyJourney = function () {
        const state = loadAcademyState();
        const nextItem = getNextRecommendedItem(state);
        if (nextItem) openAcademyLesson(nextItem.lesson.id);
    };

    window.setAcademyFilter = function (filterKey, btnEl) {
        activeFilter = filterKey;
        document.querySelectorAll(".acad-filter-btn").forEach(b => b.classList.remove("active"));
        if (btnEl) btnEl.classList.add("active");
        renderAcademyDashboard();
    };

    window.handleStudioOverlayClick = function (event) {
        if (event.target && event.target.id === "academyStudioOverlay") {
            closeAcademyStudio();
        }
    };

    window.askAIAboutCurrentAcademyLesson = function () {
        if (!studioState.lesson) return;
        const lessonTitle = studioState.lesson.title;
        const modTitle = studioState.module ? studioState.module.title : "Kibertəhlükəsizlik";
        closeAcademyStudio();

        const chatSec = document.getElementById("chat");
        if (chatSec) chatSec.scrollIntoView({ behavior: "smooth" });

        setTimeout(() => {
            const input = document.getElementById("chatInputText");
            if (input) {
                input.value = `"${modTitle}" modulundakı "${lessonTitle}" mövzusunu mənə real praktiki müdafiə nümunələri ilə daha dərindən izah et və özümü yoxlamaq üçün 1 əlavə ssenari sualı ver.`;
                input.dispatchEvent(new Event("input"));
                input.focus();
            }
        }, 500);
    };

    document.addEventListener("DOMContentLoaded", () => {
        buildCurriculumIndex();
        renderAcademyDashboard();
        // Hər 30 saniyədən bir avtomatik can bərpasını yenilə
        setInterval(renderAcademyDashboard, 30000);
    });
})();
