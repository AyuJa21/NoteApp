import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { ArrowLeftIcon, Loader2Icon, Trash2Icon, TrashIcon } from 'lucide-react'; 

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false); 

  const navigate = useNavigate();

  const {id} = useParams(); 

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data)
      } catch (error) {
        console.log('Error in fetching note', error);
        toast.error('Failed! try aging');
      } finally{
        setLoading(false)
      }
    }

    fetchNote(); 
  }, [id]);

  const handleDelete = async () => {
    if(!window.confirm('You are sure, This will Delete this page')) return;  

    try { 
      await api.delete(`/notes/${id}`); 
      toast.success('Page deleted successfully'); 
      navigate('/'); 
    } catch (error) {
      console.log('Error in handleDelete', error); 
      toast.error('Failed, Try again'); 
    } 
  }
  const handleSave = async () => {
    if( !note.title.trim() || !note.content.trim()){ 
      toast.error('Write something mtf')
      return; 
    }

    setSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success('Note updated successfully')
      navigate('/');
    } catch (error) {
      console.log('Error in handleSave', error);
      toast.error('Failed, Try again');
    } finally{
      setSaving(false); 
    }
  }; 

  if(loading){ 
    return(
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <Loader2Icon className="animate-spin size-10" />  
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
             <ArrowLeftIcon className="h-5 w-5" />
             Back To Notes 
            </Link>
            <button onClick={handleDelete} className="btn btn-circle btn-secondary">
              <TrashIcon className="h-5 w-5" /> 
            </button>
          </div>

          <div className="card bg-base-100">
            <div className="card-body">
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input 
                  type='text'
                  placeholder='Name The Page...'
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNote({...note, title: e.target.value})}
                /> 
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                 placeholder='Write Your Thoughts Here...'
                 className="textarea textarea-bordered h-36"
                 value={note.content}
                 onChange={(e) => setNote({...note, content: e.target.value})} 
                /> 
              </div>

              <div className="card-actions justify-end">
                <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                  {saving ? 'Saving...' : 'Save It'}
                </button>  
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  ) 
} 

export default NoteDetailPage