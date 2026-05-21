import { type CSSProperties, useMemo, useState } from 'react'

type Lesson = {
  id: string
  title: string
  type: string
  level: string
  duration: string
  progress: number
}

type Flashcard = {
  id: string
  front: string
  back: string
  pronunciation: string
  example: string
}

type QuizQuestion = {
  id: string
  question: string
  options: string[]
  answer: string
}

const languages = [
  'Spanish',
  'French',
  'German',
  'Japanese',
  'Korean',
  'Arabic',
  'Chinese',
  'English',
]

const lessonCards: Lesson[] = [
  {
    id: 'l1',
    title: 'Travel Essentials',
    type: 'Vocabulary',
    level: 'Beginner',
    duration: '12 min',
    progress: 0.7,
  },
  {
    id: 'l2',
    title: 'Present Tense Basics',
    type: 'Grammar',
    level: 'Beginner',
    duration: '18 min',
    progress: 0.45,
  },
  {
    id: 'l3',
    title: 'Ordering Food',
    type: 'Phrases',
    level: 'Intermediate',
    duration: '15 min',
    progress: 0.2,
  },
  {
    id: 'l4',
    title: 'Pronunciation Lab',
    type: 'Speaking',
    level: 'All Levels',
    duration: '10 min',
    progress: 0.6,
  },
]

const flashcards: Flashcard[] = [
  {
    id: 'f1',
    front: 'Buenos dias',
    back: 'Good morning',
    pronunciation: 'bweh-nos dee-as',
    example: 'Buenos dias, como estas?',
  },
  {
    id: 'f2',
    front: 'Merci',
    back: 'Thank you',
    pronunciation: 'mehr-see',
    example: 'Merci pour votre aide.',
  },
  {
    id: 'f3',
    front: 'Bitte',
    back: 'Please / You are welcome',
    pronunciation: 'bit-tuh',
    example: 'Bitte helfen Sie mir.',
  },
]

const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Select the correct translation for "Hello" in Spanish.',
    options: ['Hola', 'Bonjour', 'Ciao', 'Hallo'],
    answer: 'Hola',
  },
  {
    id: 'q2',
    question: 'Which phrase means "Thank you" in French?',
    options: ['Gracias', 'Merci', 'Danke', 'Kamsahamnida'],
    answer: 'Merci',
  },
  {
    id: 'q3',
    question: 'Pick the correct word for "Water" in German.',
    options: ['Wasser', 'Agua', 'Mizu', 'Maa'],
    answer: 'Wasser',
  },
]

const achievements = [
  { label: '7-day streak', detail: 'Keep it up', color: 'emerald' },
  { label: '120 XP', detail: 'Weekly total', color: 'sky' },
  { label: '34 words', detail: 'Mastered', color: 'coral' },
]

const weeklyActivity = [65, 80, 50, 72, 90, 60, 78]

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0])
  const [flashIndex, setFlashIndex] = useState(0)
  const [showFlashBack, setShowFlashBack] = useState(false)
  const [bookmarked, setBookmarked] = useState<string[]>([])
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizSelection, setQuizSelection] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)

  const activeFlash = flashcards[flashIndex]
  const activeQuiz = quizQuestions[quizIndex]

  const completion = useMemo(
    () => Math.round((quizScore / quizQuestions.length) * 100),
    [quizScore],
  )

  const bookmarkedWords = useMemo(
    () =>
      flashcards
        .filter((card) => bookmarked.includes(card.id))
        .map((card) => card.front),
    [bookmarked],
  )

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleAnswer = (option: string) => {
    if (quizSelection) return
    setQuizSelection(option)
    if (option === activeQuiz.answer) {
      setQuizScore((prev) => prev + 1)
    }
  }

  const nextQuestion = () => {
    setQuizSelection(null)
    setQuizIndex((prev) => (prev + 1) % quizQuestions.length)
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon" />
          <div>
            <p className="eyebrow">Language Studio</p>
            <h1>LingoVerse</h1>
          </div>
        </div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#lessons">Lessons</a>
          <a href="#practice">Practice</a>
          <a href="#progress">Progress</a>
          <a href="#profile">Profile</a>
        </nav>
        <button className="cta" type="button">
          Start daily lesson
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="tag">Daily learning dashboard</p>
          <h2>Immersive language study, designed for momentum.</h2>
          <p className="subtext">
            Build vocabulary, sharpen pronunciation, and master grammar with an
            elegant, gamified learning flow. Everything you need in one place.
          </p>
          <div className="language-select">
            <p>Select a language</p>
            <div className="pill-row">
              {languages.map((language) => (
                <button
                  key={language}
                  className={
                    language === selectedLanguage ? 'pill active' : 'pill'
                  }
                  type="button"
                  onClick={() => setSelectedLanguage(language)}
                >
                  {language}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-panel">
          <div className="ring-card">
            <div className="ring" style={{ '--value': '0.72' } as CSSProperties}>
              <span>72%</span>
            </div>
            <div>
              <h3>Daily goal</h3>
              <p>24 minutes completed</p>
            </div>
          </div>
          <div className="stats-grid">
            <div className="stat">
              <span>XP points</span>
              <strong>1,240</strong>
            </div>
            <div className="stat">
              <span>Streak</span>
              <strong>12 days</strong>
            </div>
            <div className="stat">
              <span>Lessons done</span>
              <strong>18</strong>
            </div>
            <div className="stat">
              <span>Accuracy</span>
              <strong>93%</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard">
        <div className="dash-card">
          <h4>Vocabulary mastery</h4>
          <p>78 words mastered this month</p>
          <div className="progress-bar">
            <div style={{ width: '78%' }}></div>
          </div>
        </div>
        <div className="dash-card">
          <h4>Weekly activity</h4>
          <div className="sparkline">
            {weeklyActivity.map((value, index) => (
              <span key={index} style={{ height: `${value}%` }} />
            ))}
          </div>
        </div>
        <div className="dash-card highlight">
          <h4>Today's focus</h4>
          <p>Pronunciation drills - 10 min</p>
          <button className="ghost" type="button">
            Continue
          </button>
        </div>
      </section>

      <section className="lessons" id="lessons">
        <div className="section-head">
          <div>
            <h3>Recommended lessons</h3>
            <p>Structured learning paths tailored to your pace.</p>
          </div>
          <button className="ghost" type="button">
            View all lessons
          </button>
        </div>
        <div className="lesson-grid">
          {lessonCards.map((lesson) => (
            <article className="lesson" key={lesson.id}>
              <div className="lesson-top">
                <span>{lesson.type}</span>
                <span>{lesson.level}</span>
              </div>
              <h4>{lesson.title}</h4>
              <p>{lesson.duration} - {selectedLanguage}</p>
              <div className="progress-bar">
                <div style={{ width: `${lesson.progress * 100}%` }}></div>
              </div>
              <button className="cta" type="button">
                Continue
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="practice" id="practice">
        <div className="section-head">
          <div>
            <h3>Flashcard practice</h3>
            <p>Tap to flip, listen, and bookmark difficult words.</p>
          </div>
          <div className="practice-actions">
            <button
              className="ghost"
              type="button"
              onClick={() => {
                setFlashIndex((prev) =>
                  prev === 0 ? flashcards.length - 1 : prev - 1,
                )
                setShowFlashBack(false)
              }}
            >
              Previous
            </button>
            <button
              className="ghost"
              type="button"
              onClick={() => {
                setFlashIndex((prev) => (prev + 1) % flashcards.length)
                setShowFlashBack(false)
              }}
            >
              Next
            </button>
          </div>
        </div>
        <div className={`flashcard ${showFlashBack ? 'flipped' : ''}`}>
          <div className="flashcard-inner">
            <div className="flash-face">
              <span>Word</span>
              <h4>{activeFlash.front}</h4>
              <button className="ghost" type="button" onClick={() => setShowFlashBack(true)}>
                Reveal
              </button>
            </div>
            <div className="flash-face back">
              <span>Translation</span>
              <h4>{activeFlash.back}</h4>
              <p>Pronunciation: {activeFlash.pronunciation}</p>
              <p className="example">{activeFlash.example}</p>
              <div className="flash-actions">
                <button className="ghost" type="button" onClick={() => setShowFlashBack(false)}>
                  Flip back
                </button>
                <button
                  className={
                    bookmarked.includes(activeFlash.id)
                      ? 'cta'
                      : 'ghost'
                  }
                  type="button"
                  onClick={() => toggleBookmark(activeFlash.id)}
                >
                  {bookmarked.includes(activeFlash.id)
                    ? 'Bookmarked'
                    : 'Bookmark'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="quiz" id="progress">
        <div className="section-head">
          <div>
            <h3>Daily quiz</h3>
            <p>Test your recall with quick interactive challenges.</p>
          </div>
          <span className="pill">Score {quizScore} / {quizQuestions.length}</span>
        </div>
        <div className="quiz-card">
          <p className="question">{activeQuiz.question}</p>
          <div className="options">
            {activeQuiz.options.map((option) => {
              const isCorrect = quizSelection && option === activeQuiz.answer
              const isWrong = quizSelection === option && option !== activeQuiz.answer
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleAnswer(option)}
                  className={`option ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                >
                  {option}
                </button>
              )
            })}
          </div>
          <div className="quiz-footer">
            <div className="progress-bar">
              <div style={{ width: `${completion}%` }}></div>
            </div>
            <button className="cta" type="button" onClick={nextQuestion}>
              Next question
            </button>
          </div>
        </div>
      </section>

      <section className="achievements">
        {achievements.map((item) => (
          <div className={`badge ${item.color}`} key={item.label}>
            <h4>{item.label}</h4>
            <p>{item.detail}</p>
          </div>
        ))}
      </section>

      <section className="profile" id="profile">
        <div className="section-head">
          <div>
            <h3>User profile</h3>
            <p>Learning preferences, progress, and milestones.</p>
          </div>
          <button className="ghost" type="button">
            Edit profile
          </button>
        </div>
        <div className="profile-grid">
          <div className="profile-card">
            <h4>Language goals</h4>
            <ul>
              <li>Complete 5 lessons per week</li>
              <li>Maintain a 14-day streak</li>
              <li>Reach 200 XP this month</li>
            </ul>
          </div>
          <div className="profile-card">
            <h4>Saved vocabulary</h4>
            <p>{bookmarkedWords.length} bookmarked words</p>
            <div className="pill-row">
              {bookmarkedWords.length
                ? bookmarkedWords.map((word) => (
                    <span className="pill" key={word}>{word}</span>
                  ))
                : <span className="pill">No bookmarks yet</span>}
            </div>
          </div>
          <div className="profile-card">
            <h4>Learning time</h4>
            <p>4h 20m this week</p>
            <div className="progress-bar">
              <div style={{ width: '64%' }}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
