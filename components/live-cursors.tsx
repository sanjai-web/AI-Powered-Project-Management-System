'use client';

import { useStore } from '@/lib/store';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Cursor {
  userId: string;
  x: number;
  y: number;
  userName: string;
  color: string;
}

export function LiveCursors() {
  const users = useStore((state) => state.users);
  const currentUser = useStore((state) => state.currentUser);
  const [cursors, setCursors] = useState<Cursor[]>([]);

  useEffect(() => {
    // Simulate other users' cursors moving around
    const interval = setInterval(() => {
      const onlineUsers = users.filter(
        (u) => u.isOnline && u.id !== currentUser?.id
      );

      const newCursors = onlineUsers.slice(0, 2).map((user) => ({
        userId: user.id,
        x: Math.random() * (window.innerWidth - 100),
        y: Math.random() * (window.innerHeight - 100),
        userName: user.name.split(' ')[0],
        color: user.color,
      }));

      setCursors(newCursors);
    }, 3000);

    return () => clearInterval(interval);
  }, [users, currentUser]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <AnimatePresence>
        {cursors.map((cursor) => (
          <motion.div
            key={cursor.userId}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, x: cursor.x, y: cursor.y }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="absolute left-0 top-0"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z"
                fill={cursor.color}
                stroke="white"
                strokeWidth="1"
              />
            </svg>
            <div
              className="ml-4 -mt-2 rounded-full px-2 py-1 text-xs font-medium text-white shadow-lg"
              style={{ backgroundColor: cursor.color }}
            >
              {cursor.userName}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
