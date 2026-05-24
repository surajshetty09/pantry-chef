import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { PANTRY, RECIPES } from "./data.js";
import "./App.css";

const STAPLES = ["salt", "pepper", "olive-oil", "sugar"];
const STORAGE_KEY = "pantry_chef_v1";

function loadPantry() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return new Set(saved || STAPLES);
  } catch {
    return new Set(STAPLES);
  }
}

function savePantry(set) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...set])); } catch {}
}

export default function App() {
  const [pantry, setPantry] = useState(loadPantry);
  const [activeCategory, setActiveCategory] = useState("Proteins");
  const [openRecipe, setOpenRecipe] = useState(null);
  const [filter, setFilter] = useState("all"); // all | quick | medium
  const [showOnlyExact, setShowOnlyExact] = useState(false);
  const [completedSteps, setCompletedSteps] = useState({});
  const [timer, setTimer] = useState(null);

  useEffect(() => savePantry(pantry), [pantry]);

  const toggleIngredient = (id) => {
    setPantry(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const clearPantry = () => setPantry(new Set(STAPLES));

  // Match recipes against pantry
  const matches = useMemo(() => {
    return RECIPES.map(recipe => {
      const required = recipe.ingredients;
      const have = required.filter(i => pantry.has(i));
      const missing = required.filter(i => !pantry.has(i));
      const optionalHave = (recipe.optional || []).filter(i => pantry.has(i));
      const matchPct = (have.length / required.length) * 100;
      return { recipe, have, missing, optionalHave, matchPct, canCook: missing.length === 0 };
    }).filter(m => {
      if (showOnlyExact && !m.canCook) return false;
      if (filter === "quick" && m.recipe.time > 15) return false;
      if (filter === "medium" && m.recipe.time <= 15) return false;
      return m.matchPct >= 50; // Show only reasonable matches
    }).sort((a, b) => b.matchPct - a.matchPct);
  }, [pantry, filter, showOnlyExact]);

  const cookableCount = matches.filter(m => m.canCook).length;

  // Surprise me random
  const surpriseMe = useCallback(() => {
    const cookable = matches.filter(m => m.canCook);
    if (cookable.length > 0) {
      const random = cookable[Math.floor(Math.random() * cookable.length)];
      setOpenRecipe(random);
      return;
    }
    if (matches.length > 0) {
      setOpenRecipe(matches[0]);
    }
  }, [matches]);

  // Find total ingredient counts per category
  const catCount = (cat) => {
    return PANTRY[cat].items.filter(item => pantry.has(item.id)).length;
  };

  const toggleStep = (recipeId, stepIdx) => {
    setCompletedSteps(prev => ({
      ...prev,
      [recipeId]: {
        ...prev[recipeId],
        [stepIdx]: !prev[recipeId]?.[stepIdx],
      }
    }));
  };

  return (
    <div className="app">
      {/* Paper texture */}
      <div className="paper-texture" />

      {/* Sticky Header */}
      <header className="hdr">
        <div className="hdr-brand">
          <span className="brand-icon">🍳</span>
          <div>
            <h1 className="brand-name">Pantry Chef</h1>
            <p className="brand-sub">Cook with what you have</p>
          </div>
        </div>
        <div className="hdr-actions">
          <div className="pantry-count">
            <span className="pc-num">{pantry.size}</span>
            <span className="pc-lbl">in pantry</span>
          </div>
          <button className="surprise-btn" onClick={surpriseMe} disabled={matches.length === 0}>
            <span className="dice">🎲</span> Surprise Me
          </button>
        </div>
      </header>

      <div className="main-grid">
        {/* LEFT: Pantry */}
        <aside className="pantry-section">
          <div className="section-head">
            <h2 className="section-title">Your Pantry</h2>
            <button className="clear-btn" onClick={clearPantry} title="Reset to staples only">↺ Reset</button>
          </div>
          <p className="section-hint">Tap ingredients you have. Staples are pre-selected.</p>

          {/* Category tabs */}
          <div className="cat-tabs">
            {Object.entries(PANTRY).map(([cat, data]) => (
              <button
                key={cat}
                className={`cat-tab${activeCategory === cat ? " active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                <span className="cat-icon">{data.icon}</span>
                <span className="cat-name">{cat}</span>
                {catCount(cat) > 0 && <span className="cat-count">{catCount(cat)}</span>}
              </button>
            ))}
          </div>

          {/* Ingredient chips */}
          <div className="ing-grid">
            {PANTRY[activeCategory].items.map(item => {
              const selected = pantry.has(item.id);
              return (
                <button
                  key={item.id}
                  className={`ing-chip${selected ? " selected" : ""}${item.staple ? " staple" : ""}`}
                  onClick={() => toggleIngredient(item.id)}
                >
                  <span className="ing-emoji">{item.emoji}</span>
                  <span className="ing-name">{item.name}</span>
                  {selected && <span className="ing-check">✓</span>}
                  {item.staple && !selected && <span className="staple-mark">★</span>}
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT: Recipes */}
        <main className="recipes-section">
          <div className="section-head">
            <div>
              <h2 className="section-title">Recipes</h2>
              <p className="section-hint">
                {cookableCount > 0
                  ? <><strong className="hl">{cookableCount}</strong> ready to cook · {matches.length} total matches</>
                  : matches.length > 0
                    ? <>No exact matches · <strong className="hl">{matches.length}</strong> close matches</>
                    : <>Add more ingredients to discover recipes</>
                }
              </p>
            </div>
          </div>

          {/* Filter bar */}
          <div className="filter-bar">
            <div className="filter-group">
              <button className={`fb-chip${filter==='all'?' active':''}`} onClick={() => setFilter('all')}>All</button>
              <button className={`fb-chip${filter==='quick'?' active':''}`} onClick={() => setFilter('quick')}>⚡ Quick (≤15min)</button>
              <button className={`fb-chip${filter==='medium'?' active':''}`} onClick={() => setFilter('medium')}>🍲 More time</button>
            </div>
            <label className="toggle-line">
              <input type="checkbox" checked={showOnlyExact} onChange={e => setShowOnlyExact(e.target.checked)} />
              <span>Only show recipes I can make now</span>
            </label>
          </div>

          {/* Recipe cards */}
          {matches.length === 0 ? (
            <div className="empty-recipes">
              <span className="empty-emoji">🍽️</span>
              <p>Your pantry is too empty for recipes.</p>
              <p className="empty-sub">Try adding eggs, garlic, or some pasta to get started.</p>
            </div>
          ) : (
            <div className="recipe-grid">
              {matches.map(match => {
                const { recipe } = match;
                return (
                  <button
                    key={recipe.id}
                    className={`recipe-card${match.canCook ? " cookable" : ""}`}
                    onClick={() => setOpenRecipe(match)}
                  >
                    <div className="card-tape" />
                    <div className="card-emoji">{recipe.emoji}</div>
                    <h3 className="card-name">{recipe.name}</h3>
                    <p className="card-desc">{recipe.description}</p>
                    <div className="card-meta">
                      <span className="meta-chip">⏱ {recipe.time}m</span>
                      <span className="meta-chip">👥 {recipe.serves}</span>
                      <span className="meta-chip">{recipe.cuisine}</span>
                    </div>
                    <div className="match-bar">
                      <div className="match-fill" style={{
                        width: `${match.matchPct}%`,
                        background: match.canCook ? '#3D8B3D' : '#D4922A'
                      }}/>
                    </div>
                    <div className="match-status">
                      {match.canCook ? (
                        <span className="ready-badge">✓ Ready to cook</span>
                      ) : (
                        <span className="missing-badge">
                          Need: {match.missing.slice(0, 2).map(id => {
                            for (const cat of Object.values(PANTRY)) {
                              const found = cat.items.find(i => i.id === id);
                              if (found) return found.name;
                            }
                            return id;
                          }).join(", ")}
                          {match.missing.length > 2 && ` +${match.missing.length - 2}`}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Recipe modal */}
      {openRecipe && (
        <RecipeModal
          match={openRecipe}
          onClose={() => setOpenRecipe(null)}
          completedSteps={completedSteps[openRecipe.recipe.id] || {}}
          onToggleStep={(i) => toggleStep(openRecipe.recipe.id, i)}
          timer={timer}
          setTimer={setTimer}
        />
      )}
    </div>
  );
}

// ── Recipe Modal ─────────────────────────────────────────────────────────────
function RecipeModal({ match, onClose, completedSteps, onToggleStep, timer, setTimer }) {
  const { recipe, missing, optionalHave } = match;
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const intervalRef = useRef(null);

  // Find ingredient names
  const ingredientName = useCallback((id) => {
    for (const cat of Object.values(PANTRY)) {
      const found = cat.items.find(i => i.id === id);
      if (found) return found;
    }
    return { name: id, emoji: "•" };
  }, []);

  useEffect(() => {
    if (timerActive && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(s => {
          if (s <= 1) {
            setTimerActive(false);
            // Try to play a beep
            try {
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.connect(gain); gain.connect(ctx.destination);
              osc.frequency.value = 800;
              gain.gain.setValueAtTime(0.3, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
              osc.start(); osc.stop(ctx.currentTime + 0.5);
            } catch {}
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [timerActive, secondsLeft]);

  const startTimer = (mins) => {
    setSecondsLeft(mins * 60);
    setTimerActive(true);
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progress = (completedCount / recipe.steps.length) * 100;

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="recipe-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="rm-header">
          <div className="rm-emoji">{recipe.emoji}</div>
          <div>
            <h1 className="rm-title">{recipe.name}</h1>
            <p className="rm-desc">{recipe.description}</p>
            <div className="rm-meta">
              <span className="rm-meta-pill">⏱ {recipe.time} min</span>
              <span className="rm-meta-pill">📊 {recipe.difficulty}</span>
              <span className="rm-meta-pill">👥 Serves {recipe.serves}</span>
              <span className="rm-meta-pill">{recipe.cuisine}</span>
            </div>
          </div>
        </div>

        {/* Timer */}
        <div className="rm-timer">
          <div className="timer-display">
            <span className="timer-num">{secondsLeft > 0 ? formatTime(secondsLeft) : "—:——"}</span>
            <span className="timer-lbl">cooking timer</span>
          </div>
          <div className="timer-buttons">
            <button onClick={() => startTimer(5)}>5 min</button>
            <button onClick={() => startTimer(10)}>10 min</button>
            <button onClick={() => startTimer(15)}>15 min</button>
            <button onClick={() => startTimer(20)}>20 min</button>
            <button className="timer-stop" onClick={() => { setTimerActive(false); setSecondsLeft(0); }}>Stop</button>
          </div>
        </div>

        {/* Ingredients */}
        <section className="rm-section">
          <h2 className="rm-section-title">📝 Ingredients</h2>
          <div className="ing-list">
            {recipe.ingredients.map(id => {
              const ing = ingredientName(id);
              const missing_ = missing.includes(id);
              return (
                <div key={id} className={`ing-item${missing_ ? " missing" : ""}`}>
                  <span className="ing-item-emoji">{ing.emoji}</span>
                  <span className="ing-item-name">{ing.name}</span>
                  {missing_ ? <span className="ing-status missing-status">need</span> : <span className="ing-status have">✓</span>}
                </div>
              );
            })}
          </div>
          {recipe.optional && recipe.optional.length > 0 && (
            <>
              <h3 className="rm-subsec">Optional</h3>
              <div className="ing-list">
                {recipe.optional.map(id => {
                  const ing = ingredientName(id);
                  const have_ = optionalHave.includes(id);
                  return (
                    <div key={id} className={`ing-item optional${have_ ? " have-opt" : ""}`}>
                      <span className="ing-item-emoji">{ing.emoji}</span>
                      <span className="ing-item-name">{ing.name}</span>
                      {have_ && <span className="ing-status have">✓</span>}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>

        {/* Steps */}
        <section className="rm-section">
          <h2 className="rm-section-title">👨‍🍳 Method</h2>
          <div className="step-progress">
            <div className="step-progress-bar"><div className="step-progress-fill" style={{ width: `${progress}%` }} /></div>
            <span className="step-progress-text">{completedCount} of {recipe.steps.length} steps</span>
          </div>
          <ol className="step-list">
            {recipe.steps.map((step, i) => {
              const done = completedSteps[i];
              return (
                <li key={i} className={`step-item${done ? " done" : ""}`} onClick={() => onToggleStep(i)}>
                  <span className="step-num">{i + 1}</span>
                  <span className="step-text">{step}</span>
                  <span className="step-check">{done ? "✓" : ""}</span>
                </li>
              );
            })}
          </ol>
        </section>

        {recipe.tip && (
          <div className="rm-tip">
            <span className="tip-icon">💡</span>
            <div>
              <strong>Chef's Tip</strong>
              <p>{recipe.tip}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
