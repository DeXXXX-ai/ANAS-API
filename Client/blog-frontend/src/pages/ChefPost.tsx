// ChefPost.tsx - Chefs can create posts/comments for the manager
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const ChefPost: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [content, setContent] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  if (!user || user.role !== 'CHEF') {
    return <div style={{color:'#b71c1c',textAlign:'center',marginTop:'48px',fontWeight:600,fontSize:'1.3rem'}}>Unauthorized: Chefs only.</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setError('Comment cannot be empty.');
      return;
    }
    // Save to localStorage (simulate backend)
    const posts = JSON.parse(localStorage.getItem('chefPosts') || '[]');
    posts.push({
      author: user.username,
      content,
      date: new Date().toISOString(),
    });
    localStorage.setItem('chefPosts', JSON.stringify(posts));
    setContent('');
    setSuccess('Comment sent to manager!');
    setError('');
  };

  return (
    <div className="menu-page" style={{maxWidth:'600px',margin:'40px auto',background:'#fff',borderRadius:12,boxShadow:'0 2px 16px #0001',padding:'2rem'}}>
      <h2 style={{textAlign:'center',marginBottom:'2rem',fontWeight:700,letterSpacing:1}}>Send Comment to Manager</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={e => { setContent(e.target.value); setError(''); setSuccess(''); }}
          rows={6}
          style={{width:'100%',padding:12,borderRadius:8,border:'1.5px solid #e0e0e0',fontSize:'1.1rem',marginBottom:16}}
          placeholder="Write your comment, suggestion, or concern for the manager..."
        />
        {error && <div style={{color:'#b71c1c',marginBottom:10}}>{error}</div>}
        {success && <div style={{color:'#2e7d32',marginBottom:10}}>{success}</div>}
        <button type="submit" style={{padding:'10px 32px',fontSize:'1.1rem',background:'#7b3f00',color:'#fff',fontWeight:700,border:'none',borderRadius:8}}>Send</button>
      </form>
    </div>
  );
};

export default ChefPost;
