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
import { BarChart3, Clock, Users, ArrowLeft, TrendingUp, PieChart } from "lucide-react";
import Link from "next/link";

interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

interface Poll {
  id: string;
  title: string;
  description: string;
  totalVotes: number;
  participants: number;
  createdAt: string;
  isActive: boolean;
  options: PollOption[];
}

function PollResultsView() {
  // Placeholder data - replace with actual data from your backend
  const poll: Poll = {
    id: "1",
    title: "What's your favorite programming language?",
    description: "A survey to understand developer preferences and help guide our technology decisions for upcoming projects.",
    totalVotes: 156,
    participants: 89,
    createdAt: "2 days ago",
    isActive: true,
    options: [
      { id: "1", text: "JavaScript/TypeScript", votes: 45, percentage: 29 },
      { id: "2", text: "Python", votes: 38, percentage: 24 },
      { id: "3", text: "Java", votes: 28, percentage: 18 },
      { id: "4", text: "C#", votes: 22, percentage: 14 },
      { id: "5", text: "Go", votes: 15, percentage: 10 },
      { id: "6", text: "Other", votes: 8, percentage: 5 },
    ],
  };

  const sortedOptions = [...poll.options].sort((a, b) => b.votes - a.votes);
  const winner = sortedOptions[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href={`/polls/${poll.id}`} className="inline-flex items-center text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Poll
        </Link>
      </div>

      <div className="max-w-6xl mx-auto">
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <CardTitle className="text-3xl mb-2">{poll.title}</CardTitle>
                <CardDescription className="text-lg">{poll.description}</CardDescription>
              </div>
              <Badge variant={poll.isActive ? "success" : "secondary"} className="ml-4">
                {poll.isActive ? "Active" : "Closed"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <BarChart3 className="h-8 w-8 text-blue-600 mb-2" />
                <span className="text-2xl font-bold">{poll.totalVotes}</span>
                <span className="text-gray-600 dark:text-gray-400">Total Votes</span>
              </div>
              <div className="flex flex-col items-center">
                <Users className="h-8 w-8 text-green-600 mb-2" />
                <span className="text-2xl font-bold">{poll.participants}</span>
                <span className="text-gray-600 dark:text-gray-400">Participants</span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="h-8 w-8 text-purple-600 mb-2" />
                <span className="text-2xl font-bold">{poll.createdAt}</span>
                <span className="text-gray-600 dark:text-gray-400">Created</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Winner Section */}
        <Card className="mb-8 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-green-600" />
              Poll Winner
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {winner.text}
              </div>
              <div className="text-2xl font-semibold text-gray-700 dark:text-gray-300">
                {winner.votes} votes ({winner.percentage}%)
              </div>
              <div className="mt-4">
                <Badge variant="success" className="text-lg px-4 py-2">
                  🏆 Winner
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Results */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-6 w-6 text-blue-600" />
              Detailed Results
            </CardTitle>
            <CardDescription>
              Complete breakdown of all voting options and their performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {sortedOptions.map((option, index) => (
                <div key={option.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="font-medium text-lg">{option.text}</span>
                      {index === 0 && (
                        <Badge variant="success" className="ml-2">
                          🥇 1st
                        </Badge>
                      )}
                      {index === 1 && (
                        <Badge variant="info" className="ml-2">
                          🥈 2nd
                        </Badge>
                      )}
                      {index === 2 && (
                        <Badge variant="warning" className="ml-2">
                          🥉 3rd
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold">{option.votes} votes</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {option.percentage}%
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 dark:bg-gray-700">
                    <div
                      className={`h-4 rounded-full transition-all duration-500 ${
                        index === 0 ? "bg-green-500" :
                        index === 1 ? "bg-blue-500" :
                        index === 2 ? "bg-yellow-500" :
                        "bg-gray-500"
                      }`}
                      style={{ width: `${option.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Poll Statistics</CardTitle>
            <CardDescription>
              Additional insights about this poll
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="font-medium">Participation Rate</span>
                  <span className="text-lg font-bold text-blue-600">
                    {Math.round((poll.participants / poll.totalVotes) * 100)}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="font-medium">Average Votes per Option</span>
                  <span className="text-lg font-bold text-green-600">
                    {Math.round(poll.totalVotes / poll.options.length)}
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="font-medium">Margin of Victory</span>
                  <span className="text-lg font-bold text-purple-600">
                    {winner.votes - sortedOptions[1]?.votes || 0} votes
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="font-medium">Total Options</span>
                  <span className="text-lg font-bold text-orange-600">
                    {poll.options.length}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function ProtectedPollResultsView() {
  return (
    <ProtectedRoute>
      <PollResultsView />
    </ProtectedRoute>
  );
}
