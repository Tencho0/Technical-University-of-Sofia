import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { useState, type FormEvent } from 'react'
import { CATEGORIES, CATEGORY_LABELS, type Category, type MemoryInput } from '../types/memory'
import MemoryCard from './MemoryCard'

interface FormValues {
  title: string
  description: string
  imageUrl: string
  memoryDate: string
  location: string
  category: Category | ''
}

type FormErrors = Partial<Record<keyof FormValues, string>>

interface MemoryFormProps {
  initialValues?: MemoryInput
  submitLabel: string
  isSaving: boolean
  saveFailed: boolean
  onSubmit: (memory: MemoryInput) => void
  onCancel: () => void
}

const emptyValues: FormValues = {
  title: '',
  description: '',
  imageUrl: '',
  memoryDate: '',
  location: '',
  category: '',
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.title.trim()) errors.title = 'Add a title.'
  else if (values.title.length > 100) errors.title = 'Keep the title under 100 characters.'

  if (!/^https?:\/\/\S+$/i.test(values.imageUrl.trim()))
    errors.imageUrl = 'Paste a link to a photo that starts with https://'

  if (!values.memoryDate) errors.memoryDate = 'Pick the day it happened.'

  if (!values.category) errors.category = 'Choose a category.'

  if (values.location.length > 100) errors.location = 'Keep the place under 100 characters.'

  if (!values.description.trim()) errors.description = 'Write a few words about this memory.'
  else if (values.description.length > 1000) errors.description = 'Keep the description under 1000 characters.'

  return errors
}

/** One form for both creating and editing a memory */
export default function MemoryForm(props: MemoryFormProps) {
  const { initialValues, submitLabel, isSaving, saveFailed, onSubmit, onCancel } = props

  const [values, setValues] = useState<FormValues>(
    initialValues ? { ...initialValues, location: initialValues.location ?? '' } : emptyValues,
  )
  const [submitted, setSubmitted] = useState(false)

  // Errors appear after the first save attempt and then update while typing
  const errors = submitted ? validate(values) : {}

  function field(name: keyof FormValues) {
    return {
      name,
      value: values[name],
      onChange: (e: { target: { value: string } }) => setValues({ ...values, [name]: e.target.value }),
      error: Boolean(errors[name]),
      helperText: errors[name],
      fullWidth: true,
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(validate(values)).length > 0 || values.category === '') return

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      imageUrl: values.imageUrl.trim(),
      memoryDate: values.memoryDate,
      location: values.location.trim() || null,
      category: values.category,
    })
  }

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 rounded-[14px] border-b-2 border-dashed border-line bg-white p-6 shadow-[0_12px_28px_-16px_rgb(27_42_65/0.3)] sm:p-9"
      >
        <TextField label="Title" required {...field('title')} />
        <TextField
          label="Photo link"
          required
          placeholder="https://"
          {...field('imageUrl')}
          helperText={errors.imageUrl ?? 'A link to an image online, for example from your photo cloud.'}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <TextField label="Date" type="date" required {...field('memoryDate')} slotProps={{ inputLabel: { shrink: true } }} />
          <TextField label="Category" select required {...field('category')}>
            {CATEGORIES.map((category) => (
              <MenuItem key={category} value={category}>
                {CATEGORY_LABELS[category]}
              </MenuItem>
            ))}
          </TextField>
        </div>

        <TextField label="Place" placeholder="City, country" {...field('location')} />
        <TextField label="Description" required multiline minRows={5} {...field('description')} />

        {saveFailed && (
          <Alert severity="error">
            The memory wasn't saved. Check that the backend is running, then try again.
          </Alert>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <Button type="submit" variant="contained" size="large" loading={isSaving}>
            {submitLabel}
          </Button>
          <Button type="button" size="large" onClick={onCancel} sx={{ color: 'var(--ink-slate)' }}>
            Cancel
          </Button>
        </div>
      </form>

      <aside className="mx-auto w-full max-w-[300px] lg:sticky lg:top-28" aria-label="Preview">
        <p className="mb-5 text-center text-sm text-slate">How it will look in your diary</p>
        <MemoryCard memory={{ ...values, category: values.category || undefined }} tilt={-2} />
      </aside>
    </div>
  )
}
