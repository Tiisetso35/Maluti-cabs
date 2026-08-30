import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^(\+266\s?)?[5-8]\d{3}\s?\d{4}$/

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

function validate(form) {
  const errors = {}

  if (!form.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (form.fullName.trim().length < 3) {
    errors.fullName = 'Name should be at least 3 characters.'
  }

  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!form.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (!PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = 'Use a Lesotho number, e.g. 5812 3456 or +266 5812 3456.'
  }

  if (!form.subject.trim()) {
    errors.subject = 'Please add a subject.'
  }

  if (!form.message.trim()) {
    errors.message = 'Please write a short message.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // useEffect demo: re-validate touched fields live as the user types,
  // so errors clear the moment they are fixed instead of waiting for submit.
  useEffect(() => {
    if (Object.keys(touched).length === 0) return
    const nextErrors = validate(form)
    setErrors((prev) => {
      const filtered = {}
      Object.keys(touched).forEach((field) => {
        if (nextErrors[field]) filtered[field] = nextErrors[field]
      })
      return filtered
    })
  }, [form, touched])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
    })

    if (Object.keys(validationErrors).length === 0) {
      // No page refresh: this just swaps in-page state.
      setSubmitted(true)
      setForm(INITIAL_FORM)
      setTouched({})
      setErrors({})
    }
  }

  return (
    <>
      <Header />

      <section className="contact-hero">
        <div className="container">
          <p className="eyebrow">Get in touch</p>
          <h1>Let's plan your ride.</h1>
          <p className="lead">
            Have a question about a route, a booking for a group, or a
            mountain trip that needs a 4x4? Send us a message and a
            dispatcher will call you back.
          </p>
        </div>
      </section>

      <section className="contact-wrap">
        <div className="container contact-grid">
          <div>
            <div className="contact-info__item">
              <h4>Phone</h4>
              <p>+266 63311757</p>
            </div>
            <div className="contact-info__item">
              <h4>Email</h4>
              <p>book@malotcabs.co.ls</p>
            </div>
            <div className="contact-info__item">
              <h4>Office</h4>
              <p>Kingsway Road, Maseru 100</p>
            </div>
            <div className="contact-info__item">
              <h4>Hours</h4>
              <p>Dispatch open 24/7</p>
            </div>
          </div>

          <div className="form-card">
            {submitted && (
              <div className="confirmation" role="status">
                <strong>Message sent.</strong>
                Thanks — a Maloti Cabs dispatcher will call you back shortly.
              </div>
            )}

            <form noValidate onSubmit={handleSubmit}>
              <div className="field-row form-row">
                <div className={`field ${errors.fullName ? 'has-error' : ''}`}>
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Palesa Mokoena"
                  />
                  {errors.fullName && (
                    <p className="field__error">{errors.fullName}</p>
                  )}
                </div>

                <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="5812 3456"
                  />
                  {errors.phone ? (
                    <p className="field__error">{errors.phone}</p>
                  ) : (
                    <p className="field__hint">
                      8-digit Lesotho number, with or without +266
                    </p>
                  )}
                </div>
              </div>

              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="field__error">{errors.email}</p>}
              </div>

              <div className={`field ${errors.subject ? 'has-error' : ''}`}>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Airport pickup this Friday"
                />
                {errors.subject && (
                  <p className="field__error">{errors.subject}</p>
                )}
              </div>

              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us your pickup point, destination and time."
                />
                {errors.message ? (
                  <p className="field__error">{errors.message}</p>
                ) : (
                  <p className="field__hint">
                    {form.message.trim().length}/10 characters minimum
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-primary">
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Contact
