import React from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

// List of available templates
export const templatesList = [
  { id: 'classic', name: 'Classic Professional', description: 'Serif fonts, formal layout, ideal for traditional industries.' },
  { id: 'modern', name: 'Modern Minimalist', description: 'Clean sans-serif typography, structured columns, modern look.' },
  { id: 'tech', name: 'Creative Tech (2-Column)', description: 'Sidebar for info & skills, main body for experience & projects.' },
  { id: 'executive', name: 'Executive Elegant', description: 'Left border accents, sleek icon badges, top-aligned executive summary.' }
];

export default function ResumeTemplate({ data, templateId = 'classic', colorTheme = '#2563eb' }) {
  if (!data) return null;

  // Safe destructuring of details
  const {
    name = '',
    email = '',
    phone = '',
    address = '',
    summary = '',
    jobTitle = '',
    education = [],
    experience = [],
    skills = [],
    projects = []
  } = data;

  // Render dynamic styles for color theme
  const accentText = { color: colorTheme };
  const accentBg = { backgroundColor: colorTheme };
  const accentBorder = { borderColor: colorTheme };

  // ==========================================
  // TEMPLATE 1: CLASSIC PROFESSIONAL (Serif)
  // ==========================================
  const renderClassic = () => (
    <div className="font-serif text-slate-800 p-8 leading-relaxed max-w-[800px] mx-auto bg-white print-clean">
      {/* Header */}
      <div className="text-center border-b pb-4 mb-5" style={accentBorder}>
        <h1 className="text-3xl font-bold uppercase tracking-wide text-slate-900 mb-1">{name}</h1>
        {jobTitle && <p className="text-sm font-semibold uppercase tracking-wider mb-2" style={accentText}>{jobTitle}</p>}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-2">
          {email && <span className="flex items-center"><Mail size={12} className="mr-1" />{email}</span>}
          {phone && <span className="flex items-center"><Phone size={12} className="mr-1" />{phone}</span>}
          {address && <span className="flex items-center"><MapPin size={12} className="mr-1" />{address}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-md font-bold uppercase tracking-wider border-b pb-1 mb-2 text-slate-900" style={accentBorder}>Profile Summary</h2>
          <p className="text-xs text-slate-700 leading-normal text-justify">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold uppercase tracking-wider border-b pb-1 mb-3 text-slate-900" style={accentBorder}>Professional Experience</h2>
          <div className="space-y-4">
            {experience.map((exp, idx) => (
              <div key={idx} className="avoid-page-break text-xs">
                <div className="flex justify-between font-bold text-slate-900 mb-1">
                  <span>{exp.role} — {exp.company}</span>
                  <span className="font-normal text-slate-600">{exp.duration}</span>
                </div>
                <p className="text-slate-700 leading-normal text-justify whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold uppercase tracking-wider border-b pb-1 mb-3 text-slate-900" style={accentBorder}>Projects</h2>
          <div className="space-y-4">
            {projects.map((proj, idx) => (
              <div key={idx} className="avoid-page-break text-xs">
                <div className="flex justify-between font-bold text-slate-900 mb-1">
                  <span className="flex items-center">
                    {proj.title}
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noreferrer" className="ml-1 text-slate-500 hover:text-slate-800 no-print">
                        <ExternalLink size={10} />
                      </a>
                    )}
                  </span>
                </div>
                <p className="text-slate-700 leading-normal text-justify whitespace-pre-line">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-md font-bold uppercase tracking-wider border-b pb-1 mb-3 text-slate-900" style={accentBorder}>Education</h2>
          <div className="space-y-3">
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-start text-xs avoid-page-break">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span>
                  <span className="text-slate-700">, {edu.institution}</span>
                </div>
                <span className="text-slate-600 font-semibold">{edu.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 className="text-md font-bold uppercase tracking-wider border-b pb-1 mb-2 text-slate-900" style={accentBorder}>Key Skills</h2>
          <div className="flex flex-wrap gap-2 pt-1 text-xs">
            {skills.map((skill, idx) => (
              <span key={idx} className="px-2 py-0.5 border rounded text-slate-700" style={accentBorder}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // ==========================================
  // TEMPLATE 2: MODERN MINIMALIST (Sans-serif)
  // ==========================================
  const renderModern = () => (
    <div className="font-sans text-slate-800 p-8 leading-relaxed max-w-[800px] mx-auto bg-white print-clean">
      {/* Name and title */}
      <div className="mb-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-1">{name}</h1>
        {jobTitle && <p className="text-lg font-medium tracking-wide" style={accentText}>{jobTitle}</p>}
      </div>

      {/* Contacts grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3 border-t border-b border-slate-100 mb-6 text-xs text-slate-600">
        {email && <span className="flex items-center gap-1.5"><Mail size={14} style={accentText} />{email}</span>}
        {phone && <span className="flex items-center gap-1.5"><Phone size={14} style={accentText} />{phone}</span>}
        {address && <span className="flex items-center gap-1.5"><MapPin size={14} style={accentText} />{address}</span>}
      </div>

      {/* Main body summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-2">Professional Summary</h2>
          <p className="text-xs text-slate-600 leading-normal text-justify">{summary}</p>
        </div>
      )}

      {/* Two Column details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column - main experience and projects */}
        <div className="md:col-span-2 space-y-6">
          {experience.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b pb-1 mb-3">Work History</h2>
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="avoid-page-break text-xs">
                    <h3 className="font-bold text-slate-900">{exp.role}</h3>
                    <p className="text-[11px] font-medium text-slate-500 mb-1.5">{exp.company} | {exp.duration}</p>
                    <p className="text-slate-600 leading-relaxed text-justify whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {projects && projects.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b pb-1 mb-3">Featured Projects</h2>
              <div className="space-y-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="avoid-page-break text-xs">
                    <h3 className="font-bold text-slate-900 flex items-center">
                      {proj.title}
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="ml-1 text-slate-400 hover:text-slate-800 no-print">
                          <ExternalLink size={10} />
                        </a>
                      )}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-justify whitespace-pre-line">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column - education & skills */}
        <div className="space-y-6">
          {education.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b pb-1 mb-3">Education</h2>
              <div className="space-y-3 text-xs">
                {education.map((edu, idx) => (
                  <div key={idx} className="avoid-page-break">
                    <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-slate-600 text-[11px]">{edu.institution}</p>
                    <p className="text-slate-400 text-[10px] mt-0.5">{edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {skills.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b pb-1 mb-3">Skills</h2>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {skills.map((skill, idx) => (
                  <span key={idx} className="px-2 py-1 bg-slate-50 dark:bg-slate-100 rounded text-slate-700 text-[11px] border border-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ==========================================
  // TEMPLATE 3: CREATIVE TECH (2-Column Sidebar)
  // ==========================================
  const renderTech = () => (
    <div className="font-sans text-slate-800 flex flex-col md:flex-row min-h-[700px] max-w-[800px] mx-auto bg-white print-clean">
      {/* Sidebar - Name and contact and skills */}
      <div className="w-full md:w-1/3 bg-slate-900 text-white p-6 flex flex-col justify-between print-clean" style={{ minWidth: '240px' }}>
        <div>
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-black leading-tight mb-1">{name}</h1>
            {jobTitle && <p className="text-xs uppercase font-bold tracking-wider" style={accentText}>{jobTitle}</p>}
          </div>

          {/* Contact Details */}
          <div className="space-y-3 mb-8 pt-4 border-t border-slate-800 text-[11px] text-slate-400">
            {email && (
              <span className="flex items-center gap-2 truncate">
                <Mail size={12} className="text-slate-500" />
                <span className="truncate">{email}</span>
              </span>
            )}
            {phone && (
              <span className="flex items-center gap-2">
                <Phone size={12} className="text-slate-500" />
                <span>{phone}</span>
              </span>
            )}
            {address && (
              <span className="flex items-center gap-2">
                <MapPin size={12} className="text-slate-500" />
                <span>{address}</span>
              </span>
            )}
          </div>

          {/* Education */}
          {education.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 border-b border-slate-800 pb-1.5 mb-3">Education</h2>
              <div className="space-y-3 text-[11px]">
                {education.map((edu, idx) => (
                  <div key={idx} className="avoid-page-break">
                    <p className="font-bold text-white leading-tight">{edu.degree}</p>
                    <p className="text-slate-400 mt-0.5">{edu.institution}</p>
                    <p className="text-slate-500 mt-0.5">{edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Skills Tag Cloud */}
        {skills.length > 0 && (
          <div>
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 border-b border-slate-800 pb-1.5 mb-3">Expertise</h2>
            <div className="flex flex-wrap gap-1">
              {skills.map((skill, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-[10px]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Body Column */}
      <div className="w-full md:w-2/3 p-6 flex-1 bg-white print-clean">
        {/* Profile */}
        {summary && (
          <div className="mb-6">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Introduction</h2>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">{summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Experience</h2>
            <div className="space-y-4">
              {experience.map((exp, idx) => (
                <div key={idx} className="avoid-page-break text-xs relative pl-4 border-l border-slate-100">
                  <div className="absolute left-[-4.5px] top-[4px] w-2.5 h-2.5 rounded-full bg-slate-200" style={accentBg}></div>
                  <div className="flex justify-between font-bold text-slate-900 mb-1">
                    <span>{exp.role}</span>
                    <span className="font-normal text-slate-500 text-[10px]">{exp.duration}</span>
                  </div>
                  <p className="font-semibold text-slate-600 mb-2 text-[10px]">{exp.company}</p>
                  <p className="text-slate-600 leading-normal text-justify whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Projects</h2>
            <div className="space-y-4">
              {projects.map((proj, idx) => (
                <div key={idx} className="avoid-page-break text-xs relative pl-4 border-l border-slate-100">
                  <div className="absolute left-[-4.5px] top-[4px] w-2.5 h-2.5 rounded-full bg-slate-200" style={accentBg}></div>
                  <div className="flex justify-between font-bold text-slate-900 mb-1">
                    <span className="flex items-center">
                      {proj.title}
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="ml-1 text-slate-400 hover:text-slate-800 no-print">
                          <ExternalLink size={10} />
                        </a>
                      )}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-normal text-justify whitespace-pre-line">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // ==========================================
  // TEMPLATE 4: VIBRANT EXECUTIVE (Top colored band)
  // ==========================================
  const renderExecutive = () => (
    <div className="font-sans text-slate-800 leading-normal max-w-[800px] mx-auto bg-white border-t-[8px] print-clean" style={{ ...accentBorder, borderTopStyle: 'solid' }}>
      <div className="p-8">
        {/* Top Header Block */}
        <div className="flex flex-col md:flex-row md:items-start justify-between pb-6 border-b mb-6 border-slate-100">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-2">{name}</h1>
            {jobTitle && <p className="text-md uppercase font-bold tracking-widest" style={accentText}>{jobTitle}</p>}
          </div>

          <div className="mt-4 md:mt-0 space-y-1.5 text-xs text-slate-600 text-left md:text-right flex-shrink-0">
            {email && <p className="flex md:justify-end items-center gap-1.5"><Mail size={12} style={accentText} /> {email}</p>}
            {phone && <p className="flex md:justify-end items-center gap-1.5"><Phone size={12} style={accentText} /> {phone}</p>}
            {address && <p className="flex md:justify-end items-center gap-1.5"><MapPin size={12} style={accentText} /> {address}</p>}
          </div>
        </div>

        {/* Executive summary */}
        {summary && (
          <div className="mb-6 avoid-page-break">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-2 border-l-4 pl-2" style={accentBorder}>Executive Profile</h2>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">{summary}</p>
          </div>
        )}

        {/* Dynamic content sections */}
        <div className="space-y-6">
          {/* Experience */}
          {experience.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3 border-l-4 pl-2" style={accentBorder}>Professional Experience</h2>
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="avoid-page-break text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-extrabold text-slate-900">{exp.role}</h3>
                      <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="font-bold text-slate-500 mb-2 text-[10px]" style={accentText}>{exp.company}</p>
                    <p className="text-slate-600 leading-relaxed text-justify whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3 border-l-4 pl-2" style={accentBorder}>Selected Projects</h2>
              <div className="space-y-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="avoid-page-break text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-extrabold text-slate-900 flex items-center">
                        {proj.title}
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noreferrer" className="ml-1 text-slate-400 hover:text-slate-800 no-print">
                            <ExternalLink size={10} />
                          </a>
                        )}
                      </h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-justify whitespace-pre-line">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Grid layout for Education and Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Education */}
            {education.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3 border-l-4 pl-2" style={accentBorder}>Education</h2>
                <div className="space-y-3 text-xs">
                  {education.map((edu, idx) => (
                    <div key={idx} className="avoid-page-break">
                      <h4 className="font-bold text-slate-900">{edu.degree}</h4>
                      <p className="text-slate-600 text-[11px]">{edu.institution}</p>
                      <p className="text-slate-400 text-[10px] mt-0.5">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3 border-l-4 pl-2" style={accentBorder}>Core Skills</h2>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {skills.map((skill, idx) => (
                    <span key={idx} className="px-2 py-1 text-[10px] text-white rounded font-medium shadow-sm" style={accentBg}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Switch template renderer
  switch (templateId) {
    case 'modern':
      return renderModern();
    case 'tech':
      return renderTech();
    case 'executive':
      return renderExecutive();
    case 'classic':
    default:
      return renderClassic();
  }
}
