import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Play, Share2, TrendingUp, Brain, Clock } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const Landing = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Hype Detection',
      description: 'Our AI analyzes chat and viewer engagement in real-time to identify your most viral moments automatically.',
    },
    {
      icon: Play,
      title: 'One-Click Clip Generation',
      description: 'Generate polished 30-second clips instantly from detected hype moments with optimized audio and timing.',
    },
    {
      icon: Share2,
      title: 'Social Media Optimization',
      description: 'Clips are automatically formatted for TikTok, Instagram Reels, and YouTube Shorts with perfect aspect ratios.',
    },
    {
      icon: TrendingUp,
      title: 'Monetization Pipeline',
      description: 'Track performance and identify sponsorship opportunities from your highest-performing viral moments.',
    },
  ]

  const stats = [
    { number: '10x', label: 'Faster clip creation' },
    { number: '95%', label: 'Accuracy in hype detection' },
    { number: '50+', label: 'Clips per month (Pro plan)' },
  ]

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="container pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-text mb-6 leading-tight">
              Capture <span className="text-primary">Viral Moments</span><br />
              Amplify Your Revenue
            </h1>
            <p className="text-xl text-muted mb-8 leading-relaxed">
              AI-powered live stream clip generation that automatically detects peak engagement moments 
              and creates ready-to-share content for maximum social impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button as={Link} to="/signup" size="lg" className="text-lg">
                Start Free Trial
              </Button>
              <Button as={Link} to="/pricing" variant="outline" size="lg" className="text-lg">
                View Pricing
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text mb-4">
            Never Miss a Viral Moment
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Our AI continuously monitors your stream to capture and optimize the moments 
            that drive the most engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="h-full">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted">
              From live stream to viral clip in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: '1',
                title: 'Connect Your Stream',
                description: 'Link your Twitch, YouTube, or other streaming platform to start monitoring.',
              },
              {
                step: '2',
                title: 'AI Detects Hype',
                description: 'Our AI analyzes chat and engagement metrics to identify viral moments.',
              },
              {
                step: '3',
                title: 'Share & Monetize',
                description: 'Get optimized clips ready for social media and track performance.',
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-text mb-2">
                  {step.title}
                </h3>
                <p className="text-muted">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <Card className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-text mb-4">
            Ready to Turn Hype into Revenue?
          </h2>
          <p className="text-xl text-muted mb-8">
            Join thousands of creators who are amplifying their reach with AI-powered clip generation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button as={Link} to="/signup" size="lg">
              Start Free Trial
            </Button>
            <Button as={Link} to="/pricing" variant="outline" size="lg">
              View Plans
            </Button>
          </div>
        </Card>
      </section>
    </div>
  )
}

export default Landing