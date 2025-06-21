// EmployeesComments.tsx - Manager can read all chef posts
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const EmployeesComments: React.FC = () => {
  const { user } = useContext(AuthContext);
  if (!user || user.role !== 'MANAGER') {
    return <div style={{color:'#b71c1c',textAlign:'center',marginTop:'48px',fontWeight:600,fontSize:'1.3rem'}}>Unauthorized: Managers only.</div>;
  }
  const posts = JSON.parse(localStorage.getItem('chefPosts') || '[]');
  return (
    <div className="menu-page" style={{maxWidth:'700px',margin:'40px auto',background:'#fff',borderRadius:12,boxShadow:'0 2px 16px #0001',padding:'2rem'}}>
      <h2 style={{textAlign:'center',marginBottom:'2rem',fontWeight:700,letterSpacing:1}}>Employees Comments</h2>
      {posts.length === 0 ? (
        <div style={{color:'#888',textAlign:'center',marginTop:'2rem'}}>No comments from chefs yet.</div>
      ) : (
        <ul style={{listStyle:'none',padding:0}}>
          {posts.map((post: any, idx: number) => (
            <li key={idx} style={{marginBottom:24,padding:16,background:'#f6f8fa',borderRadius:10,boxShadow:'0 1px 6px #1976d222'}}>
              <div style={{fontWeight:600,color:'#7b3f00',marginBottom:6}}>{post.author}</div>
              <div style={{marginBottom:8}}>{post.content}</div>
              <div style={{fontSize:'0.98rem',color:'#888'}}>{new Date(post.date).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EmployeesComments;
