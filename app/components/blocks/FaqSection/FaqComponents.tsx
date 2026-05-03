"use client"
import React, { useState } from 'react'

function Question({ question, answer }: { question: string; answer: string }) {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer border-b border-gray-200 py-4"
        >
            {/* Question Row */}
            <div className="flex items-center justify-between gap-4">
                <h2 className="text-base font-medium text-gray-800">{question}</h2>
                <span className="text-xl font-light text-gray-500 select-none">
                    {isOpen ? "−" : "+"}
                </span>
            </div>

            {/* Answer */}
            {isOpen && (
                <p className="m-3 text-sm text-gray-500 leading-relaxed">
                    {answer}
                </p>
            )}
        </div>
    )
}

export default Question