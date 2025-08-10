/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Stack, TextField, Typography } from '@mui/material'
import React, { useRef } from 'react'
import { useController, type Control, type RegisterOptions } from 'react-hook-form'

interface VerifyOtpFieldProps {
  name: string
  control: Control<any>
  rules?: RegisterOptions
  disabled?: boolean
  length?: number // default 6
}

export function VerifyOtpField({
  name,
  control,
  rules,
  disabled = false,
  length = 6,
}: VerifyOtpFieldProps) {
  const {
    field: { value = '', onChange },
    fieldState: { invalid, error },
  } = useController({ name, control, rules })

  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const val = e.target.value.replace(/\D/g, '').slice(-1)
    const newValue = value.split('')
    newValue[index] = val
    const joined = newValue.join('').padEnd(length, '')
    onChange(joined)
    if (val && index < length - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      const newValue = value.split('')
      if (!value[index] && index > 0) {
        newValue[index - 1] = ''
        inputsRef.current[index - 1]?.focus()
      }
      newValue[index] = ''
      onChange(newValue.join('').padEnd(length, ''))
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    if (paste.length === length) {
      onChange(paste)
      paste.split('').forEach((char, i) => {
        if (inputsRef.current[i]) inputsRef.current[i]!.value = char
      })
      inputsRef.current[length - 1]?.focus()
      e.preventDefault()
    }
  }

  return (
    <Stack spacing={1}>
      <Box>
        <Stack direction="row" spacing={1} justifyContent="space-between">
          {[...Array(length)].map((_, i) => (
            <TextField
              key={i}
              inputRef={(el) => (inputsRef.current[i] = el)}
              type="text"
              inputProps={{
                maxLength: 1,
                style: {
                  textAlign: 'center',
                  fontSize: '1.25rem',
                  fontWeight: 500,
                },
              }}
              value={value[i] || ''}
              disabled={disabled}
              error={invalid}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e, i)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, i)}
              onPaste={handlePaste}
              sx={{
                width: 56,
                '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
                  WebkitAppearance: 'none',
                  margin: 0,
                },
                '& input[type=number]': {
                  MozAppearance: 'textfield',
                },
              }}
            />
          ))}
        </Stack>
      </Box>
      {invalid && (
        <Typography variant="body2" color="error">
          {error?.message}
        </Typography>
      )}
    </Stack>
  )
}
