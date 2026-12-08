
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
    { x: 24, y: 95, h: 30, up: true },
    { x: 48, y: 78, h: 34, up: true },
    { x: 72, y: 87, h: 28, up: false },
    { x: 96, y: 61, h: 38, up: true },
    { x: 120, y: 53, h: 32, up: true },
    { x: 144, y: 69, h: 36, up: false },
    { x: 168, y: 43, h: 42, up: true },
    { x: 192, y: 34, h: 34, up: true },
    { x: 216, y: 49, h: 37, up: false },
    { x: 240, y: 25, h: 43, up: true },
    { x: 264, y: 32, h: 32, up: false }
  ];
  const titles: Record<number, string> = {
    2: "КАК УСТРОЕНА СВЕЧА",
    3: "ПОДДЕРЖКА И СОПРОТИВЛЕНИЕ",
    4: "ПРИМЕР РИСКА В СДЕЛКЕ",
    7: "ОБЪЁМ ТОРГОВ",
    8: "ПРАВИЛА ТОРГОВОЙ СТРАТЕГИИ",
    9: "СТРУКТУРА РЫНКА",
    10: "ПРОБОЙ И РЕТЕСТ"
  };
  const title = titles[lessonIndex] || "ПРИМЕР ДВИЖЕНИЯ ЦЕНЫ";
  return (
    <div className="lesson-visual">
      <div className="visual-heading">
        <span>ГРАФИЧЕСКИЙ ПРИМЕР</span>
        <strong>{title}</strong>
      </div>
      <svg viewBox="0 0 320 174" role="img" aria-label={title}>
        <defs>
          <linearGradient id="chartGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#18385b" />
            <stop offset="100%" stopColor="#0b1728" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="320" height="174" rx="12" fill="url(#chartGlow)" />
        {[28, 62, 96, 130].map(y => <line key={y} x1="12" y1={y} x2="308" y2={y} stroke="#ffffff12" strokeDasharray="3 5" />)}
        {[48, 96, 144, 192, 240, 288].map(x => <line key={x} x1={x} y1="12" x2={x} y2="145" stroke="#ffffff0c" />)}
        {candles.map((c, i) => (
          <g key={i}>
            <line x1={c.x + 6} y1={c.y - 13} x2={c.x + 6} y2={c.y + c.h + 12} stroke={c.up ? "#25c995" : "#f16d78"} strokeWidth="1.5" />
            <rect x={c.x} y={c.y} width="12" height={c.h} rx="1.5" fill={c.up ? "#25c995" : "#f16d78"} />
          </g>
        ))}
        {(lessonIndex === 3 || lessonIndex === 9) && <>
          <rect x="12" y="104" width="296" height="12" fill="#28c995" opacity=".13" />
          <line x1="12" y1="104" x2="308" y2="104" stroke="#25c995" strokeDasharray="5 4" />
          <line x1="12" y1="48" x2="308" y2="48" stroke="#f0b84b" strokeDasharray="5 4" />
          <text x="15" y="99" fill="#5be0b2" fontSize="8">ПОДДЕРЖКА</text>
          <text x="15" y="42" fill="#f0c66c" fontSize="8">СОПРОТИВЛЕНИЕ</text>
        </>}
        {lessonIndex === 4 && <>
          <line x1="12" y1="52" x2="308" y2="52" stroke="#f0b84b" strokeDasharray="4 4" />
          <line x1="12" y1="112" x2="308" y2="112" stroke="#f16d78" strokeDasharray="4 4" />
          <rect x="12" y="53" width="296" height="58" fill="#25c995" opacity=".07" />
          <text x="16" y="45" fill="#f0c66c" fontSize="8">ЦЕЛЬ</text>
          <text x="16" y="125" fill="#f58a91" fontSize="8">СТОП-ЛОСС</text>
        </>}
        {lessonIndex === 10 && <>
          <line x1="12" y1="92" x2="308" y2="92" stroke="#f0b84b" strokeDasharray="5 4" />
          <path d="M205 111 L226 75 L244 91 L264 63 L284 42" fill="none" stroke="#f0b84b" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="14" y="86" fill="#f0c66c" fontSize="8">ПРОБИТАЯ ЗОНА</text>
          <text x="226" y="145" fill="#f0c66c" fontSize="8">РЕТЕСТ</text>
        </>}
        {lessonIndex === 2 && <>
          <line x1="30" y1="41" x2="30" y2="128" stroke="#f0c66c" strokeWidth="1.2" />
          <line x1="24" y1="41" x2="36" y2="41" stroke="#f0c66c" />
          <line x1="24" y1="128" x2="36" y2="128" stroke="#f0c66c" />
          <text x="42" y="39" fill="#f0c66c" fontSize="8">ТЕНЬ</text>
          <text x="42" y="119" fill="#f0c66c" fontSize="8">ТЕЛО</text>
        </>}
        {lessonIndex === 7 && [18, 30, 13, 44, 26, 51, 20, 38, 57, 31, 46].map((h, i) =>
          <rect key={i} x={25 + i * 25} y={155 - h} width="10" height={h} rx="1" fill="#4f9fff" opacity=".85" />
        )}
        <text x="12" y="165" fill="#8198b6" fontSize="7">УСЛОВНАЯ СХЕМА · НЕ СИГНАЛ К СДЕЛКЕ</text>
      </svg>
      <p>Схема помогает понять принцип. На реальном рынке цена может вести себя иначе — проверяй контекст и риск.</p>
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
