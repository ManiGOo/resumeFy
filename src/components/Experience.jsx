import { useState, useEffect } from "react";

export default function Experience({ onChange, value = [] }) {
    const [experienceList, setExperienceList] = useState(value);
    const [newExp, setNewExp] = useState({
        company: "", 
        position: "", 
        responsibilities: "",
        from: "",
        to: "",
    });
    const [editingIndex, setEditingIndex] = useState(null);
    
    useEffect(() => {
        onChange(experienceList);
    }, [experienceList, onChange]);

    const handleChange = (e) => {
        setNewExp({ ...newExp, [e.target.name]: e.target.value });
    };

    const handleAddOrUpdate = () => {
        if (editingIndex !== null) {
            const updated = [...experienceList];
            updated[editingIndex] = newExp;
            setExperienceList(updated);
            setEditingIndex(null);
        } else {
            setExperienceList([...experienceList, newExp]);
        }
        setNewExp({
            company: "", 
            position: "", 
            responsibilities: "",
            from: "",
            to: "",        
        });
    };

    const handleEdit = (index) => {
        setNewExp(experienceList[index]);
        setEditingIndex(index);
    };

    const handleDelete = (index) => {
        setExperienceList(experienceList.filter((_, i) => i !== index));
    };

    return (
        <div>
            <h2 className="font-semibold mb-2">Experience</h2>
            
            <input
                className="border p-2 w-full mb-2" 
                name="company"
                placeholder="Company Name"
                value={newExp.company}
                onChange={handleChange}
            />
            <input 
                className="border p-2 w-full mb-2" 
                name="position"
                placeholder="Position"
                value={newExp.position}
                onChange={handleChange}
            />
            <input 
                className="border p-2 w-full mb-2" 
                name="responsibilities"
                placeholder="Responsibilities"
                value={newExp.responsibilities}
                onChange={handleChange}
            />
            <input 
                className="border p-2 w-full mb-2" 
                name="from"
                placeholder="From Date"
                value={newExp.from}
                onChange={handleChange}
            />
            <input 
                className="border p-2 w-full mb-2" 
                name="to"
                placeholder="To Date"
                value={newExp.to}
                onChange={handleChange}
            />
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={handleAddOrUpdate}
            >
                {editingIndex !== null ? "Update" : "Add"}
            </button>

            <ul className="space-y-2">
                {experienceList.map((exp, index) => (
                    <li key={index} className="border p-3 rounded bg-gray-50">
                        <p><strong>Company:</strong> {exp.company}</p>
                        <p><strong>Position:</strong> {exp.position}</p>
                        <p><strong>Responsibilities:</strong> {exp.responsibilities}</p>
                        <p><strong>From:</strong> {exp.from} <strong>To:</strong> {exp.to}</p>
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
