import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

export default function StatsCard({ title, value, icon: Icon, bgColor, trend }) {
  return (
    <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <div className={`absolute -top-2 -right-2 w-24 h-24 bg-gradient-to-br ${bgColor} rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
      <CardHeader className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <div className="text-3xl font-bold text-gray-900">
              {value}
            </div>
          </div>
          <div className={`p-3 rounded-xl bg-gradient-to-br ${bgColor} shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span>{trend}</span>
          </div>
        )}
      </CardHeader>
    </Card>
  );
}