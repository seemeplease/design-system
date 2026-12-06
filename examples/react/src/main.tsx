import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ABIcon,
  AfricanAmericanManAtLaptop,
  ThreeXArrowsOneAboveTargetLineFill,
  ThreePeopleInAMeeting,
} from '@seemeplease/inclusive-images/react'

function App() {
  return (
    <main>
      <h1>Inclusive Images in React</h1>
      <p data-test="ink">
        <ThreeXArrowsOneAboveTargetLineFill size={48} color="#3e9392" />
      </p>
      <p data-test="ink-again">
        <ThreeXArrowsOneAboveTargetLineFill size={48} />
      </p>
      <button type="button" data-test="button">
        <ThreeXArrowsOneAboveTargetLineFill decorative size={20} /> Accessibility settings
      </button>
      <p data-test="fixed">
        <ABIcon size={48} />
      </p>
      <p data-test="line">
        <ThreePeopleInAMeeting size={64} strokeWidth={1.5} />
      </p>
      <figure data-test="illustration">
        <AfricanAmericanManAtLaptop width={400} />
      </figure>
      <figure data-test="illustration-label">
        <AfricanAmericanManAtLaptop height={120} label="Our team, working from home" />
      </figure>
    </main>
  )
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
