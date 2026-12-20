import { createRoot } from 'react-dom/client'
import { trackPage } from '../analytics'
import { DigitalCard } from './DigitalCard'
import '../styles.css'
import './card.css'

trackPage()
createRoot(document.getElementById('root')!).render(<DigitalCard />)
