/* eslint-disable @typescript-eslint/no-explicit-any */
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import { Box, Button, Typography, styled } from '@mui/material'
import { useSnackbar } from 'notistack'
import React from 'react'
import { useController, type Control } from 'react-hook-form'

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
})

interface UploadFieldProps {
  name: string
  control: Control<any>
  label?: string
  aspectRatio?: string
  disabled?: boolean
}

export function UploadField({
  name,
  control,
  label = 'Upload file',
  aspectRatio = '16/9',
  disabled = false,
}: UploadFieldProps) {
  const [preview, setPreview] = React.useState('')
  const { enqueueSnackbar } = useSnackbar()

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      enqueueSnackbar('Kích thước file không được vượt quá 5MB!', { variant: 'error' })
      return
    }

    if (!file.type.startsWith('image/')) {
      enqueueSnackbar('Chỉ hỗ trợ file ảnh!', { variant: 'error' })
      return
    }

    const previewURL = URL.createObjectURL(file)
    setPreview(previewURL)
    onChange(file)
  }

  React.useEffect(() => {
    if (
      !preview &&
      value &&
      typeof value === 'object' &&
      'url' in value &&
      typeof value.url === 'string'
    ) {
      setPreview(value.url)
    }
  }, [value, preview])

  return (
    <Box>
      <Box mb={2}>
        <Button
          variant="contained"
          startIcon={<CloudUploadIcon />}
          color={error ? 'error' : 'primary'}
          component="label"
          disabled={disabled}
        >
          {label}
          <VisuallyHiddenInput
            type="file"
            accept="image/*"
            onChange={handleChange}
            disabled={disabled}
            aria-label={label}
          />
        </Button>
      </Box>

      <Box
        sx={{
          width: '100%',
          aspectRatio,
          border: '1px solid',
          borderColor: error ? 'error.main' : 'grey.300',
          borderRadius: 2,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#fafafa',
        }}
      >
        {preview ? (
          <Box
            component="img"
            src={preview}
            alt="preview"
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <CloudUploadIcon sx={{ fontSize: 64, color: error ? 'error.main' : 'primary.main' }} />
        )}
      </Box>

      {error && (
        <Typography variant="caption" color="error" sx={{ mt: 0.5, pl: '14px', display: 'block' }}>
          {error.message}
        </Typography>
      )}
    </Box>
  )
}
