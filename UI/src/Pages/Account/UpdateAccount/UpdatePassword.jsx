import axios from "axios"
import { useState } from "react";

const UpdatePassword = ({ profile, passwords, setResponseMessage }) => {

    const [updating, setUpdating] = useState(true);

    const handleSubmit = async (e) => {
        setUpdating(false);
        try {
            const response = axios.put('http://localhost:8080/users/updatePassword', {
                email: profile.email,
                password: passwords.current,
                nextPassword: passwords.next,
                confirmPassword: passwords.confirm
            });
            setResponseMessage(response.data);
        } catch (error) {
            setError(error.response?.data || "Unable to connect to server");
        } finally {
            setUpdating(true);
        }
    }

    return (
        <>
            <button type="submit" className="account-btn account-btn-primary" onClick={handleSubmit} disabled={updating}>
                {updating ? 'Update Password' : 'Updating...'}
                {/* Update Password */}
            </button>
        </>
    )
}
export default UpdatePassword
