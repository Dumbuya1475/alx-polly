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
import { BarChart3, Clock, Users, ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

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
  userVote?: string;
}

function PollDetailView() {
  // Placeholder data - replace with actual data from your backend
  const [poll, setPoll] = useState<Poll>({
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
  });

  const [selectedOption, setSelectedOption] = useState<string | null>(poll.userVote || null);
  const [hasVoted, setHasVoted] = useState<boolean>(!!poll.userVote);

  const handleVote = () => {
    if (!selectedOption) return;
    
    // Update the poll with the new vote
    setPoll(prev => ({
      ...prev,
      totalVotes: prev.totalVotes + 1,
      participants: prev.participants + 1,
      options: prev.options.map(option => 
        option.id === selectedOption 
          ? { ...option, votes: option.votes + 1 }
          : option
      ),
      userVote: selectedOption,
    }));
    
    setHasVoted(true);
    
    // Here you would typically make an API call to save the vote
    console.log(`Voted for option: ${selectedOption}`);
  };

  const getOptionPercentage = (votes: number) => {
    return poll.totalVotes > 0 ? Math.round((votes / poll.totalVotes) * 100) : 0;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/polls" className="inline-flex items-center text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Polls
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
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

        {!hasVoted && poll.isActive ? (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Cast Your Vote</CardTitle>
              <CardDescription>Select your preferred option below</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {poll.options.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedOption === option.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name="poll-option"
                      value={option.id}
                      checked={selectedOption === option.id}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between w-full">
                      <span className="text-lg">{option.text}</span>
                      {selectedOption === option.id && (
                        <CheckCircle className="h-5 w-5 text-blue-600" />
                      )}
                    </div>
                  </label>
                ))}
              </div>
              <div className="mt-6">
                <Button 
                  onClick={handleVote} 
                  disabled={!selectedOption}
                  className="w-full"
                >
                  Submit Vote
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Poll Results</CardTitle>
              {hasVoted && (
                <CardDescription>
                  You voted for: <strong>{poll.options.find(opt => opt.id === poll.userVote)?.text}</strong>
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {poll.options.map((option) => {
                  const percentage = getOptionPercentage(option.votes);
                  return (
                    <div key={option.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{option.text}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {option.votes} votes ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700">
                        <div
                          className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {!poll.isActive && (
          <Card className="bg-gray-50 dark:bg-gray-800">
            <CardContent className="pt-6">
              <p className="text-center text-gray-600 dark:text-gray-400">
                This poll is no longer active and cannot accept new votes.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function ProtectedPollDetailView() {
  return (
    <ProtectedRoute>
      <PollDetailView />
    </ProtectedRoute>
  );
}
