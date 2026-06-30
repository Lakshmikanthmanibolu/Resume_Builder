import React, { useState, useEffect, useRef, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import ResumeTemplate from '../templates/ResumeTemplates';
import { FileText, Download, ArrowLeft, AlertCircle, Home } from 'lucide-react';

export default function PublicResume() {
  const { id } = useParams();
  const { API_URL } = useContext(AuthContext);
  const componentRef = useRef();

  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPublicResume = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`${API_URL}/resumes/${id}`);
        if (res.data.success) {
          setResumeData(res.data.data);
        } else {
          setError('Resume not found or inaccessible.');
        }
      } catch (err) {
        console.error('Fetch public resume error:', err);
        setError('The resume you are trying to view does not exist or has been made private.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPublicResume();
    }
  }, [id, API_URL]);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: resumeData ? `${resumeData.name}_Resume` : 'Resume',
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-slate-400 font-semibold text-sm">Loading resume...</span>
        </div>
      </div>
    );
  }

  if (error || !resumeData) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center text-red-500">
            <AlertCircle size={32} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Unable to View Resume</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{error}</p>
          </div>
          <div className="flex justify-center space-x-4 pt-2">
            <Link
              to="/"
              className="flex items-center space-x-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold transition-all"
            >
              <Home size={14} />
              <span>Go Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col justify-start relative">
      {/* Top Floating Control Bar - hidden during print */}
      <div className="no-print bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/80 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-lg text-white">
            <FileText size={18} />
          </div>
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            Viewing {resumeData.name}'s Resume
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold shadow-md active:scale-95 transition-all"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Main resume viewing frame */}
      <div className="flex-1 p-6 md:p-12 overflow-y-auto flex items-start justify-center">
        <div className="w-full max-w-[800px] bg-white text-slate-800 shadow-xl border border-slate-200 dark:border-slate-800 rounded p-1 md:p-3 print-clean print:border-none">
          <div ref={componentRef} className="print-clean">
            <ResumeTemplate data={resumeData} templateId={resumeData.templateId} colorTheme={resumeData.colorTheme} />
          </div>
        </div>
      </div>
    </div>
  );
}
