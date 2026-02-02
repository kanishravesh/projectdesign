
import { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import Mermaid from '../components/Mermaid';
import ThemeContext from '../context/ThemeContext';
import { 
  Download, Cpu, Loader2, Wand2, History, 
  Edit2, Save, X, ChevronRight 
} from 'lucide-react';

export default function Dashboard() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editCode, setEditCode] = useState('');
  
  const { theme } = useContext(ThemeContext); 

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await api.get('/projects');
      setHistory(data);
    } catch (err) { console.error("Failed to load history"); }
  };

  const generatePlan = async () => {
    if (!prompt) return;
    setLoading(true); setIsEditing(false);
    try {
      const { data } = await api.post('/ai/generate', { description: prompt });
      setResult(data);
      setEditCode(data.diagramCode);
      fetchHistory();
    } catch (err) { alert('Failed to generate.'); } 
    finally { setLoading(false); }
  };

  const loadProject = (project) => {
    setResult(project);
    setEditCode(project.diagramCode);
    setIsEditing(false);
    setPrompt('');
  };

  const saveEdits = async () => {
    try {
      const updatedProject = { ...result, diagramCode: editCode };
      setResult(updatedProject);
      setIsEditing(false);
      if (result._id) {
        await api.put(`/projects/${result._id}`, { diagramCode: editCode });
        fetchHistory();
      }
    } catch (err) { alert("Failed to save changes"); }
  };

  const downloadDiagram = () => {
    const svg = document.querySelector('.mermaid svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(result.title || 'architecture').replace(/[^a-z0-9]/gi, '_').toLowerCase()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-background dark:bg-slate-950 transition-colors duration-300">
      
      {/* SIDEBAR */}
      <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col hidden md:flex transition-colors duration-300">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <History size={16} /> Recent Projects
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {history.length === 0 && (
            <p className="text-xs text-center text-slate-400 mt-10">No projects yet</p>
          )}
          {history.map((item) => (
            <button
              key={item._id}
              onClick={() => loadProject(item)}
              className={`w-full text-left p-3 rounded-lg text-sm transition-colors flex justify-between items-center group ${
                result?._id === item._id 
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-medium' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="truncate">{item.title}</span>
              {result?._id === item._id && <ChevronRight size={14} />}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        
        {!result ? (
          <div className="max-w-2xl mx-auto mt-10 animate-fade-in">
            <div className="text-center mb-10">
              <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Wand2 className="text-primary h-8 w-8" />
              </div>
              <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Architect AI</h1>
              <p className="text-slate-500 dark:text-slate-400">Describe a system, and I'll diagram it for you.</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 transition-colors duration-300">
              <textarea
                className="w-full h-32 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all"
                placeholder="e.g. A streaming service like Netflix using Microservices..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button
                onClick={generatePlan}
                disabled={loading || !prompt}
                className="w-full mt-4 btn-primary flex items-center justify-center gap-2 h-12"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Cpu size={20} />}
                {loading ? 'Analyzing Requirements...' : 'Generate Architecture'}
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto pb-20 animate-fade-in">
            
            {/* Toolbar */}
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
              <div>
                <button onClick={() => setResult(null)} className="text-xs text-slate-400 hover:text-primary mb-1">
                  ← Back to Generator
                </button>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">{result.title}</h1>
              </div>
              
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 rounded-lg flex gap-2 items-center text-sm font-medium">
                      <X size={16} /> Cancel
                    </button>
                    <button onClick={saveEdits} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex gap-2 items-center text-sm font-medium shadow-sm">
                      <Save size={16} /> Save Changes
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg flex gap-2 items-center text-sm font-medium shadow-sm transition-colors">
                      <Edit2 size={16} /> Edit Diagram
                    </button>
                    <button onClick={downloadDiagram} className="px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg flex gap-2 items-center text-sm font-medium shadow-sm">
                      <Download size={16} /> Export SVG
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* DIAGRAM AREA */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
              {isEditing ? (
                <div className="p-0">
                  <div className="bg-slate-100 dark:bg-slate-800 px-4 py-2 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 font-mono">
                    Mermaid.js Editor
                  </div>
                  <textarea
                    value={editCode}
                    onChange={(e) => setEditCode(e.target.value)}
                    className="w-full h-[500px] p-4 font-mono text-sm bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none resize-y"
                    spellCheck="false"
                  />
                </div>
              ) : (
                <div className="p-6 overflow-x-auto">
                  {/* We pass a key to force re-render when theme changes */}
                  <div key={theme}>
                    <Mermaid chart={result.diagramCode} />
                  </div>
                </div>
              )}
            </div>

            {/* INFO CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="md:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
                <h3 className="font-semibold text-slate-800 dark:text-white mb-3">System Description</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">{result.description}</p>
                <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800">
                  <h4 className="font-medium text-slate-700 dark:text-slate-200 text-sm mb-2">AI Analysis</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed italic">"{result.aiResponse}"</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm h-fit transition-colors">
                <h3 className="font-semibold text-slate-800 dark:text-white mb-3">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {result.techStack.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs rounded-md font-medium border border-blue-100 dark:border-blue-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}