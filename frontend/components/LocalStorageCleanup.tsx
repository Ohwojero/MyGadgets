'use client'

import { useEffect } from 'react'

export function LocalStorageCleanup() {
  useEffect(() => {
    // Force clear all branch-related localStorage data
    localStorage.removeItem('selectedBranch')
    console.log('Cleared selectedBranch from localStorage')
  }, [])

  return null
}