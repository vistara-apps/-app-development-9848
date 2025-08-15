import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'
import { analyzeChat } from '../lib/openai'

const StreamContext = createContext({})

export const useStream = () => {
  const context = useContext(StreamContext)
  if (!context) {
    throw new Error('useStream must be used within a StreamProvider')
  }
  return context
}

export const StreamProvider = ({ children }) => {
  const { user } = useAuth()
  const [currentStream, setCurrentStream] = useState(null)
  const [clips, setClips] = useState([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [detectedHype, setDetectedHype] = useState([])

  // Fetch user's clips
  const fetchClips = async () => {
    if (!user) return

    const { data, error } = await supabase
      .from('clips')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setClips(data)
    }
  }

  // Start stream monitoring
  const startStreamAnalysis = async (streamUrl) => {
    setIsAnalyzing(true)
    setCurrentStream({
      id: Date.now(),
      url: streamUrl,
      startTime: new Date(),
      status: 'analyzing'
    })

    // Simulate chat analysis (in real app, this would connect to stream APIs)
    simulateChatAnalysis()
  }

  // Simulate chat analysis for demo
  const simulateChatAnalysis = () => {
    const mockChatMessages = [
      { timestamp: Date.now(), user: 'viewer1', message: 'POGGERS!' },
      { timestamp: Date.now() + 1000, user: 'viewer2', message: 'NO WAY!!!' },
      { timestamp: Date.now() + 2000, user: 'viewer3', message: 'CLIP IT! 🔥' },
      { timestamp: Date.now() + 3000, user: 'viewer4', message: 'INSANE PLAY!' },
    ]

    setTimeout(async () => {
      try {
        const analysis = await analyzeChat(mockChatMessages)
        setDetectedHype(prev => [...prev, {
          id: Date.now(),
          timestamp: new Date(),
          analysis,
          confidence: 0.85,
          chatSample: mockChatMessages
        }])
      } catch (error) {
        console.error('Analysis failed:', error)
      }
    }, 3000)
  }

  // Generate clip from hype moment
  const generateClip = async (hypeId) => {
    const hype = detectedHype.find(h => h.id === hypeId)
    if (!hype) return

    const newClip = {
      id: Date.now(),
      user_id: user.id,
      stream_id: currentStream?.id,
      start_time: new Date(hype.timestamp.getTime() - 30000), // 30 seconds before
      end_time: hype.timestamp,
      status: 'generating',
      created_at: new Date(),
      hype_context: hype.analysis
    }

    setClips(prev => [newClip, ...prev])

    // Simulate clip generation
    setTimeout(() => {
      setClips(prev => prev.map(clip => 
        clip.id === newClip.id 
          ? { ...clip, status: 'ready', url: 'https://example.com/clip.mp4' }
          : clip
      ))
    }, 5000)

    // Save to database
    await supabase.from('clips').insert([{
      user_id: user.id,
      stream_id: currentStream?.id,
      start_time: newClip.start_time,
      end_time: newClip.end_time,
      status: 'ready',
      hype_context: hype.analysis
    }])
  }

  useEffect(() => {
    if (user) {
      fetchClips()
    }
  }, [user])

  const value = {
    currentStream,
    clips,
    isAnalyzing,
    detectedHype,
    startStreamAnalysis,
    generateClip,
    fetchClips,
  }

  return (
    <StreamContext.Provider value={value}>
      {children}
    </StreamContext.Provider>
  )
}