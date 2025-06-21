import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { getAllPosts, createComment } from '../services/api';
import { Post, Comment } from '../types';
import { AuthContext } from '../context/AuthContext';
import '../pages/styles/PostDetail.css';

// This page is no longer used in the Steakz restaurant portal.
export default function PostDetail() {
  return <div style={{color:'#fff',padding:'48px',textAlign:'center'}}>This page has been replaced by the Steakz restaurant portal.</div>;
}

// TODO: Students - Enhance the PostDetail page with the following:
// 1. Add edit/delete post functionality for the post author
// 2. Add delete comment functionality for post owner or admin
// 3. Improve comment form validation and error handling
// 4. Add loading states for comment submission
// 5.add stylyng for better ux
