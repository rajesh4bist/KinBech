import axios from "axios"
import { useState } from "react";

const UpdatePassword = ({ profile, passwords, setError, setResponseMessage, passwordsMismatch, onSuccess }) => {

    const [updating, setUpdating] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setUpdating(true);
        setError('');
        setResponseMessage('');
        try {
            const response = await axios.put('http://localhost:8080/users/updatePassword', {
                email: profile.email,
                password: passwords.current,
                nextPassword: passwords.next,
                confirmPassword: passwords.confirm
            });
            setResponseMessage(response.data);
            onSuccess();
        } catch (error) {
            setError(error.response?.data || 'Unable to connect to the server. Please try again later!');
        } finally {
            setUpdating(false);
        }
    }

    return (
        <>
            <button
                type="submit"
                className="account-btn account-btn-primary"
                onClick={handleSubmit}
                disabled={updating || passwordsMismatch || Object.values(passwords).some(p => !p)} >

                {updating ? 'Updating...  ' : 'Update Password'}
                {/* Update Password */}
            </button>
        </>
    )
}
export default UpdatePassword;
