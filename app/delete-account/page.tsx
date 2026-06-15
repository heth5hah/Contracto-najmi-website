"use client";

import { useState } from "react";

export default function DeleteAccountPage() {
    const [email, setEmail] = useState("");
    const [reason, setReason] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (confirmation.toLowerCase() !== "delete my account") {
            alert("Please type 'DELETE MY ACCOUNT' to confirm");
            return;
        }
        // In a real app, this would call your backend API
        console.log("Account deletion requested for:", email);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="container-custom max-w-2xl">
                    <div className="card p-12 text-center">
                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg
                                className="w-10 h-10 text-blue-600"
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
                            Request Submitted
                        </h1>
                        <p className="text-lg text-slate-600 mb-6">
                            Your account deletion request has been received. We will process
                            your request within 7-10 business days.
                        </p>
                        <p className="text-slate-500">
                            You will receive a confirmation email at <strong>{email}</strong>{" "}
                            once your account has been deleted.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Page Header */}
            <div className="page-header">
                <div className="container-custom">
                    <h1 className="text-5xl font-bold mb-4">Delete Account</h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                        Request permanent deletion of your account and data
                    </p>
                </div>
            </div>

            {/* Delete Account Form */}
            <section className="py-20 bg-white">
                <div className="container-custom max-w-2xl">
                    <div className="card p-8 border-2 border-red-200">
                        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-8">
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-6 h-6 text-red-600 mt-1 flex-shrink-0"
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
                                <div>
                                    <h3 className="text-lg font-semibold text-red-900 mb-2">
                                        Warning: This action is permanent
                                    </h3>
                                    <ul className="text-sm text-red-800 space-y-1">
                                        <li>• All your personal data will be permanently deleted</li>
                                        <li>• Your order history will be removed</li>
                                        <li>• This action cannot be undone</li>
                                        <li>• You will need to create a new account to use our services again</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                                    placeholder="your@email.com"
                                />
                                <p className="text-sm text-slate-500 mt-2">
                                    Enter the email address associated with your account
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Reason for Deletion (Optional)
                                </label>
                                <textarea
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    rows={4}
                                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                                    placeholder="Help us improve by telling us why you're leaving..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Type "DELETE MY ACCOUNT" to confirm *
                                </label>
                                <input
                                    type="text"
                                    value={confirmation}
                                    onChange={(e) => setConfirmation(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 border-2 border-red-200 rounded-lg focus:border-red-500 focus:outline-none"
                                    placeholder="DELETE MY ACCOUNT"
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                                >
                                    Delete My Account
                                </button>
                                <a
                                    href="/"
                                    className="flex-1 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition-colors text-center"
                                >
                                    Cancel
                                </a>
                            </div>
                        </form>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-slate-600">
                            Need help? <a href="/contact" className="text-blue-600 hover:underline">Contact our support team</a>
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
