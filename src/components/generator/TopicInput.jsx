import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

const POPULAR_TOPICS = [
  "Database Management Systems",
  "Data Structures and Algorithms", 
  "Machine Learning Basics",
  "Web Development",
  "Operating Systems",
  "Software Engineering",
  "Computer Networks",
  "Cybersecurity Fundamentals"
];

export default function TopicInput({ gameData, setGameData, onNext }) {
  const [newTag, setNewTag] = React.useState("");

  const addTag = () => {
    if (newTag.trim() && !gameData.tags.includes(newTag.trim())) {
      setGameData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove) => {
    setGameData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const selectPopularTopic = (topic) => {
    setGameData(prev => ({ ...prev, topic }));
  };

  const canProceed = gameData.topic.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="topic" className="text-base font-medium">
          What do you want to learn about? *
        </Label>
        <Input
          id="topic"
          placeholder="e.g., Database Management Systems, Machine Learning, Web Development..."
          value={gameData.topic}
          onChange={(e) => setGameData(prev => ({ ...prev, topic: e.target.value }))}
          className="text-lg p-4 h-12"
        />
        
        {/* Popular Topics */}
        <div className="mt-3">
          <p className="text-sm text-gray-600 mb-2">Popular topics:</p>
          <div className="flex flex-wrap gap-2">
            {POPULAR_TOPICS.map((topic) => (
              <Button
                key={topic}
                variant="outline"
                size="sm"
                onClick={() => selectPopularTopic(topic)}
                className="text-xs h-7"
              >
                {topic}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">
          Describe what specific aspects you'd like to focus on
        </Label>
        <Textarea
          id="description"
          placeholder="Optional: Add more details about what you want to learn, any specific concepts, or learning goals..."
          value={gameData.description}
          onChange={(e) => setGameData(prev => ({ ...prev, description: e.target.value }))}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label>Difficulty Level</Label>
        <Select
          value={gameData.difficulty}
          onValueChange={(value) => setGameData(prev => ({ ...prev, difficulty: value }))}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Beginner - New to the topic</SelectItem>
            <SelectItem value="intermediate">Intermediate - Some experience</SelectItem>
            <SelectItem value="advanced">Advanced - Strong background</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Tags (Optional)</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Add a tag..."
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTag()}
          />
          <Button type="button" onClick={addTag} variant="outline">
            Add
          </Button>
        </div>
        {gameData.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {gameData.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="gap-1">
                {tag}
                <X 
                  className="w-3 h-3 cursor-pointer" 
                  onClick={() => removeTag(tag)}
                />
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <Button 
          onClick={onNext}
          disabled={!canProceed}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
        >
          Next: Choose Game Type
        </Button>
      </div>
    </div>
  );
}