import { useEffect, useState } from "react";

export default function GeneralInfo({ onChange, value = {} }) {
    const [info, setInfo] = useState({
        name: value.name || "",
        email: value.email || "",
        phone: value.phone || "",
    });

    // Whenever `info` changes, send it up to parent
    useEffect(() => {
        onChange(info);
    }, [info, onChange]);

    return (
        <div>
            <h2 className="font-semibold mb-2">General Info</h2>
            <input 
                className="border p-2 w-full mb-2"
                placeholder="Name"
                value={info.name}
                onChange={(e) => setInfo({ ...info, name: e.target.value })}
            />
            <input 
                className="border p-2 w-full mb-2"
                placeholder="Email"
                value={info.email}
                onChange={(e) => setInfo({ ...info, email: e.target.value })}
            />
            <input 
                className="border p-2 w-full mb-2"
                placeholder="Phone"
                value={info.phone}
                onChange={(e) => setInfo({ ...info, phone: e.target.value })}
            />
        </div>
    );
}
