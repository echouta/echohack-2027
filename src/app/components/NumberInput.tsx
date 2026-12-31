"use client"

import { useState, ChangeEvent } from "react";

interface NumInputProps {
    form_name: string
    min?: number
    max?: number
    step?: number
}

export default function NumberInput({ form_name, min, max, step }: NumInputProps) {

    const [value, setValue] = useState<number | "">("");
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setValue(val === "" ? "" : Number(val));
    };

    return (
        <input
            type='number'
            name={form_name}
            className="bg-white text-black p-1"
            min={min?.toString() ?? "1"}
            max={max?.toString() ?? "100"}
            step={step?.toString() ?? "1"}
            value={value ?? ''}
            onChange={handleChange}
            required
        />
    )
}