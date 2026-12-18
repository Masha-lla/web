import React from 'react'
import { createRoot } from 'react-dom/client'
import { TokenSelectModal } from './src/components/TokenSelectModal'
import './src/components/SwapWidget.css'
createRoot(document.getElementById('root')!).render(<div className="ssw-widget"><TokenSelectModal isOpen onClose={() => {}} onSelect={() => {}} allowShapeshiftRedirect /><p style={{position:'fixed',bottom:0,left:0,zIndex:10000,background:'#172033',color:'white',margin:0,padding:'8px 16px',fontFamily:'sans-serif'}}>Local production token picker · simulated assets · search whitespace regression</p></div>)
