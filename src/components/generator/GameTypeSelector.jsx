import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function GameTypeSelector({ 
  gameTypes, 
  gameData, 
  setGameData, 
  onBack, 
  onGenerate, 
  isGenerating 
}) {
  const selectGameType = (gameType) => {
    setGameData(prev => ({ ...prev, gameType }));
  };

  const canGenerate = gameData.gameType.length > 0;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold">Choose Your Game Type</h3>
        <p className="text-gray-600">
          Select the type of interactive game that best fits your learning style
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gameTypes.map((type) => {
          const isSelected = gameData.gameType === type.id;
          const Icon = type.icon;
          
          return (
            <Card
              key={type.id}
              className={`cursor-pointer transition-all duration-200 border-2 hover:shadow-lg ${
                isSelected 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => selectGameType(type.id)}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className={`w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{type.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{type.description}</p>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 bg-purple-500 rounded-full mx-auto flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button 
          onClick={onGenerate}
          disabled={!canGenerate || isGenerating}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating Game...
            </>
          ) : (
            "Generate Game"
          )}
        </Button>
      </div>
    </div>
  );
}