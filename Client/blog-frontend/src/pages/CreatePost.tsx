import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../pages/styles/CreatePost.css';

// This page is no longer used in the Steakz restaurant portal.
export default function CreatePost() {
  return <div style={{color:'#fff',padding:'48px',textAlign:'center'}}>This page has been replaced by the Steakz restaurant portal.</div>;
}
