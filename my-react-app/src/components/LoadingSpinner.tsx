import React from 'react'

const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center h-40">
    <div className="w-8 h-8 rounded-full border-4 border-t-neon border-transparent animate-spin" />
  </div>
)

export default LoadingSpinner
