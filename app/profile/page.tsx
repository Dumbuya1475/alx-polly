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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  User, 
  Mail, 
  Calendar, 
  BarChart3, 
  Edit, 
  Save, 
  X,
  Clock,
  Users,
  Plus
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/app/context/AuthContext";

interface UserPoll {
  id: string;
  title: string;
  totalVotes: number;
  participants: number;
  createdAt: string;
  isActive: boolean;
}

function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    displayName: user?.user_metadata?.full_name || "User",
    bio: "No bio yet. Click edit to add one!",
    location: "Not specified",
  });

  // Placeholder data - replace with actual data from your backend
  const userPolls: UserPoll[] = [
    {
      id: "1",
      title: "What's your favorite programming language?",
      totalVotes: 156,
      participants: 89,
      createdAt: "2 days ago",
      isActive: true,
    },
    {
      id: "2",
      title: "Best framework for 2024?",
      totalVotes: 203,
      participants: 134,
      createdAt: "1 week ago",
      isActive: true,
    },
    {
      id: "3",
      title: "Remote work preferences",
      totalVotes: 78,
      participants: 45,
      createdAt: "3 days ago",
      isActive: false,
    },
  ];

  const handleSave = () => {
    // Here you would typically make an API call to update the profile
    console.log("Saving profile:", profileData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset to original data
    setProfileData({
      displayName: user?.user_metadata?.full_name || "User",
      bio: "No bio yet. Click edit to add one!",
      location: "Not specified",
    });
    setIsEditing(false);
  };

  const stats = {
    totalPolls: userPolls.length,
    activePolls: userPolls.filter(poll => poll.isActive).length,
    totalVotes: userPolls.reduce((sum, poll) => sum + poll.totalVotes, 0),
    totalParticipants: userPolls.reduce((sum, poll) => sum + poll.participants, 0),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-3xl">
                    {isEditing ? (
                      <Input
                        value={profileData.displayName}
                        onChange={(e) => setProfileData({ ...profileData, displayName: e.target.value })}
                        className="text-3xl font-bold"
                      />
                    ) : (
                      profileData.displayName
                    )}
                  </CardTitle>
                  <CardDescription className="text-lg flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {user?.email}
                  </CardDescription>
                </div>
              </div>
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <Button onClick={handleSave} size="sm">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button onClick={handleCancel} variant="outline" size="sm">
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Bio
                  </Label>
                  {isEditing ? (
                    <Input
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900 dark:text-gray-100">
                      {profileData.bio}
                    </p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Location
                  </Label>
                  {isEditing ? (
                    <Input
                      value={profileData.location}
                      onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900 dark:text-gray-100">
                      {profileData.location}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>Member since {new Date(user?.created_at || Date.now()).toLocaleDateString()}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{stats.totalPolls}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Polls</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{stats.activePolls}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Active Polls</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Poll Statistics</CardTitle>
            <CardDescription>
              Overview of your polling activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-2xl font-bold">{stats.totalPolls}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Polls Created</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-2xl font-bold">{stats.totalParticipants}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Participants</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-2xl font-bold">{stats.totalVotes}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Votes</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-8 h-8 text-orange-600" />
                </div>
                <div className="text-2xl font-bold">{stats.activePolls}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Active Polls</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User's Polls */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Your Polls</CardTitle>
                <CardDescription>
                  Manage and view all polls you've created
                </CardDescription>
              </div>
              <Link href="/polls/create">
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Poll
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {userPolls.length > 0 ? (
              <div className="space-y-4">
                {userPolls.map((poll) => (
                  <div
                    key={poll.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-medium text-lg">{poll.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                        <span className="flex items-center gap-1">
                          <BarChart3 className="w-4 h-4" />
                          {poll.totalVotes} votes
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {poll.participants} participants
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {poll.createdAt}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={poll.isActive ? "success" : "secondary"}>
                        {poll.isActive ? "Active" : "Closed"}
                      </Badge>
                      <div className="flex gap-2">
                        <Link href={`/polls/${poll.id}`}>
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </Link>
                        <Link href={`/polls/${poll.id}/results`}>
                          <Button variant="outline" size="sm">
                            Results
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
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
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function ProtectedProfilePage() {
  return (
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  );
}
