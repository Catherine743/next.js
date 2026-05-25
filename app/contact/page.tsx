"use client"

import { useState } from "react"

export default function Contact() {
    const [userForm, setUserForm] = useState({
        name: "",
        email: "",
        message: "",
    })

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-5 py-10">
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800">
                        Contact Us
                    </h1>

                    <p className="text-gray-500 mt-3">
                        We'd love to hear from you. Send your questions or feedback.
                    </p>
                </div>

                {/* Form */}
                <form

                    className="space-y-6"
                >
                    {/* Name */}
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"


                            placeholder="Enter your name"
                            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"


                            placeholder="Enter your email"
                            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Message
                        </label>

                        <textarea
                            rows={5}
                            name="message"


                            placeholder="Write your message..."
                            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                            required
                        />
                    </div>

                    {/* Terms */}
                    <p className="text-sm text-gray-500">
                        By submitting this form, you agree to our terms and
                        conditions.
                    </p>

                    {/* Button */}
                    <div className="text-right">
                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition duration-300"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}