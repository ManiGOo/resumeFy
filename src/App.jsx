import { useEffect, useState, useRef } from "react";
import "./App.css";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import { useReactToPrint } from "react-to-print";

export default function App() {
  const [generalInfo, setGeneralInfo] = useState({});
  const [educationInfo, setEducationInfo] = useState([]);
  const [experience, setExperienceInfo] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("darkMode");
    if (stored === null) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return JSON.parse(stored); // always parse string
  });

  const cvRef = useRef();

  // Apply or remove the dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode)); // always store as string
  }, [darkMode]);

  // Load CV data
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("cv-data"));
    if (savedData) {
      setGeneralInfo(savedData.generalInfo || {});
      setEducationInfo(savedData.educationInfo || []);
      setExperienceInfo(savedData.experience || []);
    }
    setHasLoaded(true);
  }, []);

  // Save CV data whenever it changes
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem(
        "cv-data",
        JSON.stringify({ generalInfo, educationInfo, experience })
      );
    }
  }, [generalInfo, educationInfo, experience, hasLoaded]);

  // Print handler
  const handlePrint = useReactToPrint({
    contentRef: cvRef,
    documentTitle: "CV_Resume",
  });

  const handleDarkMode = () => {
    setDarkMode((prev) => !prev); // just toggle state
  };

  return (
    <div>
      <div className="min-h-screen bg-white text-black dark:bg-zinc-900 dark:text-white p-4 transition-colors duration-500">
        {/* Dark mode toggle */}
        {/* <button
          onClick={handleDarkMode}
          className="mb-4 px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 dark:bg-yellow-400 dark:text-black transition-colors duration-300"
        >
          Toggle {darkMode ? "Light" : "Dark"} Mode
        </button> */}

        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-gray-100 dark:bg-zinc-800 transition-colors duration-500">
          {/* Input side */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md space-y-6 transition-colors duration-500">
            <h1 className="text-2xl font-bold animate-typewriter overflow-hidden whitespace-nowrap border-r-2 border-black dark:border-white">
              CV Builder (input)
            </h1>
            <GeneralInfo onChange={setGeneralInfo} value={generalInfo} />
            <Education onChange={setEducationInfo} value={educationInfo} />
            <Experience onChange={setExperienceInfo} value={experience} />

            <button
              onClick={handlePrint}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mt-4"
            >
              🖨️ Print CV / save as PDF
            </button>
            <button
              onClick={() => {
                localStorage.clear();
                setGeneralInfo({});
                setEducationInfo([]);
                setExperienceInfo([]);
              }}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mt-2"
            >
              🗑️ Clear All Data
            </button>
          </div>

          {/* Output side */}
          <div
            ref={cvRef}
            className="bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-md font-sans text-gray-900 dark:text-gray-100 max-w-3xl mx-auto transition-colors duration-500"
          >
            {/* Header */}
            <div className="border-b-2 border-gray-300 dark:border-gray-600 pb-4 mb-6">
              <h1 className="text-3xl font-bold tracking-wide">
                {generalInfo.name || "Your Name"}
              </h1>
              <p className="text-sm mt-2">
                {generalInfo.email || "you@example.com"} •{" "}
                {generalInfo.phone || "123-456-7890"}
              </p>
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold border-b border-gray-300 dark:border-gray-600 pb-1 mb-3 uppercase tracking-wide">
                Education
              </h2>
              {educationInfo.length > 0 ? (
                educationInfo.map((edu, idx) => (
                  <div key={idx} className="mb-3">
                    <p className="font-bold">{edu.school}</p>
                    <p className="italic">{edu.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {edu.date}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">No education added yet.</p>
              )}
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-xl font-semibold border-b border-gray-300 dark:border-gray-600 pb-1 mb-3 uppercase tracking-wide">
                Experience
              </h2>
              {experience.length > 0 ? (
                experience.map((exp, idx) => (
                  <div key={idx} className="mb-4">
                    <p className="font-bold">{exp.company}</p>
                    <p className="italic">{exp.position}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {exp.from} – {exp.to}
                    </p>
                    <p className="mt-1">{exp.responsibilities}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">No experience added yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
