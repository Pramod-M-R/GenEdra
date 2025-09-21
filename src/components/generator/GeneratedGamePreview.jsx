import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Target } from "lucide-react";

export default function GeneratedGamePreview({ 
  generatedContent, 
  gameData, 
  onSave, 
  onBack 
}) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold">Review Your Generated Game</h3>
        <p className="text-gray-600">
          Here's what we created for you. You can save it or go back to make changes.
        </p>
      </div>

      <Card className="border-2 border-purple-200 bg-purple-50">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl text-purple-900">
                {generatedContent.title}
              </CardTitle>
              <p className="text-purple-700 mt-1">
                Topic: {gameData.topic}
              </p>
            </div>
            <Badge className="bg-purple-600 text-white">
              {gameData.gameType.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-600" />
              <span>{generatedContent.estimated_time} minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-600" />
              <span className="capitalize">{gameData.difficulty}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-600" />
              <span>Single Player</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h4 className="font-semibold mb-2">Game Instructions:</h4>
            <p className="text-gray-700 text-sm leading-relaxed">
              {generatedContent.instructions}
            </p>
          </div>

          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h4 className="font-semibold mb-2">Content Preview:</h4>
            <div className="text-sm text-gray-700">
              {gameData.gameType === 'quiz' && (
                <p>✓ {generatedContent.content.questions?.length || 0} interactive questions with explanations</p>
              )}
              {gameData.gameType === 'database_design' && (
                <p>✓ Database schema challenges with tables and relationships</p>
              )}
              {gameData.gameType === 'flowchart_builder' && (
                <p>✓ Step-by-step process building exercises</p>
              )}
              {gameData.gameType === 'concept_matching' && (
                <p>✓ Key concepts and definitions to match</p>
              )}
            </div>
          </div>

          {gameData.tags.length > 0 && (
            <div>
              <h4 className="font-semibold mb-2">Tags:</h4>
              <div className="flex flex-wrap gap-2">
                {gameData.tags.map(tag => (
                  <Badge key={tag} className="bg-purple-100 text-purple-800 border border-purple-300">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
  
      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button className="bg-purple-600 text-white" onClick={onSave}>
          Save Game
        </Button>
      </div>
    </div>
  );
}