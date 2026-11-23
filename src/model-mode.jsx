import React, { createContext, useContext, useState } from 'react'

const ModelMode = createContext(null)
const choices = [['male', 'Male'], ['female', 'Female']]

export function ModelModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try { return localStorage.getItem('gavena-model-mode') === 'female' ? 'female' : 'male' }
    catch { return 'male' }
  })

  const select = value => {
    setMode(value)
    try { localStorage.setItem('gavena-model-mode', value) } catch {}
  }

  return <ModelMode.Provider value={{ mode, select }}>{children}</ModelMode.Provider>
}

export const useModelMode = () => useContext(ModelMode).mode

export function ModelModeSwitch() {
  const { mode, select } = useContext(ModelMode)
  return <div className="model-mode" role="group" aria-label="Mannequin view">
    {choices.map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => select(value)}>{label}</button>)}
  </div>
}
