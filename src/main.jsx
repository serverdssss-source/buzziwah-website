import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Copy protection (with the user-select rules in index.css). Form fields are
// left alone so visitors can still copy and paste in what they type. Right-click
// is blocked only on images and videos, so "Open link in new tab" keeps working.
const FORM_FIELD = 'input, textarea, select, [contenteditable="true"]'
const closest = (target, selector) => target instanceof Element && target.closest(selector)
const blockOutsideFields = (e) => { if (!closest(e.target, FORM_FIELD)) e.preventDefault() }
document.addEventListener('copy', blockOutsideFields)
document.addEventListener('cut', blockOutsideFields)
document.addEventListener('contextmenu', (e) => { if (closest(e.target, 'img, video, picture')) e.preventDefault() })
document.addEventListener('dragstart', (e) => { if (closest(e.target, 'img, video, picture')) e.preventDefault() })

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)