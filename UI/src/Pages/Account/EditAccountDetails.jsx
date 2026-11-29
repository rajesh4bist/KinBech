import { useState } from 'react'
import { createPortal } from 'react-dom'
import axios from 'axios'

const EditDetails = ({ profile, setProfile, onSaved }) => {
    const [step, setStep] = useState(null) // null | 'verify' | 'edit'

    const [password, setPassword] = useState('')
    const [verifyError, setVerifyError] = useState('')
    const [verifying, setVerifying] = useState(false)

    const [form, setForm] = useState({ name: '', email: '' })
    const [saveError, setSaveError] = useState('')
    const [saving, setSaving] = useState(false)

    const close = () => {
        setStep(null)
        setPassword('')
        setVerifyError('')
        setSaveError('')
    }

    const handleVerify = async (e) => {
        e.preventDefault()
        setVerifying(true)
        setVerifyError('')
        try {
            // TODO (yours): verify the password with your backend. If it's wrong, throw so we land in catch.
            const response = await axios.post('http://localhost:8080/users/verifyPassword', {
                currentEmail: profile.email,
                password
            })
            setForm({ name: profile.name, email: profile.email })
            // setPassword('')
            setStep('edit')
        } catch (err) {
            setVerifyError(err.response?.data || 'Incorrect password')
        } finally {
            setVerifying(false)
            console.log(profile);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSave = async (e) => {
        e.preventDefault()
        setSaving(true)
        setSaveError('')
        try {
            // TODO (yours): save to your backend and use what the server sends back
            const res = await axios.put('http://localhost:8080/users/editAccount', {
                currentEmail: profile.email,
                name: form.name,
                password
            })
            const updated = res.data
            // const updated = { ...profile, ...form } // temporary: updates the screen only


            localStorage.setItem('userName', updated.name)
            localStorage.setItem('userEmail', updated.email)

            setProfile(updated)
            onSaved?.(updated) // optional: lets the parent react, e.g. refresh the header name
            close()
        } catch (err) {
            setSaveError(err.response?.data || "Couldn't save your changes.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <>
            <button type="button" className="account-btn account-btn-primary" onClick={() => setStep('verify')}>
                Edit Account
            </button>

            {step &&
                createPortal(
                    <>
                        {/* Step 1: verify password */}
                        {step === 'verify' && (
                            <div className="account-modal-overlay" onClick={close}>
                                <form
                                    className="account-modal account-modal-safe"
                                    role="dialog"
                                    aria-modal="true"
                                    aria-labelledby="verify-title"
                                    onClick={(e) => e.stopPropagation()}
                                    onSubmit={handleVerify}
                                >
                                    <div className="account-modal-badge" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="4" y="11" width="16" height="10" rx="3" />
                                            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                                        </svg>
                                    </div>
                                    <h3 id="verify-title">Confirm it's you</h3>
                                    <p>For your security, enter your password to edit your account details.</p>
                                    <label className="account-field">
                                        <span>Password</span>
                                        <input
                                            type="password"
                                            placeholder="Your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            autoFocus
                                            required
                                        />
                                        <small className="account-error" aria-live="polite">{verifyError}</small>
                                    </label>
                                    <div className="account-modal-actions">
                                        <button type="button" className="account-btn account-btn-outline" onClick={close}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="account-btn account-btn-primary" disabled={verifying || !password}>
                                            {verifying ? 'Verifying...' : 'Verify'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Step 2: edit details (clicking outside does NOT close it, so edits aren't lost by accident) */}
                        {step === 'edit' && (
                            <div className="account-modal-overlay">
                                <form
                                    className="account-modal account-modal-safe account-modal-lg"
                                    role="dialog"
                                    aria-modal="true"
                                    aria-labelledby="edit-title"
                                    onSubmit={handleSave}
                                >
                                    <div className="account-modal-badge" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 20h9" />
                                            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                        </svg>
                                    </div>
                                    <h3 id="edit-title">Edit Account</h3>
                                    <p>Update your details below, then press Save to apply the changes.</p>
                                    <div className="account-modal-fields">
                                        <label className="account-field">
                                            <span>Full Name</span>
                                            <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
                                        </label>
                                        <label className="account-field">
                                            <span>Email Address</span>
                                            <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={handleChange} required />
                                        </label>
                                    </div>
                                    <small className="account-error" aria-live="polite">{saveError}</small>
                                    <div className="account-modal-actions">
                                        <button type="button" className="account-btn account-btn-outline" onClick={close}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="account-btn account-btn-primary" disabled={saving}>
                                            {saving ? 'Saving...' : 'Save Changes'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </>,
                    document.querySelector('.account-page-main') ?? document.body
                )}
        </>
    )
}
export default EditDetails