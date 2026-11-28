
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
      "Не концентрируйте весь капитал в одной сделке и осторожно относитесь к кредитному плечу."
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
            <span className="tag">ВОПРОС 1 ИЗ 2</span>

            <h2>{quiz[0].q}</h2>

            {quiz[0].a.map((option, i) => (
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
              onClick={() => setChecked(true)}
            >
              Проверить ответ
            </button>

            {checked && (
              <div
                className={`feedback ${
                  answer === quiz[0].correct ? "good" : "bad"
                }`}
              >
                <strong>
                  {answer === quiz[0].correct
                    ? "Верно!"
                    : "Пока неверно"}
                </strong>

                <span>{quiz[0].why}</span>
              </div>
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
