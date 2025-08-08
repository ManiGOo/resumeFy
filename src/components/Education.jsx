import { useEffect, useState } from "react";

export default function Education({ onChange, value = [] }) {
    const [educationList, setEducationList] = useState(value);
    const [newEdu, setNewEdu] = useState({ school: "", title: "", date: "" });
    const [editingIndex, setEditingIndex] = useState(null);

    // Send updates to parent whenever educationList changes
    useEffect(() => {
        onChange(educationList);
    }, [educationList, onChange]);

    const handleChange = (e) => {
        setNewEdu({ ...newEdu, [e.target.name]: e.target.value });
    };

    const handleAddOrUpdate = () => {
        if (editingIndex !== null) {
            const updated = [...educationList];
            updated[editingIndex] = newEdu;
            setEducationList(updated);
            setEditingIndex(null);
        } else {
            setEducationList([...educationList, newEdu]);
        }
        setNewEdu({ school: "", title: "", date: "" });
    };

    const handleEdit = (index) => {
        setNewEdu(educationList[index]);
        setEditingIndex(index);
    };

    const handleDelete = (index) => {
        setEducationList(educationList.filter((_, i) => i !== index));
    };

    return (
        <div>
            <h2 className="font-semibold mb-2">Education</h2>
            <input
                className="border p-2 w-full mb-2"
                name="school"
                placeholder="School Name"
                value={newEdu.school}
                onChange={handleChange}
            />
            <input
                className="border p-2 w-full mb-2"
                name="title"
                placeholder="Title of Study"
                value={newEdu.title}
                onChange={handleChange}
            />
            <input
                className="border p-2 w-full mb-2"
                name="date"
                placeholder="Date of Study"
                value={newEdu.date}
                onChange={handleChange}
            />
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={handleAddOrUpdate}
            >
                {editingIndex !== null ? "Update" : "Add"}
            </button>

            <ul className="space-y-2">
                {educationList.map((edu, index) => (
                    <li key={index} className="border p-3 rounded bg-gray-50">
                        <p><strong>School:</strong> {edu.school}</p>
                        <p><strong>Title:</strong> {edu.title}</p>
                        <p><strong>Date:</strong> {edu.date}</p>
                        <div className="flex gap-2 mt-2">
                            <button
                                className="bg-yellow-400 text-white px-2 py-1 rounded"
                                onClick={() => handleEdit(index)}
                            >
                                Edit
                            </button>
                            <button
                                className="bg-red-500 text-white px-2 py-1 rounded"
                                onClick={() => handleDelete(index)}
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
