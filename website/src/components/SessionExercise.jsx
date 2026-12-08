import { useEffect, useRef, useState } from 'react'

export default function SessionExercise({ exercise }) {
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null)
  const [complete, setComplete] = useState(false)
  const promptRef = useRef(null)
  const completionRef = useRef(null)
  const moveFocus = useRef(false)

  const prefix = `session-exercise-${exercise.id}`
  const scenario = exercise.scenarios[index]
  const suggested = exercise.options.find((option) => option.id === scenario.answer)
  const selected = exercise.options.find((option) => option.id === choice)
  const reviewed = complete ? exercise.scenarios.length : index + (choice ? 1 : 0)
  const atStart = index === 0 && choice === null && !complete

  useEffect(() => {
    if (moveFocus.current) {
      const target = complete ? completionRef.current : promptRef.current
      target?.focus()
      moveFocus.current = false
    }
  }, [index, choice, complete])

  function advance() {
    if (!choice) return
    moveFocus.current = true
    setChoice(null)
    if (index === exercise.scenarios.length - 1) {
      setComplete(true)
    } else {
      setIndex((current) => current + 1)
    }
  }

  function restart() {
    moveFocus.current = true
    setIndex(0)
    setChoice(null)
    setComplete(false)
  }

  return (
    <section className="page-section page-section--paper session-exercise" aria-labelledby={`${prefix}-title`}>
      <div className="shell editorial-split">
        <div className="section-label">
          <p className="page-eyebrow">Try the workshop</p>
          <h2 id={`${prefix}-title`}>{exercise.title}</h2>
          <p>{exercise.introduction}</p>
          <p className="session-exercise__privacy">Your answers stay in this page’s memory. This exercise does not save or send them.</p>
        </div>

        <div className="session-exercise__card">
          <div className="session-exercise__progress">
            <label htmlFor={`${prefix}-progress`}>{reviewed} of {exercise.scenarios.length} scenarios reviewed</label>
            <progress id={`${prefix}-progress`} value={reviewed} max={exercise.scenarios.length} />
          </div>

          {complete ? (
            <div className="session-exercise__completion">
              <h3 ref={completionRef} tabIndex={-1}>You’ve reviewed all {exercise.scenarios.length} scenarios.</h3>
              <p>{exercise.completion}</p>
              <p>These suggested classifications support discussion. They are not a score, certification, or approval to use real information.</p>
              <button className="button button--primary" type="button" onClick={restart}>Restart exercise</button>
            </div>
          ) : (
            <>
              <p className="session-exercise__counter" id={`${prefix}-counter`}>Scenario {index + 1} of {exercise.scenarios.length}</p>
              <h3 className="session-exercise__prompt" ref={promptRef} tabIndex={-1} aria-describedby={`${prefix}-counter`}>{scenario.prompt}</h3>
              <fieldset className="session-exercise__choices">
                <legend>Choose a classification</legend>
                <div className="session-exercise__options">
                  {exercise.options.map((option) => (
                    <button
                      className={`session-exercise__option session-exercise__option--${option.id}${choice === option.id ? ' session-exercise__option--selected' : ''}`}
                      key={option.id}
                      type="button"
                      aria-pressed={choice === option.id}
                      onClick={() => setChoice(option.id)}
                    >
                      <strong>{option.label}</strong>
                      <span>{option.description}</span>
                      <span className="session-exercise__selected" aria-hidden="true">{choice === option.id ? 'Selected' : '\u00a0'}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="session-exercise__feedback" role="status" aria-live="polite" aria-atomic="true">
                {choice ? (
                  <>
                    <p className="session-exercise__answer">Suggested classification: <strong>{suggested.label}</strong></p>
                    <p>{choice === scenario.answer ? 'Your choice matches the suggestion for this example.' : `You chose ${selected.label}. Compare the reasoning, then decide what additional information you would ask for.`}</p>
                    <p>{scenario.reasoning}</p>
                  </>
                ) : <p>{exercise.hint}</p>}
              </div>

              <div className="session-exercise__actions">
                <button className="button button--primary" type="button" disabled={!choice} onClick={advance}>
                  {index === exercise.scenarios.length - 1 ? 'Finish exercise' : 'Next scenario'}
                </button>
                <button className="session-exercise__restart" type="button" disabled={atStart} onClick={restart}>Start again</button>
              </div>
            </>
          )}
          <p className="session-exercise__reminder">{exercise.reminder}</p>
        </div>
      </div>
    </section>
  )
}
