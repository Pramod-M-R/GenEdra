
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Play, 
  Clock, 
  Brain, 
  Database, 
  GitBranch, 
  Lightbulb,
  Plus 
} from "lucide-react";

const GAME_ICONS = {
  quiz: Brain,
  database_design: Database,
  flowchart_builder: GitBranch,
  concept_matching: Lightbulb
};

const DIFFICULTY_COLORS = {
  beginner: "bg-green-100 text-green-800 border-green-200",
  intermediate: "bg-yellow-100 text-yellow-800 border-yellow-200",
  advanced: "bg-red-100 text-red-800 border-red-200"
};

export default function RecentGames({ games, isLoading }) {
  if (isLoading) {
    return (
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Recent Games</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 border rounded-lg">
              <Skeleton className="h-5 w-48 mb-2" />
              <Skeleton className="h-4 w-32 mb-3" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-6 w-20" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Play className="w-5 h-5 text-purple-600" />
          Recent Games
        </CardTitle>
        <Button asChild variant="outline" size="sm">
          <Link to={createPageUrl("GameGenerator")}>
            <Plus className="w-4 h-4 mr-1" />
            Create New
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {games.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Lightbulb className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="font-medium">No games created yet</p>
            <p className="text-sm">Start by creating your first learning game!</p>
            <Button asChild className="mt-4" size="sm">
              <Link to={createPageUrl("GameGenerator")}>
                Create Game
              </Link>
            </Button>
          </div>
        ) : (
          games.slice(0, 5).map((game) => {
            const GameIcon = GAME_ICONS[game.game_type] || Brain;
            return (
              <div key={game.id} className="p-4 border rounded-xl hover:bg-gray-50 transition-all duration-200 group">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-lg flex items-center justify-center">
                      <GameIcon className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {game.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{game.topic}</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={DIFFICULTY_COLORS[game.difficulty]}>
                          {game.difficulty}
                        </Badge>
                        {game.estimated_time && (
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            {game.estimated_time} min
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link to={createPageUrl(`Game?id=${game.id}`)}>
                      <Play className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
