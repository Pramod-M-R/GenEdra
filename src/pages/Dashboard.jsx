import React, { useState, useEffect } from "react";
import { Game, GameSession, Diagram } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Trophy,
  Clock,
  Target,
  TrendingUp,
  BookOpen,
  Gamepad2,
  FileImage,
  Sparkles,
  Play,
  Award
} from "lucide-react";

import StatsCard from "../components/dashboard/StatsCard";
import RecentGames from "../components/dashboard/RecentGames";
import LearningStreak from "../components/dashboard/LearningStreak";
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {
  const [games, setGames] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [diagrams, setDiagrams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [gamesData, sessionsData, diagramsData] = await Promise.all([
        Game.list('-created_date', 10),
        GameSession.list('-created_date', 10),
        Diagram.list('-created_date', 5)
      ]);
      
      setGames(gamesData);
      setSessions(sessionsData);
      setDiagrams(diagramsData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
    setIsLoading(false);
  };

  const completedGames = sessions.filter(s => s.completed).length;
  const totalPlayTime = sessions.reduce((sum, s) => sum + (s.time_spent || 0), 0);
  const averageScore = sessions.length > 0 
    ? sessions.reduce((sum, s) => sum + (s.score || 0), 0) / sessions.length 
    : 0;

  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-full">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Welcome back, Learner!</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Your Learning Journey
            </span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Transform your curiosity into knowledge through interactive games and visual learning
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Games Completed"
            value={completedGames}
            icon={Trophy}
            bgColor="from-yellow-500 to-orange-500"
            trend={`${games.length} total created`}
          />
          <StatsCard
            title="Learning Time"
            value={`${Math.round(totalPlayTime)} min`}
            icon={Clock}
            bgColor="from-blue-500 to-indigo-500"
            trend="This week"
          />
          <StatsCard
            title="Average Score"
            value={`${Math.round(averageScore)}%`}
            icon={Target}
            bgColor="from-green-500 to-emerald-500"
            trend="Keep improving!"
          />
          <StatsCard
            title="Diagrams Created"
            value={diagrams.length}
            icon={FileImage}
            bgColor="from-purple-500 to-pink-500"
            trend="Visual learning"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Games */}
          <div className="lg:col-span-2">
            <RecentGames games={games} isLoading={isLoading} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <QuickActions />
            <LearningStreak sessions={sessions} />
            
            {/* Achievement Card */}
            <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <CardTitle className="text-lg">Latest Achievement</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h3 className="font-semibold">Game Master</h3>
                  <p className="text-indigo-100 text-sm">
                    Completed 5 educational games this week!
                  </p>
                  <div className="flex items-center gap-2 pt-2">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Trophy className="w-4 h-4 text-yellow-300" />
                    </div>
                    <span className="text-sm font-medium">+50 XP</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}