'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const roles = [
  { id: 'owner', name: 'Owner', description: 'Full access to all features', color: 'bg-purple-500' },
  { id: 'admin', name: 'Admin', description: 'Manage projects and invite members', color: 'bg-blue-500' },
  { id: 'member', name: 'Member', description: 'Create and edit tasks', color: 'bg-green-500' },
  { id: 'guest', name: 'Guest', description: 'View and comment only', color: 'bg-gray-500' },
];

export default function RoleSelector() {
  const [mounted, setMounted] = useState(false);
  const initializeData = useStore((state) => state.initializeData);
  const setCurrentUser = useStore((state) => state.setCurrentUser);
  const users = useStore((state) => state.users);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    initializeData();
  }, [initializeData]);

  const handleSelectRole = (roleId: string) => {
    const user = users.find((u) => u.role === roleId);
    if (user) {
      setCurrentUser(user);
      // Use setTimeout to ensure state is updated before navigation
      setTimeout(() => {
        router.push('/dashboard');
      }, 100);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/50">
              <Sparkles className="h-7 w-7 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold">AI Project Manager</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Select a role to explore the demo
          </p>
          <Badge variant="outline" className="mt-2">
            Frontend Demo - No Backend Required
          </Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group cursor-pointer transition-all hover:border-primary hover:shadow-lg">
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full ${role.color}`} />
                    <CardTitle>{role.name}</CardTitle>
                  </div>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className="w-full"
                    onClick={() => handleSelectRole(role.id)}
                  >
                    Continue as {role.name}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>This is a high-fidelity demo showcasing UI/UX and role-based permissions.</p>
          <p>All data is mocked and stored locally.</p>
        </div>
      </motion.div>
    </div>
  );
}
