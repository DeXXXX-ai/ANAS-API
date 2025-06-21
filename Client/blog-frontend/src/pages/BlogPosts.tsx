import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllPosts, createPost } from '../services/api';
import { Post } from '../types';
import { AuthContext } from '../context/AuthContext';
import '../pages/styles/BlogPosts.css';

// This page is no longer used in the Steakz restaurant portal.
export default function BlogPosts() {
  return <div style={{color:'#fff',padding:'48px',textAlign:'center'}}>This page has been replaced by the Steakz restaurant portal.</div>;
}