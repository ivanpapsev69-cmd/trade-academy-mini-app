
import { useMemo, useState } from "react";
import {
  BookOpen,
  Brain,
  ChartNoAxesCombined,
  ChevronRight,
  CircleUserRound,
  GraduationCap,
  House,
  Landmark,
  Bitcoin,
  CandlestickChart,
  Check,
  Clock3,
  ShieldCheck,
  TrendingUp
} from "lucide-react";

type Lesson = {
  title: string;
  subtitle: string;
  duration: string;
  body: string[];
};

const lessons: Lesson[] = [
  {
    title: "Что такое трейдинг?",
    subtitle: "Основы финансовых рынков",
    duration: "8 мин",
    body: [
      "Трейдинг — покупка и продажа финансовых активов с целью получить результат от изменения их цены. При этом прибыль не гарантирована: цена может двигаться и против позиции.",
      "К основным рынкам относятся криптовалюты, валютный рынок Forex и фондовый рынок, где торгуются акции и другие инструменты.",
      "Начинайте с обучения и демо-счёта. Не используйте деньги, потерю которых не можете себе позволить."
    ]
  },
  {
    title: "Как работают биржи?",
    subtitle: "Биржи, брокеры и ордера",
    duration: "12 мин",
    body: [
      "Биржа — организованная площадка, где встречаются заявки покупателей и продавцов. Брокер предоставляет доступ к рынку.",
      "Рыночный ордер стремится исполниться по лучшей доступной цене. Лимитный ордер задаёт цену, по которой вы готовы купить или продать.",
      "Спред — разница между лучшими ценами покупки и продажи. Также учитывайте комиссии и возможное проскальзывание."
    ]
  },
  {
    title: "Японские свечи",
    subtitle: "Читаем графики",
    duration: "15 мин",
    body: [
      "Свеча отображает четыре значения за выбранный период: открытие, закрытие, максимум и минимум.",
      "Тело показывает диапазон между открытием и закрытием, а тени — крайние значения цены за период.",
      "Одна свеча сама по себе не предсказывает будущее. Анализируйте контекст, таймфрейм и риск."
    ]
  },
  {
    title: "Поддержка и сопротивление",
    subtitle: "Ценовые области на графике",
    duration: "18 мин",
    body: [
      "Поддержка — область, где ранее появлялся заметный спрос. Сопротивление — область, где усиливалось предложение.",
      "Это зоны, а не точные линии и не гарантированные точки разворота. Цена может пробить уровень или вернуться к нему."
    ]
  },
  {
    title: "Управление рисками",
    subtitle: "Размер позиции и стоп-лосс",
    duration: "14 мин",
    body: [
      "До сделки определите, при каком сценарии ваша идея перестаёт быть актуальной и какой убыток допустим.",
      "Стоп-лосс помогает ограничить риск, но при гэпах и низкой ликвидности исполнение может отличаться от заданной цены.",
      "Размер позиции рассчитывайте исходя из заранее допустимого убытка и расстояния до стоп-лосса. Не концентрируйте капитал в одной сделке.",
      "Кредитное плечо увеличивает размер позиции относительно собственных средств и усиливает как прибыль, так и убыток. Оно может привести к быстрой потере средств или ликвидации. Не используйте его, пока не понимаете маржу, комиссии и условия ликвидации."
    ]
  },
  {
    title: "Как выбрать брокера?",
    subtitle: "Надёжность, комиссии и вывод средств",
    duration: "7 мин",
    body: [
      "Перед регистрацией проверьте юридическое лицо брокера и наличие лицензии у соответствующего финансового регулятора. Проверяйте сведения на официальном сайте регулятора, а не только на сайте компании.",
      "Сравните спреды, комиссии, свопы, условия пополнения и вывода средств. Изучите правила хранения клиентских денег и доступность поддержки.",
      "Не переводите деньги частным лицам и не доверяйте обещаниям гарантированной доходности. Наличие лицензии само по себе не означает отсутствие рыночного риска."
    ]
  },
  {
    title: "Демо-счёт или реальные деньги?",
    subtitle: "Безопасное знакомство с платформой",
    duration: "6 мин",
    body: [
      "Демо-счёт позволяет освоить интерфейс, типы ордеров и механику сделок без риска потерять реальные деньги.",
      "Демо-торговля не полностью повторяет реальные условия: могут отличаться эмоции, ликвидность, проскальзывание и исполнение ордеров.",
      "Не торопитесь переходить на реальные средства. Сначала потренируйтесь следовать торговому плану и вести журнал сделок. Торговать на реальные деньги необязательно."
    ]
  },
  {
    title: "Стили торговли",
    subtitle: "Скальпинг, дейтрейдинг и свинг",
    duration: "8 мин",
    body: [
      "Скальпинг — частые короткие сделки. Он требует высокой концентрации, а комиссии и спреды могут существенно влиять на результат.",
      "Дейтрейдинг — открытие и закрытие позиции в течение одного торгового дня. Свинг-трейдинг предполагает удержание позиции несколько дней или недель.",
      "Выбирайте подход с учётом времени, опыта и способности переносить риск. Ни один стиль не гарантирует прибыль."
    ]
  },
  {
    title: "Как построить торговую стратегию?",
    subtitle: "Правила входа, выхода и проверки",
    duration: "10 мин",
    body: [
      "Стратегия — заранее определённые правила анализа рынка, входа в сделку, выхода и управления риском.",
      "Запишите условия, при которых появляется сигнал, где идея перестаёт быть актуальной и как рассчитывается размер позиции.",
      "Проверяйте стратегию на исторических данных и демо-счёте, учитывая комиссии и проскальзывание. Несколько удачных сделок не доказывают её эффективность."
    ]
  },
  {
    title: "Паттерны и уровни",
    subtitle: "Как читать структуру графика",
    duration: "9 мин",
    body: [
      "Поддержка и сопротивление — ценовые области, где ранее менялся баланс спроса и предложения. Это зоны, а не точные линии.",
      "Графический паттерн — форма движения цены, которая помогает сформулировать торговую гипотезу. Он не предсказывает рынок наверняка.",
      "Оценивайте паттерн в контексте тренда, таймфрейма и объёма. До сделки определите сценарий отмены идеи и допустимый убыток."
    ]
  },
  {
    title: "Пробой уровня и ретест",
    subtitle: "Ждём подтверждения, не гонимся за ценой",
    duration: "12 мин",
    body: [
      "Пробой — движение цены за пределы ранее отмеченной области поддержки или сопротивления. Один прокол тенью ещё не всегда означает устойчивый пробой.",
      "Ретест — возвращение цены к пробитой области. Трейдеры наблюдают, удержится ли зона с другой стороны, но ретест не гарантирует продолжения движения.",
      "Заранее определите условия подтверждения и отмены сценария. Не входите только из-за большой свечи и не увеличивайте убыточную позицию автоматически."
    ]
  }
];

const quiz = [
  {
    q: "Что показывает японская свеча?",
    a: [
      "Только цену закрытия",
      "Открытие, закрытие, максимум и минимум",
      "Объём всех сделок за день"
    ],
    correct: 1,
    why: "Свеча показывает четыре ценовых значения за выбранный интервал: открытие, закрытие, максимум и минимум."
  },
  {
    q: "Для чего обычно используют стоп-лосс?",
    a: [
      "Чтобы гарантировать прибыль",
      "Чтобы ограничить потенциальный убыток",
      "Чтобы отменить комиссию"
    ],
    correct: 1,
    why: "Стоп-лосс предназначен для ограничения потенциального убытка, но не гарантирует исполнение ровно по заданной цене."
  }
];

export default function App() {
  const [tab, setTab] = useState("home");
  const [activeLesson, setActiveLesson] = useState(0);

  const [completed, setCompleted] = useState<number[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("ta-completed") || "[]"
      ) as number[];
    } catch {
      return [];
    }
  });

  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);

  const progress = Math.round(
    completed.length / lessons.length * 100
  );

  const firstName =
    window.Telegram?.WebApp?.initDataUnsafe?.user?.first_name;

  const greeting = useMemo(
    () => firstName
      ? `Привет, ${firstName}!`
      : "Добро пожаловать!",
    [firstName]
  );

  function completeLesson(index: number) {
    const next = [...new Set([...completed, index])];

    setCompleted(next);

    localStorage.setItem(
      "ta-completed",
      JSON.stringify(next)
    );

    setTab("courses");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">
          <ChartNoAxesCombined size={23} />
        </div>

        <div className="brand">
          <strong>TRADE ACADEMY</strong>
          <span>Школа трейдинга</span>
        </div>

        <span className="free-pill">FREE</span>
      </header>

      {tab === "home" && (
        <section className="screen">
          <p className="eyebrow">
            ТВОЯ ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА
          </p>

          <h1>
            {greeting}
            <br />
            Начни путь в трейдинге
          </h1>

          <p className="muted">
            Изучай рынки, осваивай анализ и развивай
            торговое мышление — с нуля и в своём темпе.
          </p>

          <div className="progress-card">
            <div className="card-heading">
              <strong>Мой прогресс</strong>
              <GraduationCap />
            </div>

            <div className="progress-number">
              {progress}<small>%</small>
            </div>

            <div className="progress-track">
              <div style={{ width: `${progress}%` }} />
            </div>

            <span className="muted tiny">
              {completed.length} из {lessons.length} уроков завершено
            </span>
          </div>

          <h2>Продолжить обучение</h2>

          <button
            className="featured-lesson"
            onClick={() => {
              setActiveLesson(
                completed.length
                  ? Math.min(completed.length, lessons.length - 1)
                  : 0
              );
              setTab("lesson");
            }}
          >
            <span className="tag">ПЕРВЫЙ МОДУЛЬ</span>
            <strong>Основы трейдинга</strong>
            <span className="muted">
              Урок 1. Что такое трейдинг?
            </span>
            <span className="button-line">
              Начать обучение <ChevronRight size={17} />
            </span>
          </button>

          <h2>Направления обучения</h2>

          <div className="market-grid">
            <Market
              icon={<Bitcoin />}
              title="Криптовалюты"
              desc="BTC, ETH и другие"
            />

            <Market
              icon={<TrendingUp />}
              title="Forex"
              desc="Валютные рынки"
            />

            <Market
              icon={<Landmark />}
              title="Акции"
              desc="Фондовый рынок"
            />

            <Market
              icon={<CandlestickChart />}
              title="Аналитика"
              desc="Графики и стратегии"
            />
          </div>

          <div className="notice">
            <ShieldCheck size={18} />
            <span>
              Обучение носит образовательный характер и
              не является индивидуальной инвестиционной рекомендацией.
            </span>
          </div>
        </section>
      )}

      {tab === "courses" && (
        <section className="screen">
          <p className="eyebrow">ОБУЧЕНИЕ</p>

          <h1>Программа курса</h1>

          <p className="muted">
            Последовательный путь от основ до управления рисками.
          </p>

          {lessons.map((lesson, i) => (
            <button
              className="lesson-row"
              key={lesson.title}
              onClick={() => {
                setActiveLesson(i);
                setTab("lesson");
              }}
            >
              <span
                className={`lesson-index ${
                  completed.includes(i) ? "is-done" : ""
                }`}
              >
                {completed.includes(i)
                  ? <Check size={17} />
                  : String(i + 1).padStart(2, "0")}
              </span>

              <span className="lesson-info">
                <strong>{lesson.title}</strong>
                <small>{lesson.subtitle}</small>
              </span>

              <span className="duration">
                <Clock3 size={13} />
                {lesson.duration}
              </span>

              <ChevronRight size={17} />
            </button>
          ))}
        </section>
      )}

      {tab === "lesson" && (
        <section className="screen">
          <button
            className="back-button"
            onClick={() => setTab("courses")}
          >
            ← Все уроки
          </button>

          <p className="eyebrow">
            УРОК {activeLesson + 1} · {lessons[activeLesson].duration.toUpperCase()}
          </p>

          <h1>{lessons[activeLesson].title}</h1>

          <p className="muted">
            {lessons[activeLesson].subtitle}
          </p>

          <LessonVisual lessonIndex={activeLesson} />

          <div className="lesson-content">
            {lessons[activeLesson].body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="takeaway">
              <strong>Запомни</strong>
              <span>
                Сначала понимание инструмента и рисков,
                затем практика. Не принимай торговые решения
                только по одному сигналу.
              </span>
            </div>
          </div>

          <button
            className="primary-button"
            onClick={() => completeLesson(activeLesson)}
          >
            {completed.includes(activeLesson)
              ? "Урок пройден ✓"
              : "Отметить урок пройденным"}
          </button>

          {activeLesson < lessons.length - 1 && (
            <button
              className="secondary-button"
              onClick={() => setActiveLesson(activeLesson + 1)}
            >
              Следующий урок →
            </button>
          )}
        </section>
      )}

      {tab === "practice" && (
        <section className="screen">
          <p className="eyebrow">ЗАКРЕПЛЕНИЕ</p>

          <h1>Проверка знаний</h1>

          <p className="muted">
            Ответь на вопрос и посмотри объяснение.
          </p>

          <div className="quiz-card">
            {quizIndex < quiz.length ? (
              <>
                <span className="tag">ВОПРОС {quizIndex + 1} ИЗ {quiz.length}</span>
                <h2>{quiz[quizIndex].q}</h2>

                {quiz[quizIndex].a.map((option, i) => (
                  <button
                    key={option}
                    className={`answer ${
                      answer === i ? "selected" : ""
                    }`}
                    onClick={() => {
                      setAnswer(i);
                      setChecked(false);
                    }}
                  >
                    {option}
                  </button>
                ))}

                <button
                  className="primary-button"
                  disabled={answer === null}
                  onClick={() => {
                    if (answer === quiz[quizIndex].correct) {
                      setQuizScore(quizScore + 1);
                    }
                    setChecked(true);
                  }}
                >
                  Проверить ответ
                </button>

                {checked && (
                  <>
                    <div className={`feedback ${
                      answer === quiz[quizIndex].correct ? "good" : "bad"
                    }`}>
                      <strong>
                        {answer === quiz[quizIndex].correct ? "Верно!" : "Пока неверно"}
                      </strong>
                      <span>{quiz[quizIndex].why}</span>
                    </div>
                    <button
                      className="secondary-button"
                      onClick={() => {
                        setQuizIndex(quizIndex + 1);
                        setAnswer(null);
                        setChecked(false);
                      }}
                    >
                      {quizIndex === quiz.length - 1 ? "Посмотреть результат" : "Следующий вопрос →"}
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <span className="tag">ТЕСТ ЗАВЕРШЁН</span>
                <h2>Твой результат: {quizScore} из {quiz.length}</h2>
                <p className="muted">
                  {quizScore === quiz.length
                    ? "Отлично! Все ответы верны."
                    : "Хорошая попытка. Повтори уроки и пройди тест ещё раз."}
                </p>
                <button
                  className="primary-button"
                  onClick={() => {
                    setQuizIndex(0);
                    setQuizScore(0);
                    setAnswer(null);
                    setChecked(false);
                  }}
                >
                  Пройти ещё раз
                </button>
              </>
            )}
          </div>
        </section>
      )}

      {tab === "profile" && (
        <section className="screen">
          <p className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</p>

          <h1>Мой профиль</h1>

          <div className="profile-card">
            <CircleUserRound size={42} />

            <strong>
              {firstName || "Ученик TRADE ACADEMY"}
            </strong>

            <span className="tag">НАЧИНАЮЩИЙ</span>
          </div>

          <div className="stats">
            <div>
              <strong>{completed.length}</strong>
              <span>Уроков пройдено</span>
            </div>

            <div>
              <strong>{progress}%</strong>
              <span>Прогресс курса</span>
            </div>
          </div>

          <p className="muted tiny">
            Прогресс этого стартового прототипа сохраняется
            в браузере на этом устройстве. Синхронизация
            между устройствами появится после подключения сервера.
          </p>
        </section>
      )}

      <nav className="bottom-nav">
        <NavItem
          active={tab === "home"}
          icon={<House />}
          label="Главная"
          onClick={() => setTab("home")}
        />

        <NavItem
          active={tab === "courses" || tab === "lesson"}
          icon={<BookOpen />}
          label="Уроки"
          onClick={() => setTab("courses")}
        />

        <NavItem
          active={tab === "practice"}
          icon={<Brain />}
          label="Тесты"
          onClick={() => {
            setTab("practice");
            setAnswer(null);
            setChecked(false);
            setQuizIndex(0);
            setQuizScore(0);
          }}
        />

        <NavItem
          active={tab === "profile"}
          icon={<CircleUserRound />}
          label="Профиль"
          onClick={() => setTab("profile")}
        />
      </nav>
    </main>
  );
}

function LessonVisual({ lessonIndex }: { lessonIndex: number }) {
  const candles = [
    { x: 20, o: 116, c: 105, h: 96, l: 124, v: 25 },
    { x: 35, o: 105, c: 111, h: 99, l: 119, v: 18 },
    { x: 50, o: 111, c: 91, h: 85, l: 116, v: 34 },
    { x: 65, o: 91, c: 96, h: 82, l: 105, v: 22 },
    { x: 80, o: 96, c: 78, h: 70, l: 101, v: 42 },
    { x: 95, o: 78, c: 84, h: 72, l: 91, v: 28 },
    { x: 110, o: 84, c: 65, h: 58, l: 89, v: 48 },
    { x: 125, o: 65, c: 70, h: 59, l: 78, v: 24 },
    { x: 140, o: 70, c: 53, h: 47, l: 75, v: 40 },
    { x: 155, o: 53, c: 60, h: 45, l: 66, v: 31 },
    { x: 170, o: 60, c: 43, h: 36, l: 64, v: 53 },
    { x: 185, o: 43, c: 49, h: 35, l: 57, v: 29 },
    { x: 200, o: 49, c: 31, h: 25, l: 54, v: 45 },
    { x: 215, o: 31, c: 39, h: 23, l: 46, v: 33 },
    { x: 230, o: 39, c: 22, h: 16, l: 45, v: 58 },
    { x: 245, o: 22, c: 29, h: 14, l: 36, v: 38 },
    { x: 260, o: 29, c: 17, h: 10, l: 34, v: 46 }
  ];
  const titles: Record<number, string> = {
    2: "ЯПОНСКИЕ СВЕЧИ · OHLC",
    3: "ЗОНЫ ПОДДЕРЖКИ И СОПРОТИВЛЕНИЯ",
    4: "ПРИМЕР СТОП-ЛОССА И ЦЕЛИ",
    7: "ЦЕНА И ТОРГОВЫЙ ОБЪЁМ",
    8: "ПЛАН АНАЛИЗА РЫНКА",
    9: "СТРУКТУРА HH / HL",
    10: "ПРОБОЙ УРОВНЯ И РЕТЕСТ"
  };
  const title = titles[lessonIndex] || "ДВИЖЕНИЕ ЦЕНЫ";
  const showLevels = lessonIndex === 3 || lessonIndex === 9;
  const showRisk = lessonIndex === 4;
  const showBreakout = lessonIndex === 10;
  return (
    <div className="lesson-visual">
      <div className="visual-heading">
        <span>УЧЕБНЫЙ ГРАФИК · СВЕЧНОЙ АНАЛИЗ</span>
        <strong>{title}</strong>
      </div>
      <div className="chart-toolbar">
        <span className="chart-symbol">EUR/USD</span>
        <span>H1</span>
        <span>OHLC</span>
        <span className="chart-live-dot">● ДЕМО</span>
      </div>
      <svg viewBox="0 0 320 208" role="img" aria-label={title}>
        <defs>
          <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#111b29" />
            <stop offset="100%" stopColor="#0a111b" />
          </linearGradient>
        </defs>
        <rect width="320" height="208" rx="9" fill="url(#chartGlow)" />
        {[18, 48, 78, 108, 138].map(y => <line key={y} x1="8" y1={y} x2="294" y2={y} stroke="#ffffff12" strokeDasharray="3 4" />)}
        {[20, 65, 110, 155, 200, 245, 290].map(x => <line key={x} x1={x} y1="8" x2={x} y2="174" stroke="#ffffff0b" />)}
        <text x="298" y="20" fill="#8493a7" fontSize="7">1.0860</text>
        <text x="298" y="50" fill="#8493a7" fontSize="7">1.0840</text>
        <text x="298" y="80" fill="#8493a7" fontSize="7">1.0820</text>
        <text x="298" y="110" fill="#8493a7" fontSize="7">1.0800</text>
        <text x="298" y="140" fill="#8493a7" fontSize="7">1.0780</text>
        {showLevels && <>
          <rect x="8" y="100" width="286" height="12" fill="#c69a45" opacity=".12" />
          <line x1="8" y1="100" x2="294" y2="100" stroke="#d8ad5a" strokeDasharray="5 3" />
          <line x1="8" y1="52" x2="294" y2="52" stroke="#d8ad5a" strokeDasharray="5 3" />
          <text x="12" y="95" fill="#e2bd69" fontSize="7">ПОДДЕРЖКА</text>
          <text x="12" y="47" fill="#e2bd69" fontSize="7">СОПРОТИВЛЕНИЕ</text>
        </>}
        {showRisk && <>
          <rect x="8" y="28" width="286" height="48" fill="#31b98a" opacity=".09" />
          <rect x="8" y="112" width="286" height="28" fill="#e46e72" opacity=".12" />
          <line x1="8" y1="28" x2="294" y2="28" stroke="#31b98a" strokeDasharray="4 3" />
          <line x1="8" y1="112" x2="294" y2="112" stroke="#e46e72" strokeDasharray="4 3" />
          <text x="12" y="23" fill="#55d4a5" fontSize="7">ЦЕЛЬ · TAKE PROFIT</text>
          <text x="12" y="151" fill="#f08b8e" fontSize="7">СТОП-ЛОСС</text>
        </>}
        {showBreakout && <>
          <line x1="8" y1="87" x2="294" y2="87" stroke="#d8ad5a" strokeDasharray="5 3" />
          <path d="M188 108 L207 91 L222 99 L239 67 L253 78 L272 39" fill="none" stroke="#e2bd69" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="12" y="82" fill="#e2bd69" fontSize="7">УРОВЕНЬ</text>
          <text x="218" y="119" fill="#e2bd69" fontSize="7">РЕТЕСТ</text>
        </>}
        {candles.map((c, i) => {
          const rising = c.c < c.o;
          const color = rising ? "#35c69a" : "#e07178";
          return (
            <g key={i}>
              <line x1={c.x + 5} y1={c.h} x2={c.x + 5} y2={c.l} stroke={color} strokeWidth="1.2" />
              <rect x={c.x} y={Math.min(c.o, c.c)} width="10" height={Math.max(3, Math.abs(c.o - c.c))} rx="1" fill={color} />
            </g>
          );
        })}
        <line x1="8" y1="174" x2="294" y2="174" stroke="#ffffff20" />
        {candles.map((c, i) => (
          <rect key={i} x={c.x + 1} y={171 - c.v * .65} width="8" height={c.v * .65} rx="1" fill="#c69a45" opacity=".65" />
        ))}
        <text x="8" y="190" fill="#8b9bb0" fontSize="7">ОБЪЁМ</text>
        <text x="8" y="202" fill="#718198" fontSize="7">09:00</text>
        <text x="130" y="202" fill="#718198" fontSize="7">12:00</text>
        <text x="250" y="202" fill="#718198" fontSize="7">15:00</text>
      </svg>
      <div className="chart-legend">
        <span><i className="legend-up" /> Рост</span>
        <span><i className="legend-down" /> Снижение</span>
        <span><i className="legend-gold" /> Уровни</span>
      </div>
      <p>Условный учебный пример, не реальные котировки и не торговый сигнал. Всегда проверяй контекст и риск.</p>
    </div>
  );
}

function Market({
  icon,
  title,
  desc
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="market-card">
      <span>{icon}</span>
      <strong>{title}</strong>
      <small>{desc}</small>
    </div>
  );
}

function NavItem({
  active,
  icon,
  label,
  onClick
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`nav-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
