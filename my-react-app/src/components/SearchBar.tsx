import React from 'react'

interface Props {
  value?: string
  onChange: (v: string) => void
}

const SearchBar: React.FC<Props> = ({ value = '', onChange }) => {
  return (
    <div className="w-full">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search games..."
        className="w-full px-4 py-2 rounded bg-neutral-900 border border-neutral-800 text-sm"
      />
    </div>
  )
}

export default SearchBar
