import { CKEditor } from '@ckeditor/ckeditor5-react'
import { FormControl, FormHelperText, Typography } from '@mui/material'
import { DecoupledEditor, type EditorConfig } from 'ckeditor5'
import 'ckeditor5/ckeditor5.css'
import { useEffect, useRef, useState } from 'react'
import { useController, type Control, type FieldValues } from 'react-hook-form'
import { editorConfig } from './config'

interface CKEditorFieldProps {
  name: string
  control: Control<FieldValues>
  label?: string
  disabled?: boolean
  onChange?: (data: string) => void
}

interface UploadLoader {
  file: Promise<File>
}

interface EditorWithPlugins {
  plugins: {
    get: (name: string) => {
      createUploadAdapter: (loader: UploadLoader) => unknown
    }
  }
}

interface EditorWithUI {
  ui: {
    view: {
      toolbar: { element: HTMLElement }
      menuBarView: { element: HTMLElement }
    }
  }
}

export function CKEditorField({
  name,
  control,
  label,
  disabled = false,
  onChange,
}: CKEditorFieldProps) {
  const editorContainerRef = useRef<HTMLDivElement | null>(null)
  const editorMenuBarRef = useRef<HTMLDivElement | null>(null)
  const editorToolbarRef = useRef<HTMLDivElement | null>(null)
  const editorRef = useRef<HTMLDivElement | null>(null)
  const [isLayoutReady, setIsLayoutReady] = useState(false)

  const {
    field: { value, onChange: controllerOnChange, onBlur, ref },
    fieldState: { invalid, error },
  } = useController({
    name,
    control,
  })

  useEffect(() => {
    setIsLayoutReady(true)
    return () => setIsLayoutReady(false)
  }, [])

  function uploadAdapter(loader: UploadLoader) {
    return {
      upload: () =>
        new Promise<{ default: string }>((resolve, reject) => {
          loader.file
            .then((file) => {
              const formData = new FormData()
              formData.append('thumbnail', file)

              // Giả sử anh gọi API upload trả về { url: string }
              // Thay đoạn dưới bằng api thực tế
              // uploadApi.upload(formData).then(res => ...)
              setTimeout(() => {
                resolve({ default: 'https://fakeimage.com/myimage.jpg' })
              }, 1000)
            })
            .catch(reject)
        }),
    }
  }

  function uploadAdapterPlugin(editor: EditorWithPlugins) {
    const fileRepository = editor.plugins.get('FileRepository')
    fileRepository.createUploadAdapter = (loader: UploadLoader) => {
      return uploadAdapter(loader)
    }
  }

  return (
    <FormControl fullWidth size="medium" error={invalid}>
      {label && (
        <Typography gutterBottom variant="body2" fontWeight={600} color="text.secondary">
          {label}
        </Typography>
      )}

      <div className="main-container">
        <div
          className="editor-container editor-container_document-editor editor-container_include-style"
          ref={editorContainerRef}
        >
          <div className="editor-container__menu-bar" ref={editorMenuBarRef} />
          <div className="editor-container__toolbar" ref={editorToolbarRef} />
          <div className="editor-container__editor-wrapper">
            <div className="editor-container__editor">
              <div ref={editorRef}>
                {isLayoutReady && (
                  <CKEditor
                    disabled={disabled}
                    editor={DecoupledEditor}
                    config={
                      {
                        ...editorConfig,
                        extraPlugins: [uploadAdapterPlugin],
                      } as EditorConfig
                    }
                    data={value}
                    onReady={(editor) => {
                      const ed = editor as EditorWithUI
                      editorToolbarRef.current?.appendChild(ed.ui.view.toolbar.element)
                      editorMenuBarRef.current?.appendChild(ed.ui.view.menuBarView.element)
                    }}
                    onAfterDestroy={() => {
                      Array.from(editorToolbarRef.current?.children || []).forEach((child) =>
                        child.remove(),
                      )
                      Array.from(editorMenuBarRef.current?.children || []).forEach((child) =>
                        child.remove(),
                      )
                    }}
                    onChange={(_event, editor) => {
                      const data = editor.getData()
                      controllerOnChange(data)
                      onChange?.(data)
                    }}
                    onBlur={onBlur}
                    ref={ref}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {invalid && <FormHelperText error>{error?.message}</FormHelperText>}
    </FormControl>
  )
}
