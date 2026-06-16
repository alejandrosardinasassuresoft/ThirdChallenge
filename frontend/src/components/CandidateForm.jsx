import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { InputText } from 'primereact/inputtext'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { FileUpload } from 'primereact/fileupload'
import { Toast } from 'primereact/toast'
import { createCandidate, uploadCv } from '../services/api'

const ENGLISH_LEVELS = [
  { label: 'A1', value: 0 },
  { label: 'A2', value: 1 },
  { label: 'B1', value: 2 },
  { label: 'B2', value: 3 },
  { label: 'C1', value: 4 },
  { label: 'C2', value: 5 },
]

export default function CandidateForm() {
  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm()
  const [cvFile, setCvFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const toast = useRef(null)
  const englishLevel = watch('english_level')

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      const result = await createCandidate(data)
      if (cvFile) {
        await uploadCv(result.id, cvFile)
      }
      toast.current.show({ severity: 'success', summary: 'Success', detail: 'Application submitted successfully!' })
      reset()
      setCvFile(null)
    } catch (err) {
      const msg = err.response?.data?.errors?.join(', ') || err.response?.data?.error || 'Submission failed'
      toast.current.show({ severity: 'error', summary: 'Error', detail: msg })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="form-container">
      <Toast ref={toast} />
      <h1 className="form-title">Job Application</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
        <div className="field">
          <label htmlFor="name">Name *</label>
          <InputText id="name" {...register('name', { required: 'Name is required' })} />
          {errors.name && <small className="p-error">{errors.name.message}</small>}
        </div>

        <div className="field">
          <label htmlFor="email">Email *</label>
          <InputText id="email" {...register('email', {
            required: 'Email is required',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
          })} />
          {errors.email && <small className="p-error">{errors.email.message}</small>}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone</label>
          <InputText id="phone" {...register('phone')} />
        </div>

        <div className="field">
          <label htmlFor="age">Age</label>
          <InputText id="age" {...register('age')} />
        </div>

        <div className="field">
          <label htmlFor="country">Country</label>
          <InputText id="country" {...register('country')} />
        </div>

        <div className="field">
          <label htmlFor="city">City</label>
          <InputText id="city" {...register('city')} />
        </div>

        <div className="field">
          <label htmlFor="english_level">English Level</label>
          <Dropdown
            id="english_level"
            options={ENGLISH_LEVELS}
            value={englishLevel}
            onChange={(e) => setValue('english_level', e.value)}
            placeholder="Select level"
          />
        </div>

        <div className="field">
          <label>CV (PDF only)</label>
          <FileUpload
            mode="basic"
            accept=".pdf"
            maxFileSize={5000000}
            onSelect={(e) => setCvFile(e.files[0])}
            onClear={() => setCvFile(null)}
            chooseLabel={cvFile ? cvFile.name : 'Choose CV'}
            className="p-button-outlined"
          />
        </div>

        <Button type="submit" label="Submit Application" icon="pi pi-check" loading={submitting} />
      </form>
    </div>
  )
}
