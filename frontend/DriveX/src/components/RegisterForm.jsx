import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from "../context/AuthContext.jsx";
import { registerUser } from "../api/tariffApi.js";

export default function RegisterForm() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        address: '',
        telephone: '',
        nic: '',
    });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev, [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const data = await registerUser(form);
            login(data.user, data.token);
            navigate('/dashboard', {replace:true})
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false)
        }

    }

    return(
        <div className="min-h-screen bg-cream flex items-center justify-center">
            <div className="bg-white border border-teal-700/10 rounded-xl shadow-sm p-8 w-full max-w-md">
                <h2 className="font-heading text-2xl text-teal-700 mb-1">
                    Welcome 
                </h2>
                <p className="text-teal-900/60 text-sm mb-6">
                    Create your DriveX account
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                        Username
                        <input 
                            type="text" name="username" value={form.username}
                            onChange={handleChange} required
                            className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                    </label>
                    <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                        Email
                        <input 
                            type="email" name="email" value={form.email}
                            onChange={handleChange} required
                            className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                        Password
                        <input 
                            type="password" name="password" value={form.password}
                            onChange={handleChange} required
                            className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                        Address
                        <input 
                            type="text" name="address" value={form.address}
                            onChange={handleChange} required
                            className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                        Telephone
                        <input 
                            type="tel" name="telephone" value={form.telephone}
                            onChange={handleChange} required
                            className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                        NIC
                        <input 
                            type="text" name="nic" value={form.nic}
                            onChange={handleChange} required
                            className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                    </label>

                    {error && <p className="text-red-600 text-sm">{error}</p>}

                    <button 
                        type="submit" disabled={loading}
                        className="mt-2 bg-teal-700 text-white font-medium rounded-md py-3 hover:bg-teal-500 disabled:bg-teal-700/40 disabled:cursor-not-allowed transition-colors">
                            {loading ? 'Sign Up...' : 'Sign Up'}
                    </button>

                    <p className="text-center text-sm text-teal-900/60">
                        Already have an account?{' '}
                        <a href="/login" className="text-teal-700 font-medium hover:underline">
                            Login
                        </a>
                    </p>

                </form>

            </div>
        </div>
    )

}