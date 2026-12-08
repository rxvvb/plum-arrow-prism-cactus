import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react"
import { Check, ChevronLeft, ChevronRight, Menu, RotateCcw, X } from "lucide-react"
import clsx from "clsx"
import { CHAPTERS, QUESTIONS, SISTERS, SPOTS } from "./content"

const STORE = "lucia-presentation-v1"

type Save = {
  found: string[]
  flipped: string[]
  best: number | null
}

type Quiz = {
  step: number
  picked: number | null
  score: number
  done: boolean
}

const emptyQuiz = (): Quiz => ({ step: 0, picked: null, score: 0, done: false })

function loadSave(): Save {
  try {
    const raw = localStorage.getItem(STORE)
    if (!raw) return { found: [], flipped: [], best: null }
    const data = JSON.parse(raw) as Partial<Save>
    return {
      found: Array.isArray(data.found) ? data.found.filter((id) => typeof id === "string") : [],
      flipped: Array.isArray(data.flipped) ? data.flipped.filter((id) => typeof id === "string") : [],
      best: typeof data.best === "number" ? data.best : null,
    }
  } catch {
    return { found: [], flipped: [], best: null }
  }
}

export function Presentation() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState<1 | -1>(1)
  const [menu, setMenu] = useState(false)
  const [found, setFound] = useState<string[]>([])
  const [flipped, setFlipped] = useState<string[]>([])
  const [best, setBest] = useState<number | null>(null)
  const [spot, setSpot] = useState<string | null>(null)
  const [quiz, setQuiz] = useState<Quiz>(emptyQuiz)
  const [ready, setReady] = useState(false)
  const start = useRef<{ x: number; y: number; ignore: boolean } | null>(null)

  useEffect(() => {
    const saved = loadSave()
    setFound(saved.found)
    setFlipped(saved.flipped)
    setBest(saved.best)
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    const payload: Save = { found, flipped, best }
    localStorage.setItem(STORE, JSON.stringify(payload))
  }, [ready, found, flipped, best])

  const go = useCallback((next: number) => {
    setIndex((current) => {
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, next))
      setDir(clamped >= current ? 1 : -1)
      return clamped
    })
    setMenu(false)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA") return
      if (event.key === "ArrowRight" || event.key === "PageDown") go(index + 1)
      if (event.key === "ArrowLeft" || event.key === "PageUp") go(index - 1)
      if (event.key === "Escape") setMenu(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go, index])

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    const target = event.target as HTMLElement
    start.current = {
      x: event.clientX,
      y: event.clientY,
      ignore: Boolean(target.closest("button, a, input")),
    }
  }

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const origin = start.current
    start.current = null
    if (!origin || origin.ignore) return
    const dx = event.clientX - origin.x
    const dy = event.clientY - origin.y
    if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.25) return
    go(index + (dx < 0 ? 1 : -1))
  }

  const chapter = CHAPTERS[index]
  const openSpot = SPOTS.find((item) => item.id === spot) ?? null

  const choose = (option: number) => {
    setQuiz((current) => (current.picked === null && !current.done ? { ...current, picked: option } : current))
  }

  const advanceQuiz = () => {
    if (quiz.picked === null || quiz.done) return
    const correct = quiz.picked === QUESTIONS[quiz.step].answer
    const score = quiz.score + (correct ? 1 : 0)
    const step = quiz.step + 1
    if (step >= QUESTIONS.length) {
      setBest((prev) => (prev === null ? score : Math.max(prev, score)))
      setQuiz({ step, picked: null, score, done: true })
      return
    }
    setQuiz({ step, picked: null, score, done: false })
  }

  return (
    <div className="stage">
      <div
        className="progress"
        style={{ transform: `scaleX(${(index + 1) / CHAPTERS.length})` }}
      />
      <header className="topbar">
        <div className="flex min-w-0 items-center gap-2">
          <button className="icon-btn" type="button" aria-label="Содержание" onClick={() => setMenu(true)}>
            <Menu size={18} />
          </button>
          <p className="kicker hidden truncate sm:block">Люсия Ангвиссола</p>
        </div>
        <p className="display truncate text-xl text-cream">{chapter.label}</p>
        <p className="kicker tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
        </p>
      </header>

      <main
        className="slide-viewport"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div key={chapter.id} className={clsx("slide", dir > 0 ? "slide-next" : "slide-prev")}>
          {chapter.id === "cover" && <Cover onStart={() => go(1)} />}
          {chapter.id === "who" && <Who />}
          {chapter.id === "family" && (
            <Family
              seen={flipped}
              onFlip={(id) =>
                setFlipped((current) => (current.includes(id) ? current : [...current, id]))
              }
            />
          )}
          {chapter.id === "work" && <Work onHunt={() => go(4)} />}
          {chapter.id === "hunt" && (
            <Hunt
              found={found}
              openId={spot}
              openSpot={openSpot}
              onOpen={(id) => {
                setSpot(id)
                setFound((current) => (current.includes(id) ? current : [...current, id]))
              }}
            />
          )}
          {chapter.id === "voice" && <Voice />}
          {chapter.id === "quiz" && (
            <QuizView
              quiz={quiz}
              onChoose={choose}
              onNext={advanceQuiz}
              onRetry={() => setQuiz(emptyQuiz())}
            />
          )}
          {chapter.id === "end" && (
            <End
              found={found.length}
              flipped={flipped.length}
              best={best}
              onQuiz={() => go(6)}
              onRestart={() => go(0)}
            />
          )}
        </div>
      </main>

      <footer className="footbar">
        <button className="nav-btn" type="button" aria-label="Назад" disabled={index === 0} onClick={() => go(index - 1)}>
          <ChevronLeft size={20} />
        </button>
        <div className="flex" role="tablist" aria-label="Слайды">
          {CHAPTERS.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              className="dot"
              aria-label={item.label}
              aria-current={itemIndex === index}
              onClick={() => go(itemIndex)}
            >
              <i />
            </button>
          ))}
        </div>
        <button
          className="nav-btn"
          type="button"
          aria-label="Дальше"
          disabled={index === CHAPTERS.length - 1}
          onClick={() => go(index + 1)}
        >
          <ChevronRight size={20} />
        </button>
      </footer>

      {menu && (
        <div className="menu-scrim" onClick={() => setMenu(false)}>
          <nav className="menu-panel" aria-label="Содержание" onClick={(event) => event.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <p className="kicker !text-muted">Содержание</p>
              <button className="icon-btn on-paper" type="button" aria-label="Закрыть" onClick={() => setMenu(false)}>
                <X size={18} />
              </button>
            </div>
            {CHAPTERS.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                className="chapter-link"
                aria-current={itemIndex === index}
                onClick={() => go(itemIndex)}
              >
                <span className="display text-2xl tabular-nums text-wine">
                  {String(itemIndex + 1).padStart(2, "0")}
                </span>
                <span className="display text-3xl">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </div>
  )
}

function Cover({ onStart }: { onStart: () => void }) {
  return (
    <section className="rise relative mx-auto grid min-h-full max-w-6xl items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <p className="year-ghost top-2 right-2 lg:right-auto lg:left-0" aria-hidden>
        1557
      </p>
      <div className="relative z-10 max-w-xl">
        <p className="kicker">Эпоха Возрождения · Италия</p>
        <h1 className="display hero-title mt-3">
          Люсия
          <br />
          Ангвиссола
        </h1>
        <p className="display mt-4 text-2xl text-gold-soft italic sm:text-3xl">Lucia Anguissola</p>
        <p className="body-copy mt-4 max-w-md">
          Одна художница. Одна картина. Врач из её города — и знаки, которые она спрятала в портрете.
        </p>
        <button className="btn-gold mt-6" type="button" onClick={onStart}>
          Открыть рассказ
        </button>
      </div>
      <figure className="relative z-1 mx-auto w-full max-w-sm">
        <img
          src="/art/pietro.jpg"
          alt="Портрет врача Пьетро Манны, Люсия Ангвиссола, 1557 год"
          className="gold-frame cover-art mx-auto block w-auto"
        />
        <figcaption className="mt-3 text-center text-sm text-gold-soft">
          «Портрет Пьетро Манны», 1557
        </figcaption>
      </figure>
    </section>
  )
}

function Who() {
  const facts = [
    ["Город", "Кремона, Италия"],
    ["Годы", "около 1537 — 1565"],
    ["Что писала", "Портреты людей"],
    ["У кого училась", "У сестры Софонисбы"],
  ]
  return (
    <section className="rise mx-auto grid min-h-full max-w-6xl items-center gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <figure className="mx-auto w-full max-w-xs">
        <img
          src="/art/self.jpg"
          alt="Автопортрет Люсии Ангвиссолы, около 1557 года"
          className="gold-frame who-art mx-auto block w-auto"
        />
        <figcaption className="mt-3 text-center text-sm text-gold-soft">
          Её автопортрет, около 1557. Милан. В руке книга.
        </figcaption>
      </figure>
      <div>
        <p className="kicker">Кто она</p>
        <h2 className="display mt-2 text-5xl sm:text-6xl">Художница из Кремоны</h2>
        <p className="body-copy mt-4 max-w-xl">
          Люсия Ангвиссола жила в эпоху Возрождения. Она рисовала людей: лицо, одежду и характер.
          Прожила мало — около тридцати лет. Картин сохранилось совсем немного.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="paper px-4 py-3">
              <p className="kicker !text-muted">{label}</p>
              <p className="display mt-1 text-3xl">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Family({ seen, onFlip }: { seen: string[]; onFlip: (id: string) => void }) {
  const [openId, setOpenId] = useState<string | null>(null)
  return (
    <section className="rise mx-auto flex min-h-full max-w-6xl flex-col justify-center">
      <p className="kicker">Семья · нажми карточку</p>
      <h2 className="display mt-2 max-w-3xl text-5xl sm:text-6xl">Сёстрам разрешили рисовать</h2>
      <p className="body-copy mt-3 max-w-2xl">
        Отец Люсии, Амилькаре, был дворянином. Он хотел, чтобы дочери учились искусству.
        В то время девочкам почти не давали быть художницами. В этой семье — давали.
      </p>
      <div className="card-grid mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SISTERS.map((sister) => {
          const open = openId === sister.id
          return (
            <button
              key={sister.id}
              type="button"
              className={clsx("sister-card", open && "is-open")}
              aria-pressed={open}
              onClick={() => {
                onFlip(sister.id)
                setOpenId(open ? null : sister.id)
              }}
            >
              <span className="sister-face front">
                <span className="display text-5xl text-gold-soft">{sister.name.slice(0, 1)}</span>
                <span>
                  <span className="display block text-3xl">{sister.name}</span>
                  <span className="mt-1 block text-sm text-gold-soft">{sister.role}</span>
                </span>
              </span>
              <span className="sister-face back">
                <span className="kicker">{sister.name}</span>
                <span className="text-base leading-snug">{sister.fact}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-4 text-sm text-gold-soft">
        Открыто {seen.length} из {SISTERS.length}. Люсия — третья дочь в этой семье.
      </p>
    </section>
  )
}

function Work({ onHunt }: { onHunt: () => void }) {
  const facts = [
    ["Название", "Портрет Пьетро Манны"],
    ["Год", "1557"],
    ["Чем написана", "Масло на холсте"],
    ["Размер", "96 × 76 см"],
    ["Где сейчас", "Музей Прадо, Мадрид"],
    ["Кто на картине", "Врач из Кремоны"],
  ]
  return (
    <section className="rise relative mx-auto grid min-h-full max-w-6xl items-center gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <p className="year-ghost top-0 right-0" aria-hidden>
        1557
      </p>
      <figure className="relative z-10 mx-auto">
        <img
          src="/art/pietro.jpg"
          alt="Пьетро Манна сидит в кресле, в руке палка со змеёй"
          className="gold-frame work-art mx-auto block w-auto"
        />
      </figure>
      <div className="relative z-10">
        <p className="kicker">Одно произведение</p>
        <h2 className="display mt-2 text-5xl sm:text-6xl">Врач, который смотрит на нас</h2>
        <p className="body-copy mt-3 max-w-xl">
          Пьетро Манна сидит в кресле. Он лысый, с седой бородой. Это не король на парадном портрете.
          Это живой человек рядом с нами. Он умер в 1560 году — картина написана незадолго до этого.
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="kicker">{label}</dt>
              <dd className="display mt-1 text-2xl sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
        <button className="btn-gold mt-5" type="button" onClick={onHunt}>
          Найти 5 деталей
        </button>
      </div>
    </section>
  )
}

function Hunt({
  found,
  openId,
  openSpot,
  onOpen,
}: {
  found: string[]
  openId: string | null
  openSpot: (typeof SPOTS)[number] | null
  onOpen: (id: string) => void
}) {
  const done = found.length === SPOTS.length
  return (
    <section className="hunt-layout mx-auto grid min-h-full max-w-6xl gap-4">
      <div className="flex justify-center">
        <div className="relative inline-block">
          <img
            src="/art/pietro.jpg"
            alt="Портрет Пьетро Манны. Нажми на номера, чтобы узнать детали."
            className="gold-frame hunt-img block max-w-full"
          />
          {SPOTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={clsx("spot", found.includes(item.id) && "is-found", openId === item.id && "is-open")}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              aria-label={`${item.n}. ${item.title}`}
              aria-pressed={openId === item.id}
              onClick={() => onOpen(item.id)}
            >
              {found.includes(item.id) ? <Check size={14} /> : item.n}
            </button>
          ))}
        </div>
      </div>
      <aside className="paper flex min-h-56 flex-col p-4" aria-live="polite">
        <p className="kicker !text-muted">
          Найдено {found.length} из {SPOTS.length}
        </p>
        {openSpot ? (
          <>
            <h2 className="display mt-2 text-4xl">{openSpot.title}</h2>
            <p className="paper-ink mt-2 text-base leading-relaxed">{openSpot.text}</p>
          </>
        ) : (
          <>
            <h2 className="display mt-2 text-4xl">Нажми на номер</h2>
            <p className="paper-ink mt-2 text-base leading-relaxed">
              На картине пять точек. Каждая прячет простую мысль художницы.
            </p>
          </>
        )}
        <div className="mt-3 grid">
          {SPOTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={clsx("list-spot", openId === item.id && "is-open")}
              onClick={() => onOpen(item.id)}
            >
              <span className="display w-6 text-2xl text-gold">{item.n}</span>
              <span className="flex-1">{item.title}</span>
              {found.includes(item.id) && <Check size={16} aria-label="найдено" />}
            </button>
          ))}
        </div>
        {done && <p className="display mt-3 text-center text-2xl text-wine">Все детали найдены</p>}
      </aside>
    </section>
  )
}

function Voice() {
  return (
    <section className="rise mx-auto flex min-h-full max-w-3xl flex-col justify-center">
      <p className="kicker">Джорджо Вазари</p>
      <h2 className="display mt-2 text-5xl sm:text-6xl">Он увидел картины уже после её смерти</h2>
      <blockquote className="paper mt-5 px-5 py-6 sm:px-8">
        <p className="display text-3xl leading-snug italic sm:text-4xl">
          «Умерев, она оставила славу не меньше, чем сестра Софонисба. Её картины не менее красивы и ценны.»
        </p>
        <p className="paper-ink mt-4 text-sm">Это простой смысл слов Вазари. Он писал книги о художниках.</p>
      </blockquote>
      <p className="body-copy mt-5">
        Отец показал ему работы Люсии. Вазари поставил молодую художницу рядом со знаменитой сестрой.
        Картин Люсии мало. Этот портрет — главная из них. По нему видно две вещи: она умела поймать характер
        человека и спрятать смысл в простой детали.
      </p>
    </section>
  )
}

function QuizView({
  quiz,
  onChoose,
  onNext,
  onRetry,
}: {
  quiz: Quiz
  onChoose: (option: number) => void
  onNext: () => void
  onRetry: () => void
}) {
  if (quiz.done) {
    return (
      <section className="rise mx-auto flex min-h-full max-w-xl flex-col items-start justify-center">
        <p className="kicker">Проверка</p>
        <h2 className="display mt-2 text-6xl">
          {quiz.score} из {QUESTIONS.length}
        </h2>
        <p className="body-copy mt-3">
          {quiz.score === QUESTIONS.length
            ? "Всё верно. Ты смотрел внимательно."
            : quiz.score >= 3
              ? "Хорошо. Если что-то забылось — вернись к деталям картины."
              : "Ничего страшного. Открой картину ещё раз и нажми на номера."}
        </p>
        <button className="btn-ghost mt-6" type="button" onClick={onRetry}>
          <RotateCcw size={16} />
          Ещё раз
        </button>
      </section>
    )
  }

  const question = QUESTIONS[quiz.step]
  const locked = quiz.picked !== null
  return (
    <section className="mx-auto flex min-h-full max-w-xl flex-col justify-center">
      <p className="kicker">
        Вопрос {quiz.step + 1} из {QUESTIONS.length}
      </p>
      <h2 className="display mt-2 text-4xl sm:text-5xl">{question.prompt}</h2>
      <div className="mt-5 grid gap-2">
        {question.options.map((option, optionIndex) => {
          const isRight = locked && optionIndex === question.answer
          const isWrong = locked && optionIndex === quiz.picked && optionIndex !== question.answer
          return (
            <button
              key={option}
              type="button"
              className={clsx("choice", isRight && "is-right", isWrong && "is-wrong")}
              disabled={locked}
              onClick={() => onChoose(optionIndex)}
            >
              {option}
            </button>
          )
        })}
      </div>
      {locked && (
        <div className="mt-4">
          <p className="text-gold-soft">{question.why}</p>
          <button className="btn-gold mt-4" type="button" onClick={onNext}>
            {quiz.step === QUESTIONS.length - 1 ? "Узнать результат" : "Дальше"}
          </button>
        </div>
      )}
    </section>
  )
}

function End({
  found,
  flipped,
  best,
  onQuiz,
  onRestart,
}: {
  found: number
  flipped: number
  best: number | null
  onQuiz: () => void
  onRestart: () => void
}) {
  const complete = found === SPOTS.length
  return (
    <section className="rise mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center text-center">
      {complete && <div className="seal mb-4">разобрано</div>}
      <p className="kicker">Итог</p>
      <h2 className="display mt-2 text-5xl sm:text-7xl">Она сказала мало — и этого хватило</h2>
      <p className="body-copy mt-4 max-w-xl">
        Люсия Ангвиссола выбрала одного человека. Лысый врач. Мех. Книги. Змея на палке.
        Подпись молодой художницы. Портрет берегут уже больше четырёхсот лет.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <div className="paper stat">
          <p className="display text-4xl tabular-nums">
            {flipped}/{SISTERS.length}
          </p>
          <p className="paper-ink text-sm">сестёр открыто</p>
        </div>
        <div className="paper stat">
          <p className="display text-4xl tabular-nums">
            {found}/{SPOTS.length}
          </p>
          <p className="paper-ink text-sm">деталей найдено</p>
        </div>
        <div className="paper stat">
          <p className="display text-4xl tabular-nums">{best === null ? "—" : `${best}/${QUESTIONS.length}`}</p>
          <p className="paper-ink text-sm">лучший счёт</p>
        </div>
      </div>
      <p className="display mt-8 text-4xl">Спасибо за внимание</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {best === null && (
          <button className="btn-gold" type="button" onClick={onQuiz}>
            Пройти проверку
          </button>
        )}
        <button className="btn-ghost" type="button" onClick={onRestart}>
          Сначала
        </button>
      </div>
      <p className="mt-6 max-w-md text-xs leading-relaxed text-muted">
        Факты: музей Прадо, Мадрид; Джорджо Вазари о картинах Люсии. Картины — общественное достояние.
      </p>
    </section>
  )
}
