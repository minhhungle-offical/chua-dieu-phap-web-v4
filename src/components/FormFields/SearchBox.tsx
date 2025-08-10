import SearchIcon from '@mui/icons-material/Search'
import { InputAdornment, TextField } from '@mui/material'
import React, { useMemo } from 'react'
import { debounce } from 'lodash'

interface SearchBoxProps {
  placeholder?: string
  onSearchChange?: (value: string) => void
}

export function SearchBox({ placeholder = 'Search...', onSearchChange }: SearchBoxProps) {
  const debouncedChange = useMemo(
    () =>
      debounce((event: React.ChangeEvent<HTMLInputElement>) => {
        onSearchChange?.(event.target.value)
      }, 600),
    [onSearchChange],
  )

  return (
    <TextField
      fullWidth
      placeholder={placeholder}
      onChange={debouncedChange}
      InputProps={{
        'aria-label': 'search',
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
    />
  )
}
