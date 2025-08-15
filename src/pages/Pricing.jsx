import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Zap, Crown, Star } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for trying out HypeClip AI',
      icon: Zap,
      features: [
        '5 clips per month',
        'Basic AI hype detection',
        'Standard clip quality',
        'Manual sharing',
        'Community support',
      ],
      limitations: [
        'Limited to 720p resolution',
        'No priority processing',
        'No advanced analytics',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/month',
      description: 'Ideal for growing content creators',
      icon: Star,
      features: [
        '50 clips per month',
        'Advanced AI detection',
        'HD clip quality (1080p)',
        'Auto social formatting',
        'Analytics dashboard',
        'Priority support',
        'Custom thumbnails',
      ],
      limitations: [],
      cta: 'Start Pro Trial',
      popular: true,
    },
    {
      name: 'Premium',
      price: '$99',
      period: '/month',
      description: 'For professional streamers and agencies',
      icon: Crown,
      features: [
        'Unlimited clips',
        'AI-powered monetization insights',
        '4K clip quality',
        'White-label options',
        'API access',
        'Dedicated account manager',
        'Advanced analytics',
        'Priority processing',
        'Custom integrations',
      ],
      limitations: [],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <div className="container py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-text mb-6">
          Choose Your Plan
        </h1>
        <p className="text-xl text-muted">
          Scale your content creation with AI-powered clip generation. 
          Start free and upgrade as you grow.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative"
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}
            
            <Card 
              variant="elevated" 
              className={`h-full ${plan.popular ? 'ring-2 ring-primary' : ''}`}
            >
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <plan.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-text mb-2">{plan.name}</h3>
                <p className="text-muted mb-4">{plan.description}</p>
                <div className="flex items-end justify-center">
                  <span className="text-4xl font-bold text-text">{plan.price}</span>
                  <span className="text-muted ml-1">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-text">{feature}</span>
                  </div>
                ))}
                
                {plan.limitations.map((limitation, limitationIndex) => (
                  <div key={limitationIndex} className="flex items-start space-x-3 opacity-60">
                    <div className="w-5 h-5 flex-shrink-0 mt-0.5 flex items-center justify-center">
                      <div className="w-1 h-1 bg-muted rounded-full"></div>
                    </div>
                    <span className="text-muted text-sm">{limitation}</span>
                  </div>
                ))}
              </div>

              <Button 
                as={Link}
                to="/signup"
                variant={plan.popular ? 'primary' : 'outline'}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-text text-center mb-12">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-6">
          {[
            {
              question: "How does the AI detect hype moments?",
              answer: "Our AI analyzes chat velocity, sentiment, emote usage, and viewer engagement patterns in real-time to identify moments of peak excitement and viral potential."
            },
            {
              question: "What platforms are supported?",
              answer: "We currently support Twitch, YouTube Live, and are expanding to other major streaming platforms. Each platform integration includes chat analysis and stream monitoring."
            },
            {
              question: "Can I cancel my subscription anytime?",
              answer: "Yes, you can cancel your subscription at any time. You'll continue to have access to your plan features until the end of your billing period."
            },
            {
              question: "Do you offer refunds?",
              answer: "We offer a 14-day money-back guarantee for all paid plans. If you're not satisfied, contact our support team for a full refund."
            },
            {
              question: "How long does clip generation take?",
              answer: "Pro users get clips generated within 2-3 minutes, while Premium users enjoy priority processing with clips ready in under 1 minute."
            }
          ].map((faq, index) => (
            <Card key={index}>
              <h3 className="text-lg font-semibold text-text mb-2">
                {faq.question}
              </h3>
              <p className="text-muted">
                {faq.answer}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-text mb-4">
          Ready to Amplify Your Content?
        </h2>
        <p className="text-xl text-muted mb-8">
          Join thousands of creators who are turning their live streams into viral social content.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button as={Link} to="/signup" size="lg">
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg">
            Schedule Demo
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Pricing