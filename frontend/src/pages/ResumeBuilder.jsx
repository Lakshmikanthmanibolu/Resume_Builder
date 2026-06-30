import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import ResumeTemplate, { templatesList } from '../templates/ResumeTemplates';
import { 
  User, Mail, Phone, MapPin, Briefcase, GraduationCap, 
  Settings, Save, Download, Plus, Trash2, ArrowLeft,
  ChevronRight, Sparkles, Code, FolderGit, AlertCircle
} from 'lucide-react';

const PRESET_COLORS = [
  '#2563eb', // Royal Blue
  '#78350f', // Warm Brown
  '#059669', // Emerald Green
  '#4f46e5', // Indigo
  '#7c3aed', // Purple
  '#e11d48', // Rose
  '#475569'  // Slate
];

export default function ResumeBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token, API_URL } = useContext(AuthContext);
  const componentRef = useRef();

  // Active form section accordion state
  const [activeTab, setActiveTab] = useState('personal');
  const [mobileMode, setMobileMode] = useState('edit'); // 'edit' or 'preview'
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form State
  const [title, setTitle] = useState('My Resume');
  const [templateId, setTemplateId] = useState('classic');
  const [colorTheme, setColorTheme] = useState('#2563eb');
  const [personalDetails, setPersonalDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    jobTitle: '',
    summary: ''
  });
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');

  // Load existing resume data if editing
  useEffect(() => {
    if (!id) return;

    const fetchResume = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`${API_URL}/resumes/${id}`);
        if (res.data.success) {
          const r = res.data.data;
          setTitle(r.title || 'My Resume');
          setTemplateId(r.templateId || 'classic');
          setColorTheme(r.colorTheme || '#2563eb');
          setPersonalDetails({
            name: r.name || '',
            email: r.email || '',
            phone: r.phone || '',
            address: r.address || '',
            jobTitle: r.jobTitle || '',
            summary: r.summary || ''
          });
          setEducation(r.education || []);
          setExperience(r.experience || []);
          setProjects(r.projects || []);
          setSkills(r.skills || []);
        } else {
          setError('Failed to fetch resume details');
        }
      } catch (err) {
        console.error('Fetch resume error:', err);
        setError('Error loading resume details. It may have been deleted or does not exist.');
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id, API_URL]);

  // Sync axios header if token exists
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, [token]);

  // Form helpers
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalDetails(prev => ({ ...prev, [name]: value }));
  };

  // Education CRUD
  const addEducation = () => {
    setEducation(prev => [...prev, { degree: '', institution: '', year: '' }]);
  };
  const removeEducation = (index) => {
    setEducation(prev => prev.filter((_, i) => i !== index));
  };
  const updateEducation = (index, field, value) => {
    setEducation(prev => prev.map((edu, i) => i === index ? { ...edu, [field]: value } : edu));
  };

  // Experience CRUD
  const addExperience = () => {
    setExperience(prev => [...prev, { company: '', role: '', duration: '', description: '' }]);
  };
  const removeExperience = (index) => {
    setExperience(prev => prev.filter((_, i) => i !== index));
  };
  const updateExperience = (index, field, value) => {
    setExperience(prev => prev.map((exp, i) => i === index ? { ...exp, [field]: value } : exp));
  };

  // Projects CRUD
  const addProject = () => {
    setProjects(prev => [...prev, { title: '', description: '', link: '' }]);
  };
  const removeProject = (index) => {
    setProjects(prev => prev.filter((_, i) => i !== index));
  };
  const updateProject = (index, field, value) => {
    setProjects(prev => prev.map((proj, i) => i === index ? { ...proj, [field]: value } : proj));
  };

  // Skills handlers
  const handleAddSkill = (e) => {
    e.preventDefault();
    const clean = skillInput.trim();
    if (clean && !skills.includes(clean)) {
      setSkills(prev => [...prev, clean]);
      setSkillInput('');
    }
  };
  const removeSkill = (index) => {
    setSkills(prev => prev.filter((_, i) => i !== index));
  };

  // PDF Download print hook
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `${personalDetails.name || 'Resume'}_${title}`,
  });

  // Cloud Save
  const handleSave = async () => {
    setError('');
    setSuccess('');

    // Pre-validations
    if (!personalDetails.name.trim()) {
      setError('Full Name is required to save');
      setActiveTab('personal');
      return;
    }
    if (!personalDetails.email.trim()) {
      setError('Email is required to save');
      setActiveTab('personal');
      return;
    }
    if (!personalDetails.phone.trim()) {
      setError('Phone is required to save');
      setActiveTab('personal');
      return;
    }
    if (!personalDetails.address.trim()) {
      setError('Address is required to save');
      setActiveTab('personal');
      return;
    }

    if (!user) {
      setError('You must sign in to save your resume to the cloud.');
      return;
    }

    setSaveLoading(true);

    const payload = {
      title,
      templateId,
      colorTheme,
      ...personalDetails,
      education,
      experience,
      projects,
      skills
    };

    try {
      if (id) {
        // Update
        const res = await axios.put(`${API_URL}/resumes/${id}`, payload);
        if (res.data.success) {
          setSuccess('Resume updated successfully in cloud!');
          setTimeout(() => setSuccess(''), 3000);
        }
      } else {
        // Create
        const res = await axios.post(`${API_URL}/resumes`, payload);
        if (res.data.success) {
          setSuccess('Resume created and saved successfully!');
          setTimeout(() => {
            setSuccess('');
            navigate(`/builder/${res.data.data._id}`);
          }, 1500);
        }
      }
    } catch (err) {
      console.error('Save resume error:', err);
      const errors = err.response?.data?.errors;
      setError(errors ? errors.join(', ') : (err.response?.data?.error || 'Failed to save resume.'));
    } finally {
      setSaveLoading(false);
    }
  };

  // Data to pass to preview
  const previewData = {
    name: personalDetails.name || 'Your Full Name',
    email: personalDetails.email || 'your.email@example.com',
    phone: personalDetails.phone || '+1 (555) 123-4567',
    address: personalDetails.address || 'San Francisco, CA',
    jobTitle: personalDetails.jobTitle || 'Software Engineer',
    summary: personalDetails.summary || 'A results-driven professional with experience in building scalable web applications and leading technical integrations...',
    education: education.length > 0 ? education : [
      { degree: 'B.S. Computer Science', institution: 'State University', year: '2018 - 2022' }
    ],
    experience: experience.length > 0 ? experience : [
      { role: 'Senior Software Engineer', company: 'Tech Solutions Inc.', duration: '2022 - Present', description: 'Lead development of core cloud services and client portal features. Mentor junior staff and implement Agile workflows.' }
    ],
    projects: projects.length > 0 ? projects : [
      { title: 'Project Management Tool', description: 'Built a full-stack real-time collaboration application supporting task boards, live user activity feeds, and integrations.', link: 'https://github.com' }
    ],
    skills: skills.length > 0 ? skills : ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS']
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-76px)] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-slate-400 font-semibold text-sm">Loading resume builder...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-76px)] flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-200 no-print">
      {/* Builder Sub Header Controls */}
      <header className="sticky top-[73px] z-40 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200/50 dark:border-slate-800/80 px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Link to="/dashboard" className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 transition-all">
            <ArrowLeft size={16} />
          </Link>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-md px-3 py-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-[200px]"
            />
          </div>
        </div>

        {/* Mobile View Toggle */}
        <div className="md:hidden flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl self-start">
          <button 
            onClick={() => setMobileMode('edit')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${mobileMode === 'edit' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
          >
            Form Editor
          </button>
          <button 
            onClick={() => setMobileMode('preview')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${mobileMode === 'preview' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
          >
            Live Preview
          </button>
        </div>

        {/* Actions (Save, Print) */}
        <div className="flex items-center space-x-3 self-end md:self-auto">
          {error && (
            <span className="text-red-500 dark:text-red-400 text-xs flex items-center font-medium max-w-xs truncate mr-2">
              <AlertCircle size={14} className="mr-1 flex-shrink-0" /> {error}
            </span>
          )}
          {success && (
            <span className="text-green-500 dark:text-green-400 text-xs flex items-center font-medium mr-2">
              <Sparkles size={14} className="mr-1" /> {success}
            </span>
          )}

          <button
            onClick={handleSave}
            disabled={saveLoading}
            className="flex items-center space-x-1.5 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700/80 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700/50 rounded-xl text-sm font-semibold transition-all disabled:opacity-50"
            title={user ? 'Save to Database' : 'Login to Save'}
          >
            {saveLoading ? (
              <div className="w-4 h-4 border-2 border-slate-700 dark:border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Save size={16} />
                <span>Save</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4.5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all"
          >
            <Download size={16} />
            <span>Download PDF</span>
          </button>
        </div>
      </header>

      {/* Main Body - Split Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Form Editor Panel */}
        <div className={`w-full md:w-[45%] border-r border-slate-200/50 dark:border-slate-800/80 overflow-y-auto p-6 space-y-6 ${mobileMode === 'edit' ? 'block' : 'hidden md:block'}`}>
          
          {/* Accordion 1: Personal Details */}
          <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden bg-white dark:bg-slate-900/50">
            <button
              onClick={() => setActiveTab(activeTab === 'personal' ? '' : 'personal')}
              className="w-full px-5 py-4.5 flex items-center justify-between text-left font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all border-b border-transparent"
            >
              <div className="flex items-center space-x-3">
                <User size={18} className="text-blue-500" />
                <span>Personal Details</span>
              </div>
              <ChevronRight size={16} className={`transform transition-transform text-slate-400 ${activeTab === 'personal' ? 'rotate-95' : ''}`} />
            </button>

            {activeTab === 'personal' && (
              <div className="p-5 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-400">Full Name *</label>
                    <input type="text" name="name" value={personalDetails.name} onChange={handlePersonalChange} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-400">Job Title</label>
                    <input type="text" name="jobTitle" value={personalDetails.jobTitle} onChange={handlePersonalChange} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-400">Email *</label>
                    <input type="email" name="email" value={personalDetails.email} onChange={handlePersonalChange} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-400">Phone *</label>
                    <input type="text" name="phone" value={personalDetails.phone} onChange={handlePersonalChange} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs" required />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Address *</label>
                  <input type="text" name="address" value={personalDetails.address} onChange={handlePersonalChange} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs" required />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Profile Summary</label>
                  <textarea name="summary" rows={3} value={personalDetails.summary} onChange={handlePersonalChange} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs resize-none" placeholder="Provide a summary of your professional expertise..." />
                </div>
              </div>
            )}
          </div>

          {/* Accordion 2: Experience */}
          <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden bg-white dark:bg-slate-900/50">
            <button
              onClick={() => setActiveTab(activeTab === 'experience' ? '' : 'experience')}
              className="w-full px-5 py-4.5 flex items-center justify-between text-left font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all"
            >
              <div className="flex items-center space-x-3">
                <Briefcase size={18} className="text-green-500" />
                <span>Work Experience</span>
              </div>
              <ChevronRight size={16} className={`transform transition-transform text-slate-400 ${activeTab === 'experience' ? 'rotate-95' : ''}`} />
            </button>

            {activeTab === 'experience' && (
              <div className="p-5 border-t border-slate-100 dark:border-slate-800/80 space-y-6">
                {experience.map((exp, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 relative group">
                    <button 
                      onClick={() => removeExperience(idx)}
                      className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 bg-slate-200 dark:bg-slate-900 rounded hover:scale-105 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                    
                    <h4 className="text-xs font-bold text-slate-400">Experience #{idx + 1}</h4>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-400">Company *</label>
                        <input type="text" value={exp.company} onChange={(e) => updateExperience(idx, 'company', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" required />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-400">Role *</label>
                        <input type="text" value={exp.role} onChange={(e) => updateExperience(idx, 'role', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" required />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-400">Duration *</label>
                      <input type="text" placeholder="e.g. June 2022 - Present or 2020 - 2023" value={exp.duration} onChange={(e) => updateExperience(idx, 'duration', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" required />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-400">Description *</label>
                      <textarea rows={3} value={exp.description} onChange={(e) => updateExperience(idx, 'description', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs resize-none focus:ring-1 focus:ring-blue-500" placeholder="List key responsibilities and accomplishments..." required />
                    </div>
                  </div>
                ))}

                <button 
                  onClick={addExperience}
                  className="w-full py-2.5 border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-blue-500/50 text-slate-500 hover:text-blue-500 rounded-xl flex items-center justify-center space-x-1.5 text-xs font-semibold hover:bg-blue-500/5 transition-all"
                >
                  <Plus size={14} />
                  <span>Add Work Experience</span>
                </button>
              </div>
            )}
          </div>

          {/* Accordion 3: Projects */}
          <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden bg-white dark:bg-slate-900/50">
            <button
              onClick={() => setActiveTab(activeTab === 'projects' ? '' : 'projects')}
              className="w-full px-5 py-4.5 flex items-center justify-between text-left font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all"
            >
              <div className="flex items-center space-x-3">
                <FolderGit size={18} className="text-pink-500" />
                <span>Projects (Optional)</span>
              </div>
              <ChevronRight size={16} className={`transform transition-transform text-slate-400 ${activeTab === 'projects' ? 'rotate-95' : ''}`} />
            </button>

            {activeTab === 'projects' && (
              <div className="p-5 border-t border-slate-100 dark:border-slate-800/80 space-y-6">
                {projects.map((proj, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 relative group">
                    <button 
                      onClick={() => removeProject(idx)}
                      className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 bg-slate-200 dark:bg-slate-900 rounded hover:scale-105 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                    
                    <h4 className="text-xs font-bold text-slate-400">Project #{idx + 1}</h4>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-400">Title</label>
                        <input type="text" value={proj.title} onChange={(e) => updateProject(idx, 'title', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-400">Project Link</label>
                        <input type="url" placeholder="https://..." value={proj.link || ''} onChange={(e) => updateProject(idx, 'link', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-400">Description</label>
                      <textarea rows={3} value={proj.description} onChange={(e) => updateProject(idx, 'description', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs resize-none focus:ring-1 focus:ring-blue-500" placeholder="Summarize your project achievements and tech stacks used..." />
                    </div>
                  </div>
                ))}

                <button 
                  onClick={addProject}
                  className="w-full py-2.5 border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-blue-500/50 text-slate-500 hover:text-blue-500 rounded-xl flex items-center justify-center space-x-1.5 text-xs font-semibold hover:bg-blue-500/5 transition-all"
                >
                  <Plus size={14} />
                  <span>Add Project Detail</span>
                </button>
              </div>
            )}
          </div>

          {/* Accordion 4: Education */}
          <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden bg-white dark:bg-slate-900/50">
            <button
              onClick={() => setActiveTab(activeTab === 'education' ? '' : 'education')}
              className="w-full px-5 py-4.5 flex items-center justify-between text-left font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all"
            >
              <div className="flex items-center space-x-3">
                <GraduationCap size={18} className="text-violet-500" />
                <span>Education Details</span>
              </div>
              <ChevronRight size={16} className={`transform transition-transform text-slate-400 ${activeTab === 'education' ? 'rotate-95' : ''}`} />
            </button>

            {activeTab === 'education' && (
              <div className="p-5 border-t border-slate-100 dark:border-slate-800/80 space-y-6">
                {education.map((edu, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 relative group">
                    <button 
                      onClick={() => removeEducation(idx)}
                      className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 bg-slate-200 dark:bg-slate-900 rounded hover:scale-105 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                    
                    <h4 className="text-xs font-bold text-slate-400">Education #{idx + 1}</h4>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-400">Institution *</label>
                      <input type="text" value={edu.institution} onChange={(e) => updateEducation(idx, 'institution', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" required />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-400">Degree *</label>
                        <input type="text" value={edu.degree} onChange={(e) => updateEducation(idx, 'degree', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" required />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-400">Year *</label>
                        <input type="text" placeholder="e.g. 2018 - 2022" value={edu.year} onChange={(e) => updateEducation(idx, 'year', e.target.value)} className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-blue-500" required />
                      </div>
                    </div>
                  </div>
                ))}

                <button 
                  onClick={addEducation}
                  className="w-full py-2.5 border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-blue-500/50 text-slate-500 hover:text-blue-500 rounded-xl flex items-center justify-center space-x-1.5 text-xs font-semibold hover:bg-blue-500/5 transition-all"
                >
                  <Plus size={14} />
                  <span>Add Education</span>
                </button>
              </div>
            )}
          </div>

          {/* Accordion 5: Skills */}
          <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden bg-white dark:bg-slate-900/50">
            <button
              onClick={() => setActiveTab(activeTab === 'skills' ? '' : 'skills')}
              className="w-full px-5 py-4.5 flex items-center justify-between text-left font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all"
            >
              <div className="flex items-center space-x-3">
                <Code size={18} className="text-yellow-500" />
                <span>Skills List</span>
              </div>
              <ChevronRight size={16} className={`transform transition-transform text-slate-400 ${activeTab === 'skills' ? 'rotate-95' : ''}`} />
            </button>

            {activeTab === 'skills' && (
              <div className="p-5 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                <form onSubmit={handleAddSkill} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter a skill (e.g. React, Python) and click Add"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-all"
                  >
                    Add
                  </button>
                </form>

                <div className="flex flex-wrap gap-2 pt-2">
                  {skills.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg text-xs flex items-center space-x-1.5 group"
                    >
                      <span>{skill}</span>
                      <button
                        onClick={() => removeSkill(idx)}
                        className="text-slate-400 hover:text-red-500 text-[10px] font-bold"
                        type="button"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {skills.length === 0 && (
                    <span className="text-slate-400 text-xs italic">No skills added yet.</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Accordion 6: Layout & Customization */}
          <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden bg-white dark:bg-slate-900/50">
            <button
              onClick={() => setActiveTab(activeTab === 'customize' ? '' : 'customize')}
              className="w-full px-5 py-4.5 flex items-center justify-between text-left font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all"
            >
              <div className="flex items-center space-x-3">
                <Settings size={18} className="text-orange-500" />
                <span>Template & Colors</span>
              </div>
              <ChevronRight size={16} className={`transform transition-transform text-slate-400 ${activeTab === 'customize' ? 'rotate-95' : ''}`} />
            </button>

            {activeTab === 'customize' && (
              <div className="p-5 border-t border-slate-100 dark:border-slate-800/80 space-y-5">
                {/* Template picker */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400">Choose Template Style</label>
                  <div className="grid grid-cols-2 gap-3">
                    {templatesList.map(t => (
                      <button
                        key={t.id}
                        onClick={() => setTemplateId(t.id)}
                        className={`p-3 text-left rounded-xl border transition-all flex flex-col justify-between h-24 ${
                          templateId === t.id 
                            ? 'border-blue-500 bg-blue-500/5 text-blue-600 dark:text-blue-400' 
                            : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/20'
                        }`}
                      >
                        <span className="text-xs font-bold">{t.name}</span>
                        <span className="text-[9px] text-slate-400 line-clamp-2 leading-relaxed">{t.description}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Accent Color picker */}
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-semibold text-slate-400">Accent Theme Color</label>
                  <div className="flex items-center space-x-3">
                    {PRESET_COLORS.map(color => (
                      <button
                        key={color}
                        onClick={() => setColorTheme(color)}
                        style={{ backgroundColor: color }}
                        className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${
                          colorTheme === color ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-900 scale-110' : ''
                        }`}
                      />
                    ))}
                    <div className="w-px h-6 bg-slate-300 dark:bg-slate-700 mx-1"></div>
                    {/* Custom Color Picker input */}
                    <input
                      type="color"
                      value={colorTheme}
                      onChange={(e) => setColorTheme(e.target.value)}
                      className="w-7 h-7 rounded-lg cursor-pointer bg-transparent border-0"
                      title="Custom Color"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Resume Live Preview Panel */}
        <div className={`w-full md:w-[55%] bg-slate-200 dark:bg-slate-900/60 overflow-y-auto p-8 items-center flex justify-center ${mobileMode === 'preview' ? 'block' : 'hidden md:block'}`}>
          <div className="w-full max-w-[800px] bg-white text-slate-800 shadow-xl border border-slate-300/30 rounded shadow-slate-400/20 dark:shadow-black/60 print-clean print:border-none p-1 md:p-3 overflow-hidden select-none hover:select-text transition-all origin-top">
            <div ref={componentRef} className="print-clean">
              <ResumeTemplate data={previewData} templateId={templateId} colorTheme={colorTheme} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
