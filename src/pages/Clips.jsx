import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useStream } from '../contexts/StreamContext'
import { Play, Download, Share2, Calendar, Clock, TrendingUp, Filter } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Progress from '../components/ui/Progress'

const Clips = () => {
  const { clips } = useStream()
  const [filter, setFilter] = useState('all') // all, ready, generating
  const [sortBy, setSortBy] = useState('newest') // newest, oldest, most-viral

  const filteredClips = clips.filter(clip => {
    if (filter === 'all') return true
    return clip.status === filter
  })

  const sortedClips = [...filteredClips].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.created_at) - new Date(a.created_at)
      case 'oldest':
        return new Date(a.created_at) - new Date(b.created_at)
      case 'most-viral':
        return (b.engagement || 0) - (a.engagement || 0)
      default:
        return 0
    }
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'ready': return 'bg-green-500'
      case 'generating': return 'bg-yellow-500'
      case 'failed': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'ready': return 'Ready'
      case 'generating': return 'Generating...'
      case 'failed': return 'Failed'
      default: return 'Unknown'
    }
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-text mb-2">Your Clips</h1>
          <p className="text-muted">
            Manage and share your AI-generated viral moments
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input w-auto"
          >
            <option value="all">All Clips</option>
            <option value="ready">Ready</option>
            <option value="generating">Generating</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input w-auto"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="most-viral">Most Viral</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              {clips.length}
            </div>
            <div className="text-sm text-muted">Total Clips</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-1">
              {clips.filter(c => c.status === 'ready').length}
            </div>
            <div className="text-sm text-muted">Ready to Share</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-1">
              {clips.filter(c => c.status === 'generating').length}
            </div>
            <div className="text-sm text-muted">Processing</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-text mb-1">
              {Math.round(clips.reduce((acc, clip) => acc + (clip.engagement || 0), 0) / clips.length) || 0}%
            </div>
            <div className="text-sm text-muted">Avg Engagement</div>
          </div>
        </Card>
      </div>

      {/* Clips Grid */}
      {sortedClips.length === 0 ? (
        <Card className="text-center py-12">
          <Play className="h-16 w-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No clips yet</h3>
          <p className="text-muted mb-6">
            Start streaming and let our AI detect your viral moments
          </p>
          <Button>Go to Dashboard</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedClips.map((clip, index) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="overflow-hidden">
                {/* Thumbnail */}
                <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  {clip.status === 'ready' ? (
                    <div className="relative w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <Play className="h-12 w-12 text-primary" />
                      <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                        0:30
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center space-y-2">
                      <Progress variant="circular" value={75} />
                      <span className="text-sm text-muted">Processing...</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-3">
                  {/* Status */}
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${getStatusColor(clip.status)}`}></span>
                    <span className="text-sm font-medium text-text">
                      {getStatusText(clip.status)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted line-clamp-2">
                    {clip.hype_context || 'Viral moment detected from live stream'}
                  </p>

                  {/* Metadata */}
                  <div className="flex items-center space-x-4 text-xs text-muted">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(clip.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>30s</span>
                    </div>
                    {clip.engagement && (
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-3 w-3" />
                        <span>{clip.engagement}%</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 pt-2">
                    {clip.status === 'ready' ? (
                      <>
                        <Button size="sm" className="flex-1">
                          <Play className="h-4 w-4 mr-1" />
                          Play
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button disabled className="flex-1" size="sm">
                        Processing...
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Clips