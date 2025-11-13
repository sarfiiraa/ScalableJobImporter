import React from 'react'

export default function fmt(iso) {
  try { 
    return new Date(iso).toLocaleString(); 
  } catch { 
    return iso; 
  }
}
