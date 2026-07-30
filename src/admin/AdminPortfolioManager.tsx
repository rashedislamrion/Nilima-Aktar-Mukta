import React, { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Edit2, Loader2, UploadCloud, CheckCircle2 } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description?: string;
  category: string;
  image_url: string;
  display_order: number;
}

export default function AdminPortfolioManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({ id: 0, title: '', description: '', category: 'Logo Design', display_order: 0 });
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/projects');
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to load projects. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openModal = (project?: Project) => {
    if (project) {
      setFormData({ id: project.id, title: project.title, description: project.description || '', category: project.category, display_order: project.display_order });
      setUploadedImageUrl(project.image_url);
    } else {
      setFormData({ id: 0, title: '', description: '', category: 'Logo Design', display_order: projects.length });
      setUploadedImageUrl('');
    }
    setUploadError('');
    setError('');
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete project');
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      console.error('Error deleting project:', err);
      setError('Failed to delete project.');
    }
  };

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    
    setIsUploading(true);
    setUploadError('');
    
    try {
      const res = await fetch(`/api/upload?filename=${encodeURIComponent(file.name)}`, {
        method: 'POST',
        body: file,
        headers: {
          'Content-Type': file.type || 'image/jpeg',
        }
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setUploadedImageUrl(data.url);
      } else {
        setUploadError(data.error || data.message || 'Failed to upload image.');
        setUploadedImageUrl('');
      }
    } catch (err) {
      console.error('Error uploading file:', err);
      setUploadError('Network error during upload.');
      setUploadedImageUrl('');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isUploading) {
      setError('Please wait for the image upload to finish.');
      return;
    }
    
    if (!uploadedImageUrl) {
      setError('An image is required. Please upload one before saving.');
      return;
    }

    setIsSaving(true);
    setError('');
    
    try {
      const method = formData.id ? 'PUT' : 'POST';
      const url = formData.id ? `/api/projects/${formData.id}` : '/api/projects';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          category: formData.category,
          display_order: formData.display_order,
          image_url: uploadedImageUrl,
        })
      });
      
      if (res.ok) {
        setIsModalOpen(false);
        fetchProjects();
      } else {
        const errorData = await res.json();
        setError(errorData.error || 'Failed to save project');
      }
    } catch (err) {
      console.error('Error saving project:', err);
      setError('Network error or server unavailable');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display font-bold">Portfolio Projects</h1>
        <button 
          onClick={() => openModal()}
          className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-semibold hover:bg-gray-200 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Project
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[var(--color-brand-purple-light)]" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="glass-panel p-4 rounded-[24px] border border-white/10 flex flex-col shadow-lg">
              <div className="aspect-[4/3] rounded-[16px] overflow-hidden mb-4 border border-white/5 bg-black/50">
                <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <span className="text-[var(--color-brand-purple-light)] text-xs font-semibold uppercase tracking-widest mb-1">{p.category}</span>
              <h3 className="text-lg font-semibold mb-4">{p.title}</h3>
              <div className="flex justify-end gap-2 mt-auto">
                <button onClick={() => openModal(p)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-500/20 text-red-400 hover:bg-red-500/40 rounded-full transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-lg p-8 rounded-[32px] border border-white/10 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-display font-bold mb-6">{formData.id ? 'Edit' : 'Add'} Project</h2>
            
            <form onSubmit={handleSave} className="flex flex-col gap-5">
              {error && <div className="text-red-400 text-sm bg-red-900/20 py-2 px-4 rounded-xl border border-red-500/20">{error}</div>}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400 ml-2">Title</label>
                <input 
                  type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[var(--color-brand-purple-light)] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400 ml-2">Description (Optional)</label>
                <textarea 
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[var(--color-brand-purple-light)] focus:outline-none transition-colors resize-none"
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400 ml-2">Category</label>
                <select 
                  value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[var(--color-brand-purple-light)] focus:outline-none transition-colors"
                >
                  <option value="Logo Design">Logo Design</option>
                  <option value="Brand Identity">Brand Identity</option>
                  <option value="Illustration">Illustration</option>
                  <option value="Icon Design">Icon Design</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400 ml-2">Image</label>
                <div 
                  className={`border-2 border-dashed ${uploadError ? 'border-red-500/50' : 'border-white/20'} rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-white/40 transition-colors relative`}
                  onClick={() => !isUploading && fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file);
                    }} 
                  />
                  
                  {isUploading ? (
                    <div className="flex flex-col items-center">
                      <Loader2 className="w-8 h-8 text-[var(--color-brand-purple-light)] animate-spin mb-2" />
                      <span className="text-sm text-[var(--color-brand-purple-light)]">Uploading...</span>
                    </div>
                  ) : uploadedImageUrl ? (
                    <div className="flex flex-col items-center">
                      <div className="w-24 h-24 rounded-lg overflow-hidden mb-2 border border-white/20 relative">
                        <img src={uploadedImageUrl} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute top-1 right-1 bg-green-500 text-white rounded-full">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      </div>
                      <span className="text-sm text-green-400 font-medium">Uploaded</span>
                      <span className="text-xs text-gray-400 mt-1">Click to replace image</span>
                    </div>
                  ) : (
                    <>
                      <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-300">Click to upload image</span>
                    </>
                  )}
                </div>
                {uploadError && <span className="text-sm text-red-400 ml-2">{uploadError}</span>}
              </div>

              <div className="flex justify-end gap-4 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 rounded-xl font-medium hover:bg-white/10 transition-colors">Cancel</button>
                <button type="submit" disabled={isSaving || isUploading} className="px-6 py-3 rounded-xl font-medium bg-white text-black hover:bg-gray-200 transition-colors flex items-center gap-2">
                  {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isSaving ? 'Saving...' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
