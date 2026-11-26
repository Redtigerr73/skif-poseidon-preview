// SKIF Poseidon, Indigo theme: small dependency-free behaviours ported from prototype/assets/app.js.
// Every module wakes up only if its markup is present, so pages without it cost nothing and never throw.
// No inline script, no external request, no cookie (CSP script-src 'self').
"use strict";

(function () {
	const LANG = (document.documentElement.lang || "fr").slice(0, 2);
	const L = ["fr", "nl", "en"].includes(LANG) ? LANG : "fr";

	const TEXT = {
		fr: {
			menu: "Menu", close: "Fermer", all: "Tous", age: "Âge", adults: "Adultes", beginner: "Je débute", years: "ans",
			match1: "cours correspond", matchN: "cours correspondent", noMatch: "Aucun cours ne correspond. ", writeUs: "Écrivez-nous",
			prevMonth: "Mois précédent", nextMonth: "Mois suivant", today: "Aujourd’hui", example: "Exemple",
			closedEx: "Dojo fermé (exemple)", closedDojo: "Dojo fermé", noClass: "Pas de cours.", reduced: "Horaire réduit",
			noClassDay: "Pas de cours ce jour-là.", to: "à", classes: "cours", closedShort: "Fermé", reducedShort: "Réduit", holiday: "Vacances", closedExShort: "Exemple : fermé",
			holidayNo: "pas de cours, vacances", reducedLow: "horaire réduit", closedLow: "dojo fermé", closedExLow: "dojo fermé (exemple)",
			noEventMonth: "Aucun événement ce mois-ci. ", backToday: "Revenir à aujourd’hui", seasonOnly: "Les jours de cours ne sont indiqués que pour la saison 2026-2027 (septembre à juin).",
			nextOne: "Aller au prochain", latestOne: "Aller au plus récent", allTypes: "Tous les types", inMonth: "en",
			copied: "Lien copié", photoViewer: "Visionneuse de photos", prevPhoto: "Photo précédente", nextPhoto: "Photo suivante",
			questions1: "question", questionsN: "questions", noAnswer: "Aucune réponse pour « %s ». Posez-nous la question :", noCategory: "Aucune question dans cette catégorie.",
			months: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
			days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"], dows: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
			types: { stage: "Stage", competition: "Compétition", exam: "Examen", closure: "Fermeture", club: "Vie du club" },
			none: { stage: "Aucun stage", competition: "Aucune compétition", exam: "Aucun examen", closure: "Aucune fermeture", club: "Aucun événement de la vie du club" },
		},
		nl: {
			menu: "Menu", close: "Sluiten", all: "Alle", age: "Leeftijd", adults: "Volwassenen", beginner: "Ik begin", years: "jaar",
			match1: "les past", matchN: "lessen passen", noMatch: "Geen enkele les past. ", writeUs: "Schrijf ons",
			prevMonth: "Vorige maand", nextMonth: "Volgende maand", today: "Vandaag", example: "Voorbeeld",
			closedEx: "Dojo gesloten (voorbeeld)", closedDojo: "Dojo gesloten", noClass: "Geen les.", reduced: "Aangepast uurrooster",
			noClassDay: "Geen les op die dag.", to: "tot", classes: "lessen", closedShort: "Gesloten", reducedShort: "Aangepast", holiday: "Vakantie", closedExShort: "Voorbeeld: gesloten",
			holidayNo: "geen les, vakantie", reducedLow: "aangepast uurrooster", closedLow: "dojo gesloten", closedExLow: "dojo gesloten (voorbeeld)",
			noEventMonth: "Geen evenementen deze maand. ", backToday: "Terug naar vandaag", seasonOnly: "De lesdagen worden enkel getoond voor het seizoen 2026-2027 (september tot juni).",
			nextOne: "Naar de volgende", latestOne: "Naar de meest recente", allTypes: "Alle types", inMonth: "in",
			copied: "Link gekopieerd", photoViewer: "Fotoviewer", prevPhoto: "Vorige foto", nextPhoto: "Volgende foto",
			questions1: "vraag", questionsN: "vragen", noAnswer: "Geen antwoord voor « %s ». Stel ons de vraag:", noCategory: "Geen vragen in deze categorie.",
			months: ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"],
			days: ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"], dows: ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"],
			types: { stage: "Stage", competition: "Wedstrijd", exam: "Examen", closure: "Sluiting", club: "Clubleven" },
			none: { stage: "Geen stage", competition: "Geen wedstrijd", exam: "Geen examen", closure: "Geen sluiting", club: "Geen evenement uit het clubleven" },
		},
		en: {
			menu: "Menu", close: "Close", all: "All", age: "Age", adults: "Adults", beginner: "I’m a beginner", years: "yrs",
			match1: "class matches", matchN: "classes match", noMatch: "No class matches. ", writeUs: "Write to us",
			prevMonth: "Previous month", nextMonth: "Next month", today: "Today", example: "Example",
			closedEx: "Dojo closed (example)", closedDojo: "Dojo closed", noClass: "No classes.", reduced: "Reduced timetable",
			noClassDay: "No classes that day.", to: "to", classes: "classes", closedShort: "Closed", reducedShort: "Reduced", holiday: "Holiday", closedExShort: "Example: closed",
			holidayNo: "no classes, holiday", reducedLow: "reduced timetable", closedLow: "dojo closed", closedExLow: "dojo closed (example)",
			noEventMonth: "No events this month. ", backToday: "Back to today", seasonOnly: "Class days are only shown for the 2026-2027 season (September to June).",
			nextOne: "Go to the next one", latestOne: "Go to the latest one", allTypes: "All types", inMonth: "in",
			copied: "Link copied", photoViewer: "Photo viewer", prevPhoto: "Previous photo", nextPhoto: "Next photo",
			questions1: "question", questionsN: "questions", noAnswer: "No answer for “%s”. Ask us:", noCategory: "No questions in this category.",
			months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
			days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], dows: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
			types: { stage: "Course", competition: "Competition", exam: "Exam", closure: "Closure", club: "Club life" },
			none: { stage: "No course", competition: "No competition", exam: "No exam", closure: "No closure", club: "No club-life event" },
		},
	};
	const T = TEXT[L];

	const DATA = (() => {
		const node = document.getElementById("data");
		try { return node ? JSON.parse(node.textContent) : {}; } catch (e) { return {}; }
	})();
	const NOW = DATA.now ? new Date(DATA.now) : new Date();
	// Event titles, period labels and session texts are written in French (DATA.contentLang): marked as such elsewhere.
	const CONTENT_LANG = DATA.contentLang || "fr";

	function el(tag, cls, text) {
		const n = document.createElement(tag);
		if (cls) n.className = cls;
		if (text != null) n.textContent = text;
		return n;
	}

	/** An element holding content text: lang="fr" on a NL or EN page (WCAG 3.1.2). */
	function content(tag, cls, text) {
		const n = el(tag, cls, text);
		if (L !== CONTENT_LANG) n.lang = CONTENT_LANG;
		return n;
	}

	/* Compact menu (up to 1180 px). */
	(function menu() {
		const btn = document.querySelector(".menu-btn");
		const panel = document.getElementById("menu");
		if (!btn || !panel) return;
		const openLabel = btn.dataset.labelOpen || T.menu;
		const closeLabel = btn.dataset.labelClose || T.close;
		const set = (open) => {
			btn.setAttribute("aria-expanded", String(open));
			panel.hidden = !open;
			btn.textContent = open ? closeLabel : openLabel;
		};
		btn.addEventListener("click", () => set(panel.hidden));
		document.addEventListener("keydown", (e) => {
			if (e.key === "Escape" && !panel.hidden) { set(false); btn.focus(); }
		});
		panel.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
		matchMedia("(min-width: 1181px)").addEventListener("change", (e) => { if (e.matches) set(false); });
	})();

	/* Timetable filters: age chips + "I'm a beginner". The week itself is rendered by the server. */
	document.querySelectorAll("[data-timetable]").forEach((root) => {
		const FILTERS = [
			{ id: "all", label: T.all },
			{ id: "6-8", label: `6-8 ${T.years}`, age: 7 },
			{ id: "9-12", label: `9-12 ${T.years}`, age: 10 },
			{ id: "13-16", label: `13-16 ${T.years}`, age: 14 },
			{ id: "adult", label: T.adults, age: 30 },
		];
		const slots = [...root.querySelectorAll(".slot")];
		const bar = el("div", "chips");
		const row = el("div", "chip-row");
		row.setAttribute("role", "group");
		row.setAttribute("aria-label", T.age);
		const toggle = el("label", "toggle");
		const box = document.createElement("input");
		box.type = "checkbox";
		toggle.append(box, document.createTextNode(T.beginner));
		const count = el("p", "match-count");
		count.setAttribute("aria-live", "polite");
		let current = FILTERS[0];
		const apply = () => {
			let n = 0;
			slots.forEach((s) => {
				const min = Number(s.dataset.ageMin || 0), max = Number(s.dataset.ageMax || 99), rank = Number(s.dataset.rankMin || 0);
				const ok = (current.age == null || (min <= current.age && current.age <= max)) && (!box.checked || rank === 0);
				s.classList.toggle("dim", !ok);
				if (ok) n++;
			});
			root.querySelectorAll(".board-day:not([data-empty])").forEach((d) => d.classList.toggle("all-dim", !root.querySelector(`.slot[data-day="${d.dataset.day}"]:not(.dim)`)));
			count.replaceChildren();
			if (n) {
				count.textContent = `${n} ${n > 1 ? T.matchN : T.match1}`;
			} else {
				count.textContent = T.noMatch;
				const a = el("a", null, T.writeUs);
				a.href = root.dataset.contact || (document.querySelector(".brand")?.getAttribute("href") || "/");
				count.append(a);
			}
		};
		FILTERS.forEach((f) => {
			const b = el("button", "chip", f.label);
			b.type = "button";
			b.setAttribute("aria-pressed", String(f === current));
			b.addEventListener("click", () => {
				current = f;
				row.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
				apply();
			});
			row.append(b);
		});
		box.addEventListener("change", apply);
		bar.append(row, toggle);
		root.prepend(bar, count);
		apply();
	});

	/* Month calendar: one continuous bar per event and per week; days with events are buttons. */
	const MONTHS = T.months;
	const TYPE_LABEL = T.types;
	const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
	const dayIndex = (s, w) => Math.round((Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) - Date.UTC(w.getFullYear(), w.getMonth(), w.getDate())) / 864e5);
	const agendaState = { type: "all", listeners: [] };

	document.querySelectorAll("[data-calendar]").forEach((root) => {
		const EVENTS = DATA.events || [];
		const MINI = root.hasAttribute("data-mini"); // preview: a day opens the full agenda on that day
		const jour = new URLSearchParams(location.search).get("jour") || "";
		const asked = !MINI && /^\d{4}-\d{2}-\d{2}$/.test(jour) ? jour : null;
		let cur = asked ? new Date(+asked.slice(0, 4), +asked.slice(5, 7) - 1, 1) : new Date(NOW.getFullYear(), NOW.getMonth(), 1);
		const head = el("div", "cal-head");
		const prev = el("button", "cal-nav", "‹");
		const next = el("button", "cal-nav", "›");
		const title = el("h2", "cal-title");
		const today = el("button", "cal-today", T.today);
		[prev, next, today].forEach((b) => { b.type = "button"; });
		prev.setAttribute("aria-label", T.prevMonth);
		next.setAttribute("aria-label", T.nextMonth);
		title.setAttribute("aria-live", "polite");
		head.append(prev, title, next, today);
		const dows = el("div", "cal-dows");
		T.dows.forEach((d) => dows.append(el("span", "", d)));
		const weeks = el("div", "cal-weeks");
		const empty = el("p", "cal-empty");
		empty.hidden = true;
		root.append(head, dows, weeks, empty);
		const panel = root.parentElement.querySelector(".day-panel");
		const go = (d) => { cur = d; draw(); };
		prev.onclick = () => go(new Date(cur.getFullYear(), cur.getMonth() - 1, 1));
		next.onclick = () => go(new Date(cur.getFullYear(), cur.getMonth() + 1, 1));
		today.onclick = () => go(new Date(NOW.getFullYear(), NOW.getMonth(), 1));
		const visible = () => EVENTS.filter((e) => agendaState.type === "all" || e.type === agendaState.type);
		const CLASSES = DATA.classes || [];
		const SEASON = DATA.season || { start: "", end: "" };
		const PERIODS = DATA.periods || [];

		// What the dojo does on a given day: closed, holiday with reduced hours, regular classes, or nothing.
		function status(key, d) {
			const closure = EVENTS.find((e) => e.type === "closure" && e.start <= key && e.end >= key);
			if (closure) return { kind: "closed", closure };
			const period = PERIODS.find((p) => p.start <= key && p.end >= key);
			if (period) {
				const sessions = period.sessions.filter((s) => s.date === key);
				return { kind: sessions.length ? "reduced" : "holiday", period, sessions };
			}
			const wd = ((d.getDay() + 6) % 7) + 1;
			const todays = CLASSES.filter((c) => c.day === wd).sort((a, b) => (a.start < b.start ? -1 : 1));
			if (todays.length && key >= SEASON.start && key <= SEASON.end) return { kind: "open", classes: todays };
			return { kind: "none" };
		}

		function showDay(day) {
			if (!panel) return;
			const list = visible().filter((e) => e.start <= day && e.end >= day && e.type !== "closure");
			panel.replaceChildren();
			const d = new Date(day + "T12:00");
			const st = status(day, d);
			panel.append(el("h3", "", `${T.days[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`));
			if (st.kind === "closed") {
				const a = el("a", "day-item day-closed", st.closure.example ? T.closedEx : T.closedDojo);
				a.href = st.closure.url;
				panel.append(a);
			} else if (st.kind === "holiday") {
				const p = el("p", "day-note", `${T.noClass} `);
				p.append(content("span", "", st.period.label), document.createTextNode("."));
				panel.append(p);
			} else if (st.kind === "reduced") {
				// Only the parts that exist: an old session without time or text never shows « : . ».
				st.sessions.forEach((s) => {
					const time = String(s.time || "").trim().replace(/\.$/, "");
					const text = String(s.text || "").trim().replace(/\.$/, "");
					const p = el("p", "day-note", `${T.reduced}${time || text ? ": " : ""}${time}${time && text ? ". " : ""}`);
					if (text) p.append(content("span", "", text));
					p.append(document.createTextNode("."));
					panel.append(p);
				});
			} else if (st.kind === "open") {
				st.classes.forEach((c) => {
					const row = el("p", `day-class g-${c.group}`);
					row.append(el("span", "slot-time", `${c.start} ${T.to} ${c.end}`), el("span", "", c.who));
					panel.append(row);
				});
			} else if (!list.length) {
				panel.append(el("p", "day-note", T.noClassDay));
			}
			list.forEach((e) => {
				const a = el("a", `day-item t-${e.type}`);
				a.href = e.url;
				a.append(el("span", "event-type", TYPE_LABEL[e.type] + (e.example ? ` (${T.example.toLowerCase()})` : "")), content("strong", "", e.short));
				panel.append(a);
			});
			panel.hidden = false;
		}

		function draw() {
			title.textContent = `${MONTHS[cur.getMonth()]} ${cur.getFullYear()}`;
			weeks.replaceChildren();
			if (panel) panel.hidden = true;
			const first = new Date(cur.getFullYear(), cur.getMonth(), 1);
			const last = new Date(cur.getFullYear(), cur.getMonth() + 1, 0);
			const start = new Date(first);
			start.setDate(1 - ((first.getDay() + 6) % 7));
			const evs = visible().filter((e) => e.type !== "closure"); // closures are drawn on the days themselves
			let inMonth = 0;
			for (let w = new Date(start); w <= last; w.setDate(w.getDate() + 7)) {
				const week = el("div", "cal-week");
				const wStart = iso(w);
				const end = new Date(w);
				end.setDate(w.getDate() + 6);
				const wEnd = iso(end);
				for (let i = 0; i < 7; i++) {
					const d = new Date(w);
					d.setDate(w.getDate() + i);
					const key = iso(d);
					const has = evs.filter((e) => e.start <= key && e.end >= key);
					const st = status(key, d);
					const active = has.length || st.kind !== "none";
					const cell = el(active ? "button" : "div", `cal-day ${st.kind}${d.getMonth() !== cur.getMonth() ? " out" : ""}${key === iso(NOW) ? " today" : ""}${has.length ? " has" : ""}`);
					cell.dataset.date = key;
					cell.style.gridColumn = String(i + 1);
					cell.append(el("span", "cal-num", String(d.getDate())));
					if (st.kind === "open") {
						const dots = el("span", "cal-dots");
						dots.setAttribute("aria-hidden", "true");
						[...new Set(st.classes.map((c) => c.group))].forEach((g) => dots.append(el("i", `g-${g}`)));
						cell.append(dots);
					} else if (st.kind !== "none") {
						cell.append(el("span", "cal-state", st.kind === "closed" && st.closure.example ? T.closedExShort : { closed: T.closedShort, reduced: T.reducedShort, holiday: T.holiday }[st.kind]));
					}
					if (active) {
						cell.type = "button";
						const what = { open: `${st.classes?.length} ${T.classes}`, closed: st.closure?.example ? T.closedExLow : T.closedLow, reduced: T.reducedLow, holiday: T.holidayNo, none: "" }[st.kind];
						const names = has.map((e) => (L === CONTENT_LANG ? e.short : TYPE_LABEL[e.type]));
						cell.setAttribute("aria-label", `${d.getDate()} ${MONTHS[d.getMonth()]} : ${[what, ...names].filter(Boolean).join(", ")}`);
						cell.onclick = MINI ? () => { location.href = `${root.dataset.full}?jour=${key}`; } : () => showDay(key);
					}
					if (key === iso(NOW)) cell.setAttribute("aria-current", "date");
					week.append(cell);
				}
				let lane = 0;
				evs.filter((e) => e.start <= wEnd && e.end >= wStart).forEach((e) => {
					const s = e.start < wStart ? 0 : dayIndex(e.start, w);
					const en = e.end > wEnd ? 6 : dayIndex(e.end, w);
					const b = el("a", `cal-bar t-${e.type}${e.start < wStart ? " cont-l" : ""}${e.end > wEnd ? " cont-r" : ""}`);
					b.textContent = (e.example ? `${T.example}: ` : "") + (en - s >= 1 ? e.title : e.short);
					if (L !== CONTENT_LANG) b.lang = CONTENT_LANG;
					b.dataset.id = e.id;
					b.href = e.url;
					b.title = `${TYPE_LABEL[e.type]} : ${e.title}`;
					// In the preview and on small screens the bar is a thin decorative stripe (the day button names the event):
					// it is left out of the accessibility tree and the tab order instead of being a tiny target.
					if (MINI || matchMedia("(max-width: 640px)").matches) { b.setAttribute("aria-hidden", "true"); b.tabIndex = -1; }
					b.style.gridColumn = `${s + 1} / ${en + 2}`;
					b.style.gridRow = String(lane + 2);
					week.append(b);
					lane++;
					if (e.end >= iso(first) && e.start <= iso(last)) inMonth++;
				});
				weeks.append(week);
			}
			root.dataset.rows = String(weeks.children.length); // CSS tightens a six-row month so it still fits the first screen
			empty.replaceChildren();
			empty.hidden = inMonth > 0;
			const outside = SEASON.start && (iso(last) < SEASON.start || iso(first) > SEASON.end);
			if (outside) { empty.hidden = false; empty.append(el("p", "note", T.seasonOnly)); }
			const button = (label, fn) => { const b = el("button", "btn btn-soft", label); b.type = "button"; b.onclick = fn; empty.append(b); };
			if (!inMonth && agendaState.type === "all") {
				empty.append(document.createTextNode(T.noEventMonth));
				button(T.backToday, today.onclick);
			} else if (!inMonth) {
				// A filter is on: say what is missing, and offer the nearest month that has it, or all types.
				empty.append(document.createTextNode(`${T.none[agendaState.type] || ""} ${T.inMonth} ${MONTHS[cur.getMonth()]}. `));
				const after = evs.filter((e) => e.start > iso(last)).sort((a, b) => (a.start < b.start ? -1 : 1))[0];
				const before = evs.filter((e) => e.end < iso(first)).sort((a, b) => (a.end > b.end ? -1 : 1))[0];
				const target = after || before;
				if (target) {
					const d = new Date(target.start + "T12:00");
					button(`${after ? T.nextOne : T.latestOne} : ${MONTHS[d.getMonth()]} ${d.getFullYear()}`, () => go(new Date(d.getFullYear(), d.getMonth(), 1)));
				}
				button(T.allTypes, () => agendaState.reset?.());
			}
		}
		agendaState.listeners.push(draw);
		draw();
		if (asked) { showDay(asked); panel?.scrollIntoView({ block: "nearest" }); }
	});

	/* Agenda list filter (shares its state with the calendar). */
	document.querySelectorAll("[data-agenda-filter]").forEach((row) => {
		const side = row.closest(".agenda-side");
		if (!side) return;
		const items = [...side.querySelectorAll(".event")];
		const empty = side.querySelector(".events-empty");
		const set = (type) => {
			agendaState.type = type;
			row.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === type)));
			let n = 0;
			items.forEach((it) => { const ok = type === "all" || it.dataset.type === type; it.hidden = !ok; if (ok) n++; });
			if (empty) empty.hidden = n > 0;
			agendaState.listeners.forEach((f) => f());
		};
		row.addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) set(c.dataset.filter); });
		side.querySelector("[data-filter-reset]")?.addEventListener("click", () => set("all"));
		agendaState.reset = () => set("all");
	});

	/* Calendar subscription: webcal:// opens the calendar app with a "subscribe" prompt. */
	document.querySelectorAll("[data-webcal]").forEach((a) => {
		if (location.protocol.startsWith("http")) a.href = new URL(a.getAttribute("href"), location.href).href.replace(/^https?:/, "webcal:");
	});

	/* Share: WhatsApp, Facebook, copy, native share sheet. */
	document.querySelectorAll("[data-share]").forEach((box) => {
		const url = location.href.split("#")[0];
		const text = box.dataset.text || document.title;
		const done = box.querySelector(".share-done");
		const wa = box.querySelector("[data-share-wa]");
		const fb = box.querySelector("[data-share-fb]");
		if (wa) wa.href = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
		if (fb) fb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
		box.querySelector("[data-share-copy]")?.addEventListener("click", async () => {
			try { await navigator.clipboard.writeText(url); if (done) done.textContent = T.copied; } catch (e) { if (done) done.textContent = url; }
		});
		const native = box.querySelector("[data-share-native]");
		if (native && navigator.share) {
			native.hidden = false;
			native.addEventListener("click", () => navigator.share({ title: document.title, text, url }).catch(() => {}));
		}
	});

	/* Club feed: type filter kept in the address (?type=stage) so a shared link opens the same view; Back restores it. */
	document.querySelectorAll("[data-feed-filter]").forEach((row) => {
		const main = row.closest(".feed-main");
		if (!main) return;
		const items = [...main.querySelectorAll(".feed-item")];
		const empty = main.querySelector(".feed-empty");
		const valid = new Set([...row.querySelectorAll(".chip")].map((c) => c.dataset.filter));
		const read = () => { const t = new URLSearchParams(location.search).get("type"); return valid.has(t) ? t : "all"; };
		const apply = (type) => {
			row.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === type)));
			let n = 0;
			items.forEach((it) => { const ok = type === "all" || it.dataset.type === type; it.hidden = !ok; if (ok) n++; });
			if (empty) empty.hidden = n > 0;
		};
		const go = (type) => {
			const u = new URL(location.href);
			if (type === "all") u.searchParams.delete("type"); else u.searchParams.set("type", type);
			history.pushState({ type }, "", u);
			apply(type);
		};
		row.addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) go(c.dataset.filter); });
		main.querySelector("[data-filter-reset]")?.addEventListener("click", () => go("all"));
		addEventListener("popstate", () => apply(read()));
		apply(read());
	});

	/* FAQ: accent-insensitive search, categories, an answer opened from its link (#id), copy the answer link. */
	document.querySelectorAll("[data-faq]").forEach((root) => {
		const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
		const input = root.querySelector('input[type="search"]');
		const chips = root.querySelector(".chip-row");
		if (!input || !chips) return;
		const items = [...root.querySelectorAll(".qa")].map((d) => ({ d, text: fold(d.textContent), cat: d.dataset.category }));
		const count = root.querySelector(".faq-count");
		const empty = root.querySelector(".faq-empty");
		let cat = "";
		const apply = () => {
			const q = fold(input.value.trim());
			let n = 0;
			items.forEach((it) => {
				const ok = (!cat || it.cat === cat) && (!q || q.split(/\s+/).every((w) => it.text.includes(w)));
				it.d.hidden = !ok;
				if (ok) n++;
			});
			if (q) items.forEach((it) => { if (!it.d.hidden) it.d.open = n <= 3; });
			if (count) count.textContent = `${n} ${n > 1 ? T.questionsN : T.questions1}`;
			if (empty) {
				empty.hidden = n > 0;
				const p = empty.querySelector("p");
				if (!n && p) p.textContent = q ? T.noAnswer.replace("%s", input.value.trim()) : T.noCategory;
			}
		};
		input.addEventListener("input", apply);
		chips.addEventListener("click", (e) => {
			const c = e.target.closest(".chip");
			if (!c) return;
			cat = c.dataset.cat || "";
			chips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
			apply();
		});
		root.addEventListener("click", async (e) => {
			const b = e.target.closest("[data-copy-anchor]");
			if (!b) return;
			const url = location.href.split("#")[0] + "#" + b.dataset.copyAnchor;
			try { await navigator.clipboard.writeText(url); b.textContent = T.copied; } catch (err) { b.textContent = url; }
		});
		const openHash = () => {
			const d = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
			if (d && d.classList.contains("qa")) { d.hidden = false; d.open = true; d.scrollIntoView({ block: "center" }); }
		};
		addEventListener("hashchange", openHash);
		apply();
		openHash();
	});

	/* Lightbox shared by albums and articles: arrows, Escape, swipe, counter, caption; focus returns to the thumbnail. */
	(function lightbox() {
		const galleries = document.querySelectorAll("[data-gallery]");
		if (!galleries.length || typeof HTMLDialogElement === "undefined") return;
		const dlg = el("dialog", "lightbox");
		dlg.setAttribute("aria-label", T.photoViewer);
		const stage = el("div", "lb-stage");
		const img = el("img", "lb-img");
		const cap = el("p", "lb-cap");
		const count = el("span", "lb-count");
		const prev = el("button", "lb-btn lb-prev", "‹");
		const next = el("button", "lb-btn lb-next", "›");
		const close = el("button", "lb-btn lb-close", "×");
		prev.setAttribute("aria-label", T.prevPhoto);
		next.setAttribute("aria-label", T.nextPhoto);
		close.setAttribute("aria-label", T.close);
		[prev, next, close].forEach((b) => { b.type = "button"; });
		count.setAttribute("aria-live", "polite");
		stage.append(img);
		const bar = el("div", "lb-bar");
		bar.append(count, cap);
		dlg.append(stage, prev, next, close, bar);
		document.body.append(dlg);
		let links = [], idx = 0, opener = null;
		const show = (i) => {
			idx = (i + links.length) % links.length;
			const a = links[idx];
			const t = a.querySelector("img");
			img.src = a.getAttribute("href");
			img.alt = t ? t.alt : "";
			cap.textContent = t ? t.alt : "";
			count.textContent = `${idx + 1} / ${links.length}`;
		};
		const shut = () => { if (dlg.open) dlg.close(); };
		dlg.addEventListener("close", () => {
			document.documentElement.classList.remove("lb-open");
			opener?.focus();
		});
		prev.onclick = () => show(idx - 1);
		next.onclick = () => show(idx + 1);
		close.onclick = shut;
		dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === stage) shut(); });
		dlg.addEventListener("keydown", (e) => {
			if (e.key === "ArrowRight") { e.preventDefault(); show(idx + 1); }
			if (e.key === "ArrowLeft") { e.preventDefault(); show(idx - 1); }
		});
		let x0 = null;
		stage.addEventListener("touchstart", (e) => { x0 = e.changedTouches[0].clientX; }, { passive: true });
		stage.addEventListener("touchend", (e) => {
			if (x0 == null) return;
			const dx = e.changedTouches[0].clientX - x0;
			x0 = null;
			if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
		});
		galleries.forEach((g) => {
			g.addEventListener("click", (e) => {
				const a = e.target.closest("a[data-lightbox]");
				if (!a) return;
				e.preventDefault();
				links = [...g.querySelectorAll("a[data-lightbox]")];
				opener = a;
				document.documentElement.classList.add("lb-open");
				dlg.showModal();
				show(links.indexOf(a));
				close.focus();
			});
		});
	})();
})();
