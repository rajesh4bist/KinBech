const DeleteConfirmationPassword = ({ step,
    setPassword,
    setStep,
    setError,
    deleting,
    password,
    handleDeleteAccount,
    error }) => {

    const handleChange = (e) => {
        setPassword(e.target.value)
        setError('')
    }

    return (
        <>
            {step === 'password' && (
                <form
                    className="account-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="delete-password-title"
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={handleDeleteAccount}
                >


                    <div className="account-modal-badge account-modal-badge-danger" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="4" y="11" width="16" height="10" rx="3" />
                            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                        </svg>
                    </div>


                    <span className="account-modal-step">Step 2 of 2</span>
                    <h3 id="delete-password-title">Confirm your password</h3>
                    <p>Enter your password to permanently delete your account. This cannot be undone.</p>

                    <label className="account-field">
                        <span>Password</span>
                        <input
                            type="password"
                            placeholder="Your password"
                            value={password}
                            onChange={handleChange}
                            autoFocus
                            required
                        />
                        <small className="account-error" aria-live="polite">{error}</small>
                    </label>

                    <div className="account-modal-actions">
                        <button
                            type="button"
                            className="account-btn account-btn-outline"
                            disabled={deleting}
                            onClick={() => {
                                setStep('confirm')
                                setPassword('')
                                setError('')
                            }}
                        >
                            Back
                        </button>

                        <button type="submit" className="account-btn account-btn-danger" disabled={deleting || !password}>
                            {deleting ? 'Deleting...' : 'Delete Account'}
                        </button>
                    </div>
                </form>
            )}
        </>
    )
}

export default DeleteConfirmationPassword