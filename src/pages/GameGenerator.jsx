
import React, { useState } from "react";
import { Game } from "@/entities/Game";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createPageUrl } from "@/utils";
import { 
  Sparkles, 
  Gamepad2, 
  Brain, 
  Database, 
  GitBranch, // Changed Sitemap to GitBranch
  Loader2,
  CheckCircle,
  Lightbulb
} from "lucide-react";

import TopicInput from "../components/generator/TopicInput";
import GameTypeSelector from "../components/generator/GameTypeSelector";
import GeneratedGamePreview from "../components/generator/GeneratedGamePreview";

const GAME_TYPES = [
  {
    id: "quiz",
    title: "Interactive Quiz",
    description: "Multiple choice questions with explanations",
    icon: Brain,
    color: "from-blue-500 to-indigo-500"
  },
  {
    id: "database_design",
    title: "Database Designer",
    description: "Create and manage database relationships",
    icon: Database,
    color: "from-green-500 to-emerald-500"
  },
  {
    id: "flowchart_builder",
    title: "Process Builder",
    description: "Build flowcharts and process diagrams",
    icon: GitBranch, // Changed Sitemap to GitBranch
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "concept_matching",
    title: "Concept Matcher",
    description: "Match concepts with their definitions",
    icon: Lightbulb,
    color: "from-orange-500 to-red-500"
  }
];

export default function GameGenerator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [gameData, setGameData] = useState({
    topic: "",
    description: "",
    gameType: "",
    difficulty: "beginner",
    tags: []
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(null);
  const [savedGame, setSavedGame] = useState(null);

  const generateGameContent = async () => {
    setIsGenerating(true);
    try {
      const prompt = `Create an educational game about "${gameData.topic}" for ${gameData.difficulty} level students.
      Game type: ${gameData.gameType}
      Description: ${gameData.description}
      
      Generate engaging content including:
      - For quiz: 10 multiple choice questions with explanations
      - For database_design: Schema design challenges with tables, relationships, and queries
      - For flowchart_builder: Step-by-step process building exercises
      - For concept_matching: Key concepts and their definitions to match
      
      Make it educational, engaging, and appropriate for the difficulty level.`;

      const response = await InvokeLLM({
        prompt,
        response_json_schema: {
          type: "object",
          properties: {
            title: { type: "string" },
            instructions: { type: "string" },
            estimated_time: { type: "number" },
            content: { 
              type: "object",
              description: "Game-specific content based on the game type"
            }
          }
        }
      });

      setGeneratedContent(response);
      setCurrentStep(3);
    } catch (error) {
      console.error("Error generating game:", error);
    }
    setIsGenerating(false);
  };

  const saveGame = async () => {
    try {
      const newGame = await Game.create({
        title: generatedContent.title,
        topic: gameData.topic,
        description: gameData.description,
        game_type: gameData.gameType,
        difficulty: gameData.difficulty,
        content: generatedContent.content,
        tags: gameData.tags,
        estimated_time: generatedContent.estimated_time,
        is_public: true
      });

      setSavedGame(newGame);
      setCurrentStep(4);
    } catch (error) {
      console.error("Error saving game:", error);
    }
  };

  const resetGenerator = () => {
    setCurrentStep(1);
    setGameData({
      topic: "",
      description: "",
      gameType: "",
      difficulty: "beginner",
      tags: []
    });
    setGeneratedContent(null);
    setSavedGame(null);
  };

  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-full">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">AI-Powered Game Creation</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold">
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Create Learning Games
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Turn any topic into an engaging educational game using AI. Simply describe what you want to learn!
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center">
          <div className="flex items-center gap-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-8 h-0.5 ${
                    currentStep > step ? 'bg-gradient-to-r from-purple-600 to-indigo-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-purple-600" />
              {currentStep === 1 && "Choose Your Topic"}
              {currentStep === 2 && "Select Game Type"}
              {currentStep === 3 && "Review Generated Game"}
              {currentStep === 4 && "Game Created Successfully!"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {currentStep === 1 && (
              <TopicInput 
                gameData={gameData}
                setGameData={setGameData}
                onNext={() => setCurrentStep(2)}
              />
            )}

            {currentStep === 2 && (
              <GameTypeSelector
                gameTypes={GAME_TYPES}
                gameData={gameData}
                setGameData={setGameData}
                onBack={() => setCurrentStep(1)}
                onGenerate={generateGameContent}
                isGenerating={isGenerating}
              />
            )}

            {currentStep === 3 && generatedContent && (
              <GeneratedGamePreview
                generatedContent={generatedContent}
                gameData={gameData}
                onSave={saveGame}
                onBack={() => setCurrentStep(2)}
              />
            )}

            {currentStep === 4 && savedGame && (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Game Created Successfully!</h3>
                  <p className="text-gray-600">
                    Your game "{savedGame.title}" is now ready to play and share.
                  </p>
                </div>
                <div className="flex justify-center gap-4">
                  <Button onClick={resetGenerator} variant="outline">
                    Create Another Game
                  </Button>
                  <Button asChild>
                    <a href={createPageUrl(`Game?id=${savedGame.id}`)}>
                      Play Game
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
