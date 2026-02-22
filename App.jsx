import React, { useState } from 'react'
import OpenAI from 'openai'

const openai = new OpenAI({
    dangerouslyAllowBrowser: true
})


export default function App() {
    const [userInput, setUserInput] = useState('') 
    const [language, setLanguage] = useState('French')
    const [translation, setTranslation] = useState('')
    const [isThinking, setIsThinking] = useState(false)

    async function handleTranslate() {
        if (!userInput) return
        setIsThinking(true)
        try {
            const response = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: `Translate text to ${language}` },
                    { role: "user", content: userInput }
                ],
                max_tokens: 300,
                temperature: 1
            })
            setTranslation(response.choices.message.content)
        } catch (err) {
            setTranslation("Error: Could not reach Polly.")
        } finally {
            setIsThinking(false)
        }
    }

    return (
        <div className="app-container">
            <header className="header">
                <img src="assets/parrot.png" className="logo" alt="Polly" />
                <h1>PollyGlot</h1>
                <p>Perfect translation every time</p>
            </header>

            <main className="content">
                <textarea 
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Type text to translate..."
                />
                
                <div className="language-selection">
                    {['French', 'Spanish', 'Japanese'].map(lang => (
                        <label key={lang}>
                            <input 
                                type="radio" 
                                name="lang" 
                                checked={language === lang} 
                                onChange={() => setLanguage(lang)} 
                            />
                            {/* Reordered: Flag comes first, then the Name */}
                            <img 
                                src={`assets/${lang === 'Japanese' ? 'jpn' : lang.toLowerCase().slice(0, 2)}-flag.png`} 
                                alt="" 
                                className="flag-icon"
                            />
                            <span>{lang}</span>
                        </label>
                    ))}
                </div>

                <button id="translate-btn" onClick={handleTranslate} disabled={isThinking}>
                    {isThinking ? 'Thinking...' : 'Translate'}
                </button>

                <div className="output-area">
                    <h3>Your translation:</h3>
                    <div className="output-box">{translation}</div>
                </div>
            </main>
        </div>
    )
}
