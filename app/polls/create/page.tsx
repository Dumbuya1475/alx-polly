import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CreatePoll() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="mb-6">
        <Link href="/polls" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create New Poll</CardTitle>
          <CardDescription>
            Create a new poll to gather opinions from your audience
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Poll Title *</Label>
              <Input
                id="title"
                placeholder="What's your favorite programming language?"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Provide more context about your poll..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Poll Options *</Label>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input placeholder="Option 1" required />
                  <Button type="button" variant="outline" size="icon" className="shrink-0">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Option 2" required />
                  <Button type="button" variant="outline" size="icon" className="shrink-0">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Option 3" />
                  <Button type="button" variant="outline" size="icon" className="shrink-0">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Button type="button" variant="outline" className="mt-2">
                <Plus className="h-4 w-4 mr-2" />
                Add Option
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="datetime-local"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxVotes">Max Votes per User</Label>
                <Input
                  id="maxVotes"
                  type="number"
                  min="1"
                  defaultValue="1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="visibility">Visibility</Label>
              <select
                id="visibility"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              >
                <option value="public">Public - Anyone can vote</option>
                <option value="private">Private - Invite only</option>
                <option value="restricted">Restricted - Email verification required</option>
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Create Poll
              </Button>
              <Link href="/polls" className="flex-1">
                <Button type="button" variant="outline" className="w-full">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
