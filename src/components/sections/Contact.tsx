import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { personal, socialLinks } from '../../data/personal'

const contactLinks = [
  socialLinks.find((link) => link.label === 'LinkedIn'),
  socialLinks.find((link) => link.label === 'GitHub'),
  socialLinks.find((link) => link.label === 'Instagram'),
].filter((link): link is NonNullable<typeof link> => Boolean(link))
import type {
  FormErrors,
  FormField,
  FormStatus,
  FormValues,
} from '../../types'
import { Reveal } from '../common/Reveal'
import { Button } from '../ui/Button'
import { SocialLinks } from '../ui/SocialLinks'

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!emailPattern.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) {
    errors.message = 'Please tell me a little more — at least 10 characters.'
  }

  return errors
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')
  const [showEmailFallback, setShowEmailFallback] = useState(false)

  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()

  const handleChange =
    (field: FormField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setValues((current) => ({ ...current, [field]: value }))

      if (errors[field]) {
        setErrors((current) => {
          const next = { ...current }
          delete next[field]
          return next
        })
      }

      if (status === 'error' || status === 'success') {
        setStatus('idle')
        setFeedback('')
        setShowEmailFallback(false)
      }
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFeedback('Please check the highlighted fields and try again.')
      setShowEmailFallback(false)
      return
    }

    if (!endpoint) {
      setStatus('error')
      setFeedback("The contact form isn't connected yet. You can reach me directly by email.")
      setShowEmailFallback(true)
      return
    }

    setStatus('submitting')
    setFeedback('')
    setShowEmailFallback(false)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `Portfolio enquiry — ${values.subject.trim()}`,
          _gotcha: '',
        }),
      })

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`)
      }

      setStatus('success')
      setFeedback('Thank you — your message has been sent. I will get back to you soon.')
      setValues(initialValues)
    } catch {
      setStatus('error')
      setFeedback('Your message could not be sent. Please try again, or reach me by email.')
      setShowEmailFallback(true)
    }
  }

  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal className="text-left">
            <div className="contact-intro">
              <Sparkles className="contact-intro-icon" aria-hidden="true" />
              <h2 className="contact-intro-title">Get in Touch</h2>
              <p className="contact-intro-subtitle">I&apos;d love to hear from you!</p>
              <p className="contact-intro-description">
                Have a question, collaboration idea, or opportunity? Feel free to reach out.
                I&apos;d be happy to hear from you!
              </p>

              <a href={`mailto:${personal.email}`} className="contact-intro-email">
                <Mail size={18} aria-hidden="true" />
                <span>{personal.email}</span>
              </a>

              <SocialLinks
                links={contactLinks}
                className="mt-8 justify-start"
                label="Contact social links"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form className="contact-panel" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="form-label">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    required
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="form-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="form-label">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    required
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="form-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="form-label">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="What would you like to talk about?"
                  value={values.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  required
                />
                {errors.subject ? (
                  <p id="contact-subject-error" className="form-error">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="form-label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className="form-input resize-y"
                  placeholder="A little about your idea, role, or question…"
                  value={values.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  required
                />
                {errors.message ? (
                  <p id="contact-message-error" className="form-error">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="mt-5 flex justify-end">
                <Button
                  type="submit"
                  disabled={status === 'submitting'}
                  icon={
                    status === 'submitting' ? (
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                    ) : (
                      <Send size={15} aria-hidden="true" />
                    )
                  }
                  iconPosition="left"
                  className="w-full sm:w-auto"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                </Button>
              </div>

              {status === 'success' || status === 'error' ? (
                <div
                  className={`form-status mt-5 ${
                    status === 'success' ? 'form-status--success' : 'form-status--error'
                  }`}
                  role={status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  {status === 'success' ? (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <div>
                    <p>{feedback}</p>
                    {status === 'error' && showEmailFallback ? (
                      <a
                        href={`mailto:${personal.email}`}
                        className="mt-1 inline-block font-medium underline underline-offset-4"
                      >
                        Email me directly
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
