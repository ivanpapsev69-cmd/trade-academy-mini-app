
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
  const lessons = [
    { title: "ЧТО ТАКОЕ ТРЕЙДИНГ?", note: "Покупатели и продавцы формируют движение цены" },
    { title: "КАК РАБОТАЮТ БИРЖИ?", note: "Заявки встречаются на организованной площадке" },
    { title: "ЯПОНСКИЕ СВЕЧИ", note: "Открытие · максимум · минимум · закрытие" },
    { title: "ПОДДЕРЖКА И СОПРОТИВЛЕНИЕ", note: "Ценовые области интереса покупателей и продавцов" },
    { title: "УПРАВЛЕНИЕ РИСКАМИ", note: "Сначала риск и стоп, затем возможная цель" },
    { title: "КАК ВЫБРАТЬ БРОКЕРА?", note: "Проверяй регулирование, комиссии и вывод средств" },
    { title: "ДЕМО ИЛИ РЕАЛЬНЫЙ СЧЁТ?", note: "Начни с практики без риска реальными деньгами" },
    { title: "СТИЛИ ТОРГОВЛИ", note: "Разные подходы отличаются временем удержания сделки" },
    { title: "ТОРГОВАЯ СТРАТЕГИЯ", note: "План заранее определяет условия входа и выхода" },
    { title: "ПАТТЕРНЫ И УРОВНИ", note: "Фигуры помогают читать контекст графика" },
    { title: "ПРОБОЙ И РЕТЕСТ", note: "Дождись подтверждения возврата к уровню" }
  ];
  const lesson = lessons[Math.max(0, Math.min(10, lessonIndex))] || lessons[0];
  const grid = <g stroke="#dbe6f3" strokeDasharray="4 5" strokeWidth="1">{[35, 75, 115, 155].map(y => <line key={y} x1="20" y1={y} x2="340" y2={y} />)}{[70, 130, 190, 250, 310].map(x => <line key={x} x1={x} y1="18" x2={x} y2="170" />)}</g>;
  const candle = (x: number, open: number, close: number, high: number, low: number, key: number) => <g key={key}><line x1={x+9} y1={high} x2={x+9} y2={low} stroke={close<open ? "#16a477" : "#e16d78"} strokeWidth="2"/><rect x={x} y={Math.min(open,close)} width="18" height={Math.max(5,Math.abs(close-open))} rx="2" fill={close<open ? "#16a477" : "#e16d78"}/></g>;
  return (
    <div className="lesson-visual">
      <div className="visual-heading"><span>ИЛЛЮСТРАЦИЯ К УРОКУ</span><strong>{lesson.title}</strong></div>
      <svg viewBox="0 0 360 190" role="img" aria-label={lesson.title}>
        <rect width="360" height="190" rx="12" fill="#f7fbff" />
        {grid}
        {lessonIndex === 0 && <>
          <path d="M28 130 C65 130 68 82 105 82 S150 130 185 102 S240 45 278 65 S315 42 336 28" fill="none" stroke="#1478d4" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="82" cy="82" r="15" fill="#e5f2ff" stroke="#1478d4" strokeWidth="2"/><circle cx="270" cy="65" r="15" fill="#e5f2ff" stroke="#1478d4" strokeWidth="2"/>
          <text x="82" y="86" textAnchor="middle" fontSize="10" fill="#145b9b" fontWeight="700">BUY</text><text x="270" y="69" textAnchor="middle" fontSize="10" fill="#145b9b" fontWeight="700">SELL</text>
          <text x="180" y="174" textAnchor="middle" fontSize="11" fill="#59718c">СПРОС  ↔  ПРЕДЛОЖЕНИЕ</text>
        </>}
        {lessonIndex === 1 && <>
          <path d="M55 75 L180 24 L305 75 Z" fill="#dceeff" stroke="#1478d4" strokeWidth="3"/><rect x="70" y="75" width="220" height="78" rx="4" fill="#e9f4ff" stroke="#1478d4" strokeWidth="3"/>
          {[95,145,195,245].map(x=><g key={x}><rect x={x} y="91" width="24" height="62" rx="3" fill="#fff" stroke="#8dbce8" strokeWidth="2"/></g>)}
          <text x="180" y="174" textAnchor="middle" fontSize="11" fill="#59718c">БИРЖА · ЗАЯВКИ · СДЕЛКИ</text>
        </>}
        {lessonIndex === 2 && <>
          {candle(55,105,65,45,128,1)}{candle(105,72,112,55,130,2)}{candle(155,118,78,60,140,3)}{candle(205,82,48,35,98,4)}{candle(255,52,92,38,115,5)}
          <text x="290" y="32" fontSize="10" fill="#1478d4">HIGH</text><text x="290" y="145" fontSize="10" fill="#1478d4">LOW</text>
          <path d="M275 36 L266 36 L266 42 M275 140 L266 140 L266 134" stroke="#1478d4" fill="none" strokeWidth="1.5"/>
        </>}
        {lessonIndex === 3 && <>
          <rect x="20" y="118" width="320" height="24" rx="4" fill="#dff2eb"/><rect x="20" y="48" width="320" height="24" rx="4" fill="#fff0e2"/>
          <path d="M25 104 L55 92 L85 108 L115 80 L145 91 L175 72 L205 90 L235 77 L265 91 L295 63 L335 78" fill="none" stroke="#1478d4" strokeWidth="3"/>
          <text x="28" y="135" fontSize="10" fill="#16835f" fontWeight="700">ПОДДЕРЖКА</text><text x="28" y="64" fontSize="10" fill="#bd7830" fontWeight="700">СОПРОТИВЛЕНИЕ</text>
        </>}
        {lessonIndex === 4 && <>
          <rect x="25" y="28" width="310" height="54" rx="6" fill="#e1f5ed"/><rect x="25" y="82" width="310" height="72" rx="6" fill="#fff0f0"/>
          <line x1="25" y1="82" x2="335" y2="82" stroke="#1478d4" strokeDasharray="5 4" strokeWidth="2"/>
          <path d="M65 126 L115 126 L145 92 L185 92" stroke="#1478d4" strokeWidth="3" fill="none"/><path d="M180 85 L190 92 L180 99" stroke="#1478d4" strokeWidth="3" fill="none"/>
          <text x="36" y="48" fontSize="12" fill="#16835f" fontWeight="700">ВОЗМОЖНАЯ ЦЕЛЬ</text><text x="36" y="145" fontSize="12" fill="#cf5964" fontWeight="700">ОГРАНИЧЕНИЕ РИСКА</text>
        </>}
        {lessonIndex === 5 && <>
          <rect x="94" y="22" width="172" height="132" rx="12" fill="#e7f3ff" stroke="#1478d4" strokeWidth="3"/><path d="M135 70 L180 42 L225 70" fill="none" stroke="#1478d4" strokeWidth="4"/><path d="M145 72 V112 M180 72 V112 M215 72 V112" stroke="#1478d4" strokeWidth="7"/><path d="M125 120 H235" stroke="#1478d4" strokeWidth="4"/>
          <path d="M180 8 L196 17 V34 Q196 48 180 55 Q164 48 164 34 V17 Z" fill="#fff" stroke="#16a477" strokeWidth="2"/><path d="M173 30 L178 35 L188 23" fill="none" stroke="#16a477" strokeWidth="2.5"/>
        </>}
        {lessonIndex === 6 && <>
          <rect x="55" y="26" width="250" height="126" rx="12" fill="#e7f3ff" stroke="#1478d4" strokeWidth="3"/><rect x="70" y="40" width="220" height="88" rx="5" fill="#fff"/><path d="M82 104 L112 88 L140 96 L170 67 L200 79 L230 55 L278 65" fill="none" stroke="#16a477" strokeWidth="3"/><path d="M145 152 V166 M215 152 V166 M125 166 H235" stroke="#1478d4" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="180" cy="15" r="12" fill="#e2f5ed" stroke="#16a477" strokeWidth="2"/><path d="M175 15 L179 19 L186 10" fill="none" stroke="#16a477" strokeWidth="2"/>
        </>}
        {lessonIndex === 7 && <>
          {[{x:35,w:75,t:"SCALP",s:"минуты"},{x:145,w:75,t:"DAY",s:"день"},{x:255,w:75,t:"SWING",s:"дни"}].map(a=><g key={a.t}><rect x={a.x} y="38" width={a.w} height="94" rx="9" fill="#e7f3ff" stroke="#9bc8ef" strokeWidth="2"/><path d={a.t==="SCALP"?"M45 95 L58 78 L69 91 L90 55":a.t==="DAY"?"M155 104 L169 82 L184 90 L207 59":"M265 108 L280 92 L295 65 L320 44"} fill="none" stroke="#1478d4" strokeWidth="3"/><text x={a.x+a.w/2} y="25" textAnchor="middle" fontSize="11" fill="#145b9b" fontWeight="700">{a.t}</text><text x={a.x+a.w/2} y="149" textAnchor="middle" fontSize="10" fill="#59718c">{a.s}</text></g>)}
        </>}
        {lessonIndex === 8 && <>
          {[{x:18,t:"АНАЛИЗ"},{x:132,t:"ВХОД"},{x:246,t:"ВЫХОД"}].map((a,i)=><g key={a.t}><rect x={a.x} y="62" width="96" height="58" rx="9" fill="#e7f3ff" stroke="#1478d4" strokeWidth="2"/><text x={a.x+48} y="96" textAnchor="middle" fontSize="12" fill="#145b9b" fontWeight="700">{a.t}</text>{i<2&&<path d={`M${a.x+98} 91 H${a.x+112} M${a.x+105} 85 L${a.x+112} 91 L${a.x+105} 97`} stroke="#1478d4" strokeWidth="2" fill="none"/>}</g>)}
          <text x="180" y="153" textAnchor="middle" fontSize="11" fill="#59718c">ПРАВИЛА ДО НАЧАЛА СДЕЛКИ</text>
        </>}
        {lessonIndex === 9 && <>
          <path d="M28 135 L78 82 L125 111 L177 54 L222 92 L278 35 L332 63" fill="none" stroke="#1478d4" strokeWidth="3.5" strokeLinejoin="round"/>
          {[[78,82,"HH"],[125,111,"HL"],[177,54,"HH"],[222,92,"HL"],[278,35,"HH"]].map(([x,y,t])=><g key={String(t)+String(x)}><circle cx={Number(x)} cy={Number(y)} r="5" fill="#16a477"/><text x={Number(x)} y={Number(y)-12} textAnchor="middle" fontSize="10" fill="#16835f" fontWeight="700">{t}</text></g>)}
          <text x="180" y="174" textAnchor="middle" fontSize="11" fill="#59718c">ВОСХОДЯЩАЯ СТРУКТУРА</text>
        </>}
        {lessonIndex === 10 && <>
          <line x1="22" y1="90" x2="338" y2="90" stroke="#e5a23a" strokeWidth="2.5" strokeDasharray="6 4"/>
          <path d="M28 132 L60 120 L92 130 L124 100 L156 109 L188 55 L220 32 L250 88 L278 74 L310 42 L338 25" fill="none" stroke="#1478d4" strokeWidth="3.5" strokeLinejoin="round"/>
          <circle cx="250" cy="88" r="7" fill="#fff" stroke="#e5a23a" strokeWidth="3"/><path d="M250 103 V128 M244 122 L250 128 L256 122" stroke="#e5a23a" strokeWidth="2" fill="none"/>
          <text x="28" y="80" fontSize="10" fill="#bd7830" fontWeight="700">УРОВЕНЬ</text><text x="260" y="120" fontSize="10" fill="#bd7830" fontWeight="700">РЕТЕСТ</text>
        </>}
      </svg>
      <p>{lesson.note}. Условная учебная иллюстрация, не реальные котировки и не торговый сигнал.</p>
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
