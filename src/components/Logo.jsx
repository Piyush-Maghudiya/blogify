import React from 'react'
import nlogo from './nlogo.png'

function Logo({ width = '2000px',height = '60px' }) {
  return (
    <div>
      <img src={nlogo} alt="logo" style={{ width,height }} />
    </div>
  )
}

export default Logo