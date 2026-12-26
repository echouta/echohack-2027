"use client";

import { useState, useEffect } from 'react';
import Papa from 'papaparse';

interface OptionProps {
    select_name: string
    file: string
    default_val?: string | undefined
    value_key?: string | undefined
    option_multiple?: boolean
}

export default function CSVOptions({ select_name, file, default_val, value_key, option_multiple }: OptionProps) {
    const [options, setOptions] = useState<string[]>([]);
    const [selectedValue, setSelectedValue] = useState<string>('');

    useEffect(() => {
        const fetchCsvOptions = async () => {
            try {
                const filePath = await fetch(file)
                const fileContent = await filePath.text()
                Papa.parse<string[]>(fileContent, {
                    header: false,
                    skipEmptyLines: true,
                    complete: (results) => {
                        const parsedOptions = results.data
                            .map((row) => row[0]);

                        setOptions(parsedOptions);
                    },
                });

            } catch (error) {
                console.error('Error loading CSV:', error);
            }
        };
        fetchCsvOptions();
    }, [file])


    return (
        <select
            name={select_name} defaultValue={default_val} id={select_name} key={value_key} multiple={option_multiple ?? false} onChange={(e) => setSelectedValue(e.target.value)}
            className="bg-white text-black p-1"
            required
        >
            <option value="" disabled>
                Select an option...
            </option>
            {
                options.map((item, index) => (
                    <option key={index} value={item}>{item}</option>
                ))
            }
        </select>
    )
}