import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ChevronRight, i as Menu, o as ChevronLeft, r as RotateCcw, s as Check, t as X } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D6ePMaG-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHAPTERS = [
	{
		id: "cover",
		label: "Начало",
		kicker: "Одно произведение"
	},
	{
		id: "who",
		label: "Кто она",
		kicker: "Художница"
	},
	{
		id: "family",
		label: "Семья",
		kicker: "Нажми на карточку"
	},
	{
		id: "work",
		label: "Картина",
		kicker: "1557 год"
	},
	{
		id: "hunt",
		label: "Детали",
		kicker: "Найди пять знаков"
	},
	{
		id: "voice",
		label: "Вазари",
		kicker: "Что сказали о ней"
	},
	{
		id: "quiz",
		label: "Проверка",
		kicker: "Пять вопросов"
	},
	{
		id: "end",
		label: "Итог",
		kicker: "Короткий вывод"
	}
];
var SISTERS = [
	{
		id: "sof",
		name: "Софонисба",
		role: "Старшая сестра",
		fact: "Самая известная художница в семье. Люсия училась рисовать у неё."
	},
	{
		id: "elena",
		name: "Елена",
		role: "Сестра",
		fact: "Тоже училась живописи. Потом ушла в монастырь."
	},
	{
		id: "minerva",
		name: "Минерва",
		role: "Сестра",
		fact: "Знала латынь и музыку. Её тоже рисовали на семейных картинах."
	},
	{
		id: "europa",
		name: "Европа",
		role: "Младшая сестра",
		fact: "Тоже брала кисть. Сёстры часто позировали друг другу."
	}
];
var SPOTS = [
	{
		id: "face",
		n: "1",
		x: 51,
		y: 27,
		title: "Живой взгляд",
		text: "Он смотрит прямо на нас. Одна бровь чуть выше другой. Лицо не застыло: кажется, врач сейчас заговорит."
	},
	{
		id: "fur",
		n: "2",
		x: 49,
		y: 46,
		title: "Мех и тёмная одежда",
		text: "На нём тяжёлый халат с меховым воротником. Так одевались состоятельные люди. Краски спокойные: серые, коричневые, тёмно-синие. Поэтому лицо — самое светлое место на картине."
	},
	{
		id: "books",
		n: "3",
		x: 12,
		y: 47,
		title: "Книги на столе",
		text: "Слева лежат книги. Художница не пишет слово «учёный». Она просто ставит книги рядом. Мы сами понимаем: этот человек много читал."
	},
	{
		id: "snake",
		n: "4",
		x: 57,
		y: 79,
		title: "Змея на палке",
		text: "В руке палка, вокруг неё змея. В старину так показывали: этот человек лечит людей. Есть и второй смысл. В гербе семьи Ангвиссола тоже змея. Тихий знак: картину написала дочь этой семьи."
	},
	{
		id: "sign",
		n: "5",
		x: 79,
		y: 70,
		title: "Подпись",
		text: "На подлокотнике кресла мелкие латинские буквы. Смысл такой: «Люсия Ангвиссола, дочь Амилькаре, молодая, сделала это». Это единственная её картина с полным именем. Она гордилась работой."
	}
];
var QUESTIONS = [
	{
		prompt: "Где жила Люсия Ангвиссола?",
		options: [
			"В Кремоне, в Италии",
			"В Париже",
			"В Москве"
		],
		answer: 0,
		why: "Она родилась и жила в итальянском городе Кремона."
	},
	{
		prompt: "Кто учил её рисовать?",
		options: [
			"Леонардо да Винчи",
			"Старшая сестра Софонисба",
			"Король Испании"
		],
		answer: 1,
		why: "Софонисба была известной художницей и учила младшую сестру."
	},
	{
		prompt: "Кто на картине 1557 года?",
		options: [
			"Король",
			"Врач Пьетро Манна",
			"Моряк"
		],
		answer: 1,
		why: "Это портрет врача из Кремоны. Его звали Пьетро Манна."
	},
	{
		prompt: "Зачем на палке нарисована змея?",
		options: [
			"Это домашнее животное",
			"Это знак врача",
			"Это украшение шляпы"
		],
		answer: 1,
		why: "Змея на палке — старый знак человека, который лечит. Ещё змея была в гербе семьи."
	},
	{
		prompt: "Где картина находится сейчас?",
		options: [
			"В Эрмитаже",
			"В доме семьи",
			"В музее Прадо, в Мадриде"
		],
		answer: 2,
		why: "Портрет хранится в музее Прадо. Размер холста — 96 на 76 см."
	}
];
var STORE = "lucia-presentation-v1";
var emptyQuiz = () => ({
	step: 0,
	picked: null,
	score: 0,
	done: false
});
function loadSave() {
	try {
		const raw = localStorage.getItem(STORE);
		if (!raw) return {
			found: [],
			flipped: [],
			best: null
		};
		const data = JSON.parse(raw);
		return {
			found: Array.isArray(data.found) ? data.found.filter((id) => typeof id === "string") : [],
			flipped: Array.isArray(data.flipped) ? data.flipped.filter((id) => typeof id === "string") : [],
			best: typeof data.best === "number" ? data.best : null
		};
	} catch {
		return {
			found: [],
			flipped: [],
			best: null
		};
	}
}
function Presentation() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [dir, setDir] = (0, import_react.useState)(1);
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [found, setFound] = (0, import_react.useState)([]);
	const [flipped, setFlipped] = (0, import_react.useState)([]);
	const [best, setBest] = (0, import_react.useState)(null);
	const [spot, setSpot] = (0, import_react.useState)(null);
	const [quiz, setQuiz] = (0, import_react.useState)(emptyQuiz);
	const [ready, setReady] = (0, import_react.useState)(false);
	const start = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const saved = loadSave();
		setFound(saved.found);
		setFlipped(saved.flipped);
		setBest(saved.best);
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const payload = {
			found,
			flipped,
			best
		};
		localStorage.setItem(STORE, JSON.stringify(payload));
	}, [
		ready,
		found,
		flipped,
		best
	]);
	const go = (0, import_react.useCallback)((next) => {
		setIndex((current) => {
			const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, next));
			setDir(clamped >= current ? 1 : -1);
			return clamped;
		});
		setMenu(false);
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const tag = event.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			if (event.key === "ArrowRight" || event.key === "PageDown") go(index + 1);
			if (event.key === "ArrowLeft" || event.key === "PageUp") go(index - 1);
			if (event.key === "Escape") setMenu(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [go, index]);
	const onPointerDown = (event) => {
		const target = event.target;
		start.current = {
			x: event.clientX,
			y: event.clientY,
			ignore: Boolean(target.closest("button, a, input"))
		};
	};
	const onPointerUp = (event) => {
		const origin = start.current;
		start.current = null;
		if (!origin || origin.ignore) return;
		const dx = event.clientX - origin.x;
		const dy = event.clientY - origin.y;
		if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
		go(index + (dx < 0 ? 1 : -1));
	};
	const chapter = CHAPTERS[index];
	const openSpot = SPOTS.find((item) => item.id === spot) ?? null;
	const choose = (option) => {
		setQuiz((current) => current.picked === null && !current.done ? {
			...current,
			picked: option
		} : current);
	};
	const advanceQuiz = () => {
		if (quiz.picked === null || quiz.done) return;
		const correct = quiz.picked === QUESTIONS[quiz.step].answer;
		const score = quiz.score + (correct ? 1 : 0);
		const step = quiz.step + 1;
		if (step >= QUESTIONS.length) {
			setBest((prev) => prev === null ? score : Math.max(prev, score));
			setQuiz({
				step,
				picked: null,
				score,
				done: true
			});
			return;
		}
		setQuiz({
			step,
			picked: null,
			score,
			done: false
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "stage",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "progress",
				style: { transform: `scaleX(${(index + 1) / CHAPTERS.length})` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn",
							type: "button",
							"aria-label": "Содержание",
							onClick: () => setMenu(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker hidden truncate sm:block",
							children: "Люсия Ангвиссола"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display truncate text-xl text-cream",
						children: chapter.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "kicker tabular-nums",
						children: [
							String(index + 1).padStart(2, "0"),
							" / ",
							String(CHAPTERS.length).padStart(2, "0")
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "slide-viewport",
				onPointerDown,
				onPointerUp,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: clsx("slide", dir > 0 ? "slide-next" : "slide-prev"),
					children: [
						chapter.id === "cover" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, { onStart: () => go(1) }),
						chapter.id === "who" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Who, {}),
						chapter.id === "family" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Family, {
							flipped,
							onFlip: (id) => setFlipped((current) => current.includes(id) ? current : [...current, id])
						}),
						chapter.id === "work" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, { onHunt: () => go(4) }),
						chapter.id === "hunt" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hunt, {
							found,
							openId: spot,
							openSpot,
							onOpen: (id) => {
								setSpot(id);
								setFound((current) => current.includes(id) ? current : [...current, id]);
							}
						}),
						chapter.id === "voice" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Voice, {}),
						chapter.id === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizView, {
							quiz,
							onChoose: choose,
							onNext: advanceQuiz,
							onRetry: () => setQuiz(emptyQuiz())
						}),
						chapter.id === "end" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(End, {
							found: found.length,
							flipped: flipped.length,
							best,
							onQuiz: () => go(6),
							onRestart: () => go(0)
						})
					]
				}, chapter.id)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "footbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "nav-btn",
						type: "button",
						"aria-label": "Назад",
						disabled: index === 0,
						onClick: () => go(index - 1),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 20 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex",
						role: "tablist",
						"aria-label": "Слайды",
						children: CHAPTERS.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dot",
							"aria-label": item.label,
							"aria-current": itemIndex === index,
							onClick: () => go(itemIndex),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
						}, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "nav-btn",
						type: "button",
						"aria-label": "Дальше",
						disabled: index === CHAPTERS.length - 1,
						onClick: () => go(index + 1),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
					})
				]
			}),
			menu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "menu-scrim",
				onClick: () => setMenu(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "menu-panel",
					"aria-label": "Содержание",
					onClick: (event) => event.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker !text-muted",
							children: "Содержание"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn on-paper",
							type: "button",
							"aria-label": "Закрыть",
							onClick: () => setMenu(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						})]
					}), CHAPTERS.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "chapter-link",
						"aria-current": itemIndex === index,
						onClick: () => go(itemIndex),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "display text-2xl tabular-nums text-wine",
							children: String(itemIndex + 1).padStart(2, "0")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "display text-3xl",
							children: item.label
						})]
					}, item.id))]
				})
			})
		]
	});
}
function Cover({ onStart }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise relative mx-auto grid min-h-full max-w-6xl items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "year-ghost top-2 right-2 lg:right-auto lg:left-0",
				"aria-hidden": true,
				children: "1557"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 max-w-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "Эпоха Возрождения · Италия"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "display hero-title mt-3",
						children: [
							"Люсия",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Ангвиссола"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display mt-4 text-2xl text-gold-soft italic sm:text-3xl",
						children: "Lucia Anguissola"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "body-copy mt-4 max-w-md",
						children: "Одна художница. Одна картина. Врач из её города — и знаки, которые она спрятала в портрете."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn-gold mt-6",
						type: "button",
						onClick: onStart,
						children: "Открыть рассказ"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "relative z-1 mx-auto w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/art/pietro.jpg",
					alt: "Портрет врача Пьетро Манны, Люсия Ангвиссола, 1557 год",
					className: "gold-frame cover-art mx-auto block w-auto"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "mt-3 text-center text-sm text-gold-soft",
					children: "«Портрет Пьетро Манны», 1557"
				})]
			})
		]
	});
}
function Who() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise mx-auto grid min-h-full max-w-6xl items-center gap-6 lg:grid-cols-[0.8fr_1.2fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "mx-auto w-full max-w-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/art/self.jpg",
				alt: "Автопортрет Люсии Ангвиссолы, около 1557 года",
				className: "gold-frame who-art mx-auto block w-auto"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
				className: "mt-3 text-center text-sm text-gold-soft",
				children: "Её автопортрет, около 1557. Милан. В руке книга."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Кто она"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-2 text-5xl sm:text-6xl",
				children: "Художница из Кремоны"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "body-copy mt-4 max-w-xl",
				children: "Люсия Ангвиссола жила в эпоху Возрождения. Она рисовала людей: лицо, одежду и характер. Прожила мало — около тридцати лет. Картин сохранилось совсем немного."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid gap-3 sm:grid-cols-2",
				children: [
					["Город", "Кремона, Италия"],
					["Годы", "около 1537 — 1565"],
					["Что писала", "Портреты людей"],
					["У кого училась", "У сестры Софонисбы"]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "paper px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker !text-muted",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display mt-1 text-3xl",
						children: value
					})]
				}, label))
			})
		] })]
	});
}
function Family({ flipped, onFlip }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise mx-auto flex min-h-full max-w-6xl flex-col justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Семья · нажми карточку"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-2 max-w-3xl text-5xl sm:text-6xl",
				children: "Пять сестёр, которым разрешили рисовать"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "body-copy mt-3 max-w-2xl",
				children: "Отец Люсии, Амилькаре, был дворянином. Он хотел, чтобы дочери учились искусству. В то время девочкам почти не давали быть художницами. В этой семье — давали."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: SISTERS.map((sister) => {
					const open = flipped.includes(sister.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "flip-card",
						"aria-pressed": open,
						onClick: () => onFlip(sister.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: clsx("flip-inner", open && "is-flipped"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flip-face front",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "display text-5xl text-gold-soft",
									children: sister.name.slice(0, 1)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "display block text-3xl",
									children: sister.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-gold-soft",
									children: sister.role
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flip-face back",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "kicker !text-muted",
									children: sister.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base leading-snug",
									children: sister.fact
								})]
							})]
						})
					}, sister.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-gold-soft",
				children: [
					"Открыто ",
					flipped.length,
					" из ",
					SISTERS.length,
					". Люсия — третья дочь в этой семье."
				]
			})
		]
	});
}
function Work({ onHunt }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise relative mx-auto grid min-h-full max-w-6xl items-center gap-6 lg:grid-cols-[0.85fr_1.15fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "year-ghost top-0 right-0",
				"aria-hidden": true,
				children: "1557"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
				className: "relative z-10 mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/art/pietro.jpg",
					alt: "Пьетро Манна сидит в кресле, в руке палка со змеёй",
					className: "gold-frame work-art mx-auto block w-auto"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "Одно произведение"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display mt-2 text-5xl sm:text-6xl",
						children: "Врач, который смотрит на нас"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "body-copy mt-3 max-w-xl",
						children: "Пьетро Манна сидит в кресле. Он лысый, с седой бородой. Это не король на парадном портрете. Это живой человек рядом с нами. Он умер в 1560 году — картина написана незадолго до этого."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-4 grid grid-cols-2 gap-x-4 gap-y-3",
						children: [
							["Название", "Портрет Пьетро Манны"],
							["Год", "1557"],
							["Чем написана", "Масло на холсте"],
							["Размер", "96 × 76 см"],
							["Где сейчас", "Музей Прадо, Мадрид"],
							["Кто на картине", "Врач из Кремоны"]
						].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "kicker",
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "display mt-1 text-2xl sm:text-3xl",
							children: value
						})] }, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn-gold mt-5",
						type: "button",
						onClick: onHunt,
						children: "Найти 5 деталей"
					})
				]
			})
		]
	});
}
function Hunt({ found, openId, openSpot, onOpen }) {
	const done = found.length === SPOTS.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto grid min-h-full max-w-6xl items-center gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative inline-block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/art/pietro.jpg",
					alt: "Портрет Пьетро Манны. Нажми на номера, чтобы узнать детали.",
					className: "gold-frame hunt-img block max-w-full"
				}), SPOTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: clsx("spot", found.includes(item.id) && "is-found", openId === item.id && "is-open"),
					style: {
						left: `${item.x}%`,
						top: `${item.y}%`
					},
					"aria-label": `${item.n}. ${item.title}`,
					"aria-pressed": openId === item.id,
					onClick: () => onOpen(item.id),
					children: found.includes(item.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }) : item.n
				}, item.id))]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "paper flex min-h-56 flex-col p-4",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "kicker !text-muted",
					children: [
						"Найдено ",
						found.length,
						" из ",
						SPOTS.length
					]
				}),
				openSpot ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display mt-2 text-4xl",
					children: openSpot.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "paper-ink mt-2 text-base leading-relaxed",
					children: openSpot.text
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display mt-2 text-4xl",
					children: "Нажми на номер"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "paper-ink mt-2 text-base leading-relaxed",
					children: "На картине пять точек. Каждая прячет простую мысль художницы."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid",
					children: SPOTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: clsx("list-spot", openId === item.id && "is-open"),
						onClick: () => onOpen(item.id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "display w-6 text-2xl text-gold",
								children: item.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1",
								children: item.title
							}),
							found.includes(item.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 16,
								"aria-label": "найдено"
							})
						]
					}, item.id))
				}),
				done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display mt-3 text-center text-2xl text-wine",
					children: "Все детали найдены"
				})
			]
		})]
	});
}
function Voice() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise mx-auto flex min-h-full max-w-3xl flex-col justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Джорджо Вазари"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-2 text-5xl sm:text-6xl",
				children: "Он увидел картины уже после её смерти"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
				className: "paper mt-5 px-5 py-6 sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display text-3xl leading-snug italic sm:text-4xl",
					children: "«Умерев, она оставила славу не меньше, чем сестра Софонисба. Её картины не менее красивы и ценны.»"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "paper-ink mt-4 text-sm",
					children: "Это простой смысл слов Вазари. Он писал книги о художниках."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "body-copy mt-5",
				children: "Отец показал ему работы Люсии. Вазари поставил молодую художницу рядом со знаменитой сестрой. Картин Люсии мало. Этот портрет — главная из них. По нему видно две вещи: она умела поймать характер человека и спрятать смысл в простой детали."
			})
		]
	});
}
function QuizView({ quiz, onChoose, onNext, onRetry }) {
	if (quiz.done) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise mx-auto flex min-h-full max-w-xl flex-col items-start justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Проверка"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "display mt-2 text-6xl",
				children: [
					quiz.score,
					" из ",
					QUESTIONS.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "body-copy mt-3",
				children: quiz.score === QUESTIONS.length ? "Всё верно. Ты смотрел внимательно." : quiz.score >= 3 ? "Хорошо. Если что-то забылось — вернись к деталям картины." : "Ничего страшного. Открой картину ещё раз и нажми на номера."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "btn-ghost mt-6",
				type: "button",
				onClick: onRetry,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 16 }), "Ещё раз"]
			})
		]
	});
	const question = QUESTIONS[quiz.step];
	const locked = quiz.picked !== null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto flex min-h-full max-w-xl flex-col justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "kicker",
				children: [
					"Вопрос ",
					quiz.step + 1,
					" из ",
					QUESTIONS.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-2 text-4xl sm:text-5xl",
				children: question.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid gap-2",
				children: question.options.map((option, optionIndex) => {
					const isRight = locked && optionIndex === question.answer;
					const isWrong = locked && optionIndex === quiz.picked && optionIndex !== question.answer;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: clsx("choice", isRight && "is-right", isWrong && "is-wrong"),
						disabled: locked,
						onClick: () => onChoose(optionIndex),
						children: option
					}, option);
				})
			}),
			locked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-gold-soft",
					children: question.why
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn-gold mt-4",
					type: "button",
					onClick: onNext,
					children: quiz.step === QUESTIONS.length - 1 ? "Узнать результат" : "Дальше"
				})]
			})
		]
	});
}
function End({ found, flipped, best, onQuiz, onRestart }) {
	const complete = found === SPOTS.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center text-center",
		children: [
			complete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "seal mb-4",
				children: "разобрано"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Итог"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-2 text-5xl sm:text-7xl",
				children: "Она сказала мало — и этого хватило"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "body-copy mt-4 max-w-xl",
				children: "Люсия Ангвиссола выбрала одного человека. Лысый врач. Мех. Книги. Змея на палке. Подпись молодой художницы. Портрет берегут уже больше четырёхсот лет."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap justify-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "paper stat",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "display text-4xl tabular-nums",
							children: [
								flipped,
								"/",
								SISTERS.length
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "paper-ink text-sm",
							children: "сестёр открыто"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "paper stat",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "display text-4xl tabular-nums",
							children: [
								found,
								"/",
								SPOTS.length
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "paper-ink text-sm",
							children: "деталей найдено"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "paper stat",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "display text-4xl tabular-nums",
							children: best === null ? "—" : `${best}/${QUESTIONS.length}`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "paper-ink text-sm",
							children: "лучший счёт"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "display mt-8 text-4xl",
				children: "Спасибо за внимание"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap justify-center gap-3",
				children: [best === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn-gold",
					type: "button",
					onClick: onQuiz,
					children: "Пройти проверку"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn-ghost",
					type: "button",
					onClick: onRestart,
					children: "Сначала"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-md text-xs leading-relaxed text-muted",
				children: "Факты: музей Прадо, Мадрид; Джорджо Вазари о картинах Люсии. Картины — общественное достояние."
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, {});
}
//#endregion
export { Home as component };
