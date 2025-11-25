"use client";

import ProtectedRoute from "@/app/components/ProtectedRoute";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Clock, Plus, Users } from "lucide-react";
import Link from "next/link";

function PollsDashboard() {
  // Placeholder data - replace with actual data from your backend
  const polls = [
    {
      id: "1",
      title: "What's your favorite programming language?",
      description: "A survey to understand developer preferences",
      totalVotes: 156,
      participants: 89,
      createdAt: "2 days ago",
      isActive: true,
    },
    {
      id: "2",
      title: "Best framework for 2024?",
      description: "Vote for your preferred web development framework",
      totalVotes: 203,
      participants: 134,
      createdAt: "1 week ago",
      isActive: true,
    },
    {
      id: "3",
      title: "Remote work preferences",
      description: "How do you prefer to work?",
      totalVotes: 78,
      participants: 45,
      createdAt: "3 days ago",
      isActive: false,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Polls Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Create, manage, and participate in polls
          </p>
        </div>
        <Link href="/polls/create">
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Create New Poll
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {polls.map((poll) => (
          <Card key={poll.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{poll.title}</CardTitle>
                <Badge variant={poll.isActive ? "success" : "secondary"}>
                  {poll.isActive ? "Active" : "Closed"}
                </Badge>
              </div>
              <CardDescription>{poll.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Total Votes
                  </div>
                  <span className="font-medium">{poll.totalVotes}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Participants
                  </div>
                  <span className="font-medium">{poll.participants}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Created
                  </div>
                  <span className="font-medium">{poll.createdAt}</span>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Link href={`/polls/${poll.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    View Poll
                  </Button>
                </Link>
                <Link href={`/polls/${poll.id}/results`} className="flex-1">
                  <Button variant="secondary" className="w-full">
                    Results
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {polls.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No polls yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Create your first poll to get started
            </p>
            <Link href="/polls/create">
              <Button>Create Your First Poll</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function ProtectedPollsDashboard() {
  return (
    <ProtectedRoute>
      <PollsDashboard />
    </ProtectedRoute>
  );
}
