import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { 
  FileText, Plus, Edit3, Eye, Trash2, Link2, 
  Calendar, AlertCircle, RefreshCw, Check
} from 'lucide-react';

export default function Dashboard() {
  const { user, API_URL } = useContext(AuthContext);
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const fetchResumes = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`${API_URL}/resumes`);
      if (res.data.success) {
        setResumes(res.data.data);
      } else {
        setError('Failed to fetch resumes');
      }
    } catch (err) {
      console.error('Error fetching resumes:', err);
      setError(err.response?.data?.error || 'Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, [API_URL]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await axios.delete(`${API_URL}/resumes/${id}`);
      if (res.data.success) {
        setResumes(prev => prev.filter(r => r._id !== id));
      } else {
        alert(res.data.error || 'Failed to delete resume');
      }
    } catch (err) {
      console.error('Error deleting resume:', err);
      alert(err.response?.data?.error || 'Failed to connect to server');
    }
  };

  const handleCopyLink = (id) => {
    const shareUrl = `${window.location.origin}/resume/${id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="min-h-[calc(100vh-76px)] px-6 py-10 max-w-7xl mx-auto">
      {/* Upper header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-8 border-b border-slate-200/50 dark:border-slate-800/80 mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            My Resumes
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Build, edit, and share templates for your next career step
          </p>
        </div>

        <Link
          to="/builder"
          className="flex items-center justify-center space-x-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-95 transition-all text-sm self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>Create New Resume</span>
        </Link>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-500 dark:text-red-400 rounded-xl flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <AlertCircle size={18} className="flex-shrink-0" />
            <span>{error}</span>
          </div>
          <button 
            onClick={fetchResumes}
            className="flex items-center space-x-1 hover:text-red-400 p-1.5 rounded-lg border border-red-500/10"
          >
            <RefreshCw size={14} className="animate-spin-slow" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 animate-pulse h-56 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-6 w-2/3 bg-slate-300 dark:bg-slate-800 rounded-md"></div>
                <div className="h-4 w-1/2 bg-slate-300 dark:bg-slate-800 rounded-md"></div>
              </div>
              <div className="h-10 w-full bg-slate-300 dark:bg-slate-800 rounded-md mt-6"></div>
            </div>
          ))}
        </div>
      ) : resumes.length === 0 ? (
        <div className="text-center py-20 glass-panel border border-slate-200/50 dark:border-slate-800/80 rounded-2xl max-w-xl mx-auto bg-white/40 dark:bg-slate-900/30">
          <div className="mx-auto w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 mb-4">
            <FileText size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">No resumes found</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto text-sm">
            Create your very first resume to land your dream role.
          </p>
          <Link
            to="/builder"
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold text-sm shadow-md mt-6 transition-all"
          >
            <Plus size={16} />
            <span>Create First Resume</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map(resume => (
            <div 
              key={resume._id} 
              className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between hover:shadow-lg dark:hover:border-slate-700/50 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full uppercase tracking-wider">
                    {resume.templateId || 'Classic'}
                  </span>
                  <div className="flex items-center space-x-1 text-slate-400">
                    <Calendar size={13} />
                    <span className="text-xs">
                      {new Date(resume.updatedAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white truncate mb-1">
                  {resume.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {resume.name}
                </p>
                <p className="text-xs text-slate-400 truncate mt-1">
                  {resume.email}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <div className="flex space-x-2">
                  <Link
                    to={`/builder/${resume._id}`}
                    className="p-2 text-slate-500 hover:text-blue-500 dark:text-slate-400 dark:hover:text-blue-400 bg-slate-100 dark:bg-slate-800/50 hover:bg-blue-500/10 rounded-lg transition-all"
                    title="Edit Resume"
                  >
                    <Edit3 size={16} />
                  </Link>

                  <Link
                    to={`/resume/${resume._id}`}
                    target="_blank"
                    className="p-2 text-slate-500 hover:text-green-500 dark:text-slate-400 dark:hover:text-green-400 bg-slate-100 dark:bg-slate-800/50 hover:bg-green-500/10 rounded-lg transition-all"
                    title="Preview Link"
                  >
                    <Eye size={16} />
                  </Link>

                  <button
                    onClick={() => handleCopyLink(resume._id)}
                    className="p-2 text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 bg-slate-100 dark:bg-slate-800/50 hover:bg-indigo-500/10 rounded-lg transition-all relative"
                    title="Copy Share Link"
                  >
                    {copiedId === resume._id ? <Check size={16} className="text-indigo-500" /> : <Link2 size={16} />}
                  </button>
                </div>

                <button
                  onClick={() => handleDelete(resume._id)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                  title="Delete Resume"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
