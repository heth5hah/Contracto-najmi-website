"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [token, setToken] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const client = supabase;
        if (!client) {
            setError("Authentication service is not configured.");
            return;
        }

        const handleAuth = async () => {
            // Check for error parameters in the URL first
            const urlError = searchParams.get("error");
            const urlErrorDescription = searchParams.get("error_description");
            if (urlError || urlErrorDescription) {
                setError(urlErrorDescription || urlError || "An error occurred with the reset link.");
                return;
            }

            // 1. Check if we already have a session established
            const { data: { session } } = await client.auth.getSession();
            if (session?.user) {
                setEmail(session.user.email || "");
                return;
            }

            // 2. Check if there is a token_hash parameter in the URL (cross-client verification)
            const tokenHash = searchParams.get("token_hash");
            if (tokenHash) {
                setLoading(true);
                try {
                    const { data, error: verifyError } = await client.auth.verifyOtp({
                        token_hash: tokenHash,
                        type: "recovery"
                    });
                    if (verifyError) {
                        setError(verifyError.message);
                    } else if (data?.session?.user) {
                        setEmail(data.session.user.email || "");
                    }
                } catch (err: any) {
                    setError(err.message || "Failed to verify recovery token.");
                } finally {
                    setLoading(false);
                }
                return;
            }

            // 3. Check if there are traditional email and token parameters
            const emailParam = searchParams.get("email");
            const tokenParam = searchParams.get("token");
            if (emailParam && tokenParam) {
                setLoading(true);
                try {
                    const { data, error: verifyError } = await client.auth.verifyOtp({
                        email: emailParam,
                        token: tokenParam,
                        type: "recovery"
                    });
                    if (verifyError) {
                        setError(verifyError.message);
                    } else if (data?.session?.user) {
                        setEmail(data.session.user.email || "");
                    }
                } catch (err: any) {
                    setError(err.message || "Failed to verify recovery token.");
                } finally {
                    setLoading(false);
                }
                return;
            }

            // 4. Check if there is a PKCE code in query parameters
            const code = searchParams.get("code");
            if (code) {
                setLoading(true);
                try {
                    const { data, error: exchangeError } = await client.auth.exchangeCodeForSession(code);
                    if (exchangeError) {
                        setError(exchangeError.message);
                    } else if (data?.session?.user) {
                        setEmail(data.session.user.email || "");
                    }
                } catch (err: any) {
                    setError(err.message || "Failed to exchange recovery code.");
                } finally {
                    setLoading(false);
                }
                return;
            }

            // 5. Check if we are in implicit flow (hash contains access_token)
            if (typeof window !== "undefined" && window.location.hash.includes("access_token=")) {
                setLoading(true);
                // Wait briefly for Supabase JS client to parse the hash and establish the session
                setTimeout(async () => {
                    const { data: { session: hashSession } } = await client.auth.getSession();
                    if (hashSession?.user) {
                        setEmail(hashSession.user.email || "");
                    } else {
                        setError("Could not parse the recovery link. Please try clicking the link in your email again.");
                    }
                    setLoading(false);
                }, 1000);
            } else {
                if (!emailParam && !tokenParam) {
                    setError("No active recovery session found. Please request a new password reset link from the mobile app.");
                }
            }
        };

        handleAuth();

        // Subscribe to auth state changes to capture recovery session
        const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
            if (session?.user) {
                setEmail(session.user.email || "");
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [searchParams]);

    const getPasswordStrength = (password: string) => {
        if (password.length === 0) return { strength: 0, label: "", color: "" };
        if (password.length < 6) return { strength: 1, label: "Weak", color: "bg-red-500" };
        if (password.length < 10) return { strength: 2, label: "Medium", color: "bg-yellow-500" };
        if (password.length >= 10 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
            return { strength: 3, label: "Strong", color: "bg-green-500" };
        }
        return { strength: 2, label: "Medium", color: "bg-yellow-500" };
    };

    const passwordStrength = getPasswordStrength(newPassword);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!supabase) {
            setError("Authentication service is not configured.");
            return;
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.user) {
            setError("No active recovery session found. Please request a new password reset link from the mobile app.");
            return;
        }

        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);
        try {
            const { error: updateError } = await supabase.auth.updateUser({
                password: newPassword
            });

            if (updateError) {
                setError(updateError.message);
                setLoading(false);
                return;
            }

            setSuccess(true);
            setLoading(false);

            // Log out the user to ensure a clean state
            await supabase.auth.signOut();

            // Redirect to home/login page after 3 seconds
            setTimeout(() => {
                router.push("/");
            }, 3000);
        } catch (err: any) {
            setError(err.message || "An error occurred while updating the password.");
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-green-50 to-blue-50">
                <div className="container-custom max-w-md">
                    <div className="card p-8 text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg
                                className="w-10 h-10 text-green-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-4">
                            Password Reset Successful!
                        </h1>
                        <p className="text-slate-600 mb-6">
                            Your password has been successfully reset. You can now log in with your new password.
                        </p>
                        <p className="text-sm text-slate-500">
                            Redirecting to homepage in 3 seconds...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container-custom max-w-md">
                <div className="card p-8">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg
                                className="w-8 h-8 text-blue-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">
                            Reset Your Password
                        </h1>
                        <p className="text-slate-600">
                            Enter your new password below
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email (read-only) */}
                        {email ? (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        readOnly
                                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg bg-slate-50 text-slate-600 focus:outline-none"
                                    />
                                </div>

                                {/* New Password */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        New Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="Enter new password"
                                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none text-slate-800"
                                            required
                                            suppressHydrationWarning
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                                            suppressHydrationWarning
                                        >
                                            {showPassword ? (
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                                </svg>
                                            ) : (
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>

                                    {/* Password Strength Indicator */}
                                    {newPassword && (
                                        <div className="mt-2">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full transition-all ${passwordStrength.color}`}
                                                        style={{ width: `${(passwordStrength.strength / 3) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="text-sm font-medium text-slate-600">
                                                    {passwordStrength.label}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500">
                                                Use at least 10 characters with uppercase and numbers for a strong password
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Confirm Password
                                    </label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm new password"
                                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none text-slate-800"
                                        required
                                        suppressHydrationWarning
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full btn btn-primary justify-center disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    suppressHydrationWarning
                                >
                                    {loading ? (
                                        <>
                                            <svg
                                                className="animate-spin w-5 h-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                />
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                />
                                            </svg>
                                            Resetting Password...
                                        </>
                                    ) : (
                                        "Reset Password"
                                    )}
                                </button>
                            </>
                        ) : (
                            <div className="text-center py-4 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 p-6">
                                <svg
                                    className="w-12 h-12 text-slate-400 mx-auto mb-3"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                    />
                                </svg>
                                <p className="text-slate-600 text-sm font-medium">
                                    No active recovery session verified. Please make sure to open the link from your password reset email.
                                </p>
                            </div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3">
                                <svg
                                    className="w-5 h-5 text-red-600 mt-0.5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                                <p className="text-sm text-red-800">{error}</p>
                            </div>
                        )}

                        {/* Back to Home */}
                        <div className="text-center">
                            <Link
                                href="/"
                                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                            >
                                ← Back to Home
                            </Link>
                        </div>
                    </form>
                </div>

                {/* Security Info */}
                <div className="mt-6 p-4 bg-emerald-50 border-2 border-emerald-200 rounded-lg">
                    <p className="text-sm text-emerald-800">
                        <strong>Security Note:</strong> This page is connected to our secure authentication service. Your new password will be encrypted and updated instantly.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-600">Loading...</p>
                </div>
            </div>
        }>
            <ResetPasswordForm />
        </Suspense>
    );
}

