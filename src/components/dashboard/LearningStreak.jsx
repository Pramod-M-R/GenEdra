import React from "react";
import PropTypes from "prop-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame } from "lucide-react";
import { format, isToday, subDays } from "date-fns";

function LearningStreak({ sessions = [] }) {
  // Calculate learning streak (simplified logic)
  const getStreakData = () => {
    const today = new Date();
    const recentSessions = sessions.filter(session => {
      const sessionDate = new Date(session.created_date);
      if (isNaN(sessionDate)) return false;
      const daysDiff = Math.floor((today - sessionDate) / (1000 * 60 * 60 * 24));
      return daysDiff <= 6 && daysDiff >= 0;
    });

    const streakDays = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(today, i);
      const hasSession = recentSessions.some(session => {
        const sessionDate = new Date(session.created_date);
        if (isNaN(sessionDate)) return false;
        return format(sessionDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
      });
      streakDays.push({
        date,
        hasSession,
        isToday: isToday(date)
      });
    }

    // Calculate current streak
    let currentStreak = 0;
    for (let i = streakDays.length - 1; i >= 0; i--) {
      if (streakDays[i].hasSession) {
        currentStreak++;
      } else {
        break;
      }
    }

    return { streakDays, currentStreak };
  };

  const { streakDays, currentStreak } = getStreakData();

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-red-50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Flame className="w-5 h-5 text-orange-500" />
          Learning Streak
          <Badge variant="secondary" className="bg-orange-100 text-orange-700">
            {currentStreak} days
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-7 gap-2">
          {streakDays.map((day, index) => (
            <div key={index} className="text-center">
              <div className="text-xs text-gray-500 mb-1">
                {format(day.date, 'EEE')}
              </div>
              <div
                className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center
                  ${day.hasSession ? "bg-orange-400 text-white" : "bg-gray-200 text-gray-400"}
                  ${day.isToday ? "border-2 border-orange-600" : ""}
                `}
              >
                {day.hasSession ? <Flame className="w-4 h-4" /> : "-"}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

LearningStreak.propTypes = {
  sessions: PropTypes.arrayOf(
    PropTypes.shape({
      created_date: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
    })
  )
};

export default LearningStreak;
