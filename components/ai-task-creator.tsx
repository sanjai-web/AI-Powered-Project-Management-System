'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Wand2, CheckCircle2, Clock, Users, Flag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AITaskSuggestion } from '@/lib/types';

export function AITaskCreator() {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [suggestion, setSuggestion] = useState<AITaskSuggestion | null>(null);

  const handleAnalyze = () => {
    if (!input.trim()) return;

    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockSuggestion: AITaskSuggestion = {
        title: 'Implement User Authentication System',
        description: 'Set up OAuth2 authentication with social login support (Google, GitHub) and JWT token management. Include password reset functionality and email verification.',
        priority: 'high',
        estimatedHours: 24,
        suggestedAssignees: ['user-2', 'user-4'],
        tags: ['backend', 'security', 'authentication'],
        confidence: 0.92,
      };
      
      setSuggestion(mockSuggestion);
      setIsProcessing(false);
    }, 2000);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'high':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'low':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      default:
        return '';
    }
  };

  return (
    <Card className="border-2 border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-transparent">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          AI Task Creator
        </CardTitle>
        <CardDescription>
          Describe your task in natural language, and AI will parse it into a structured task
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Textarea
            placeholder="e.g., 'We need to add user authentication with Google and GitHub login by next week. This is high priority and should be handled by the backend team.'"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[100px]"
          />
        </div>

        <Button
          onClick={handleAnalyze}
          disabled={!input.trim() || isProcessing}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
        >
          {isProcessing ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Wand2 className="mr-2 h-4 w-4" />
              </motion.div>
              Analyzing with AI...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Analyze & Create Task
            </>
          )}
        </Button>

        <AnimatePresence>
          {suggestion && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4 rounded-lg border-2 border-purple-500/30 bg-card p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span className="font-semibold">AI Suggestion</span>
                    <Badge variant="outline" className="bg-purple-500/10 text-purple-500">
                      {(suggestion.confidence * 100).toFixed(0)}% confidence
                    </Badge>
                  </div>
                  <h4 className="mb-2 text-lg font-semibold">{suggestion.title}</h4>
                  <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Flag className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Priority:</span>
                  <Badge variant="outline" className={getPriorityColor(suggestion.priority)}>
                    {suggestion.priority}
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Estimate:</span>
                  <Badge variant="outline">{suggestion.estimatedHours}h</Badge>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Assignees:</span>
                  <Badge variant="outline">{suggestion.suggestedAssignees.length} suggested</Badge>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {suggestion.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Button className="flex-1" size="sm">
                  Create Task
                </Button>
                <Button variant="outline" size="sm" onClick={() => setSuggestion(null)}>
                  Dismiss
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
