import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useStream } from '../contexts/StreamContext'
import { useAuth } from '../contexts/AuthContext'
import { Play, TrendingUp, Clock, Zap } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Alert from '../components/ui/Alert'
import Progress from '../components/ui/Progress'

const Dashboard = () => {
  const { user } = useAuth()
  const { 
    currentStream, 
    clips, 
    isAnalyzing, 
    detectedHype, 
    startStreamAnalysis, 
    generateClip 
  } = useStream()
  
  const [streamUrl, setStreamUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const handleStartAnalysis = async () => {
    if (!streamUrl.trim()) return
    
    setLoading(true)
    try {
      await startStreamAnalysis(streamUrl)
    } catch (error) {
      console.error('Failed to start analysis:', error)
    } finally {
      setLoading(false)
    }
  }

  const recentClips = clips.slice(0, 3)
  const stats = {
    totalClips: clips.length,
    clipsThisMonth: clips.filter(clip => {
      const clipDate = new Date(clip.created_at)
      const now = new Date()
      return clipDate.getMonth() === now.getMonth() && clipDate.getFullYear() === now.getFullYear()
    }).length,
    avgEngagement: 85, // Mock data
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text mb-2">
          Welcome back, {user?.email?.split('@')[0]}!
        </h1>
        <p className="text-muted">
          Start analyzing your stream to capture viral moments
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Clips</p>
              <p className="text-3xl font-bold text-text">{stats.totalClips}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Play className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">This Month</p>
              <p className="text-3xl font-bold text-text">{stats.clipsThisMonth}</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Avg Engagement</p>
              <p className="text-3xl font-bold text-text">{stats.avgEngagement}%</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Zap className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>
      </div>

      {/* Stream Analysis */}
      <Card>
        <h2 className="text-2xl font-semibold text-text mb-6">Stream Analysis</h2>
        
        {!currentStream ? (
          <div className="space-y-4">
            <Input
              label="Stream URL"
              placeholder="https://twitch.tv/your-channel or https://youtube.com/watch?v=..."
              value={streamUrl}
              onChange={(e) => setStreamUrl(e.target.value)}
            />
            <Button 
              onClick={handleStartAnalysis}
              loading={loading}
              disabled={!streamUrl.trim()}
            >
              Start AI Analysis
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <Alert 
              type="success"
              title="Stream Connected"
              message={`Analyzing: ${currentStream.url}`}
            />
            
            {isAnalyzing && (
              <div className="flex items-center space-x-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                <span className="text-muted">AI is monitoring for hype moments...</span>
              </div>
            )}

            {detectedHype.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text">Detected Hype Moments</h3>
                {detectedHype.map((hype) => (
                  <Card key={hype.id} variant="elevated">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="h-4 w-4 text-muted" />
                          <span className="text-sm text-muted">
                            {hype.timestamp.toLocaleTimeString()}
                          </span>
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                            {Math.round(hype.confidence * 100)}% confidence
                          </span>
                        </div>
                        <p className="text-text">{hype.analysis}</p>
                      </div>
                      <Button 
                        onClick={() => generateClip(hype.id)}
                        size="sm"
                      >
                        Generate Clip
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Recent Clips */}
      {recentClips.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-text">Recent Clips</h2>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {recentClips.map((clip) => (
              <motion.div
                key={clip.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`w-2 h-2 rounded-full ${
                      clip.status === 'ready' ? 'bg-green-500' : 
                      clip.status === 'generating' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}></span>
                    <span className="font-medium text-text">
                      Clip from {new Date(clip.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-muted">
                    Status: {clip.status === 'ready' ? 'Ready' : 'Generating...'}
                  </p>
                </div>
                
                {clip.status === 'generating' && (
                  <Progress variant="circular" value={75} />
                )}
                
                {clip.status === 'ready' && (
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                    <Button size="sm">
                      Share
                    </Button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

export default Dashboard