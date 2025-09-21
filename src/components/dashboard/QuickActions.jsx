import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Sparkles, FileImage, Library, Plus } from "lucide-react";

const quickActions = [
  {
    title: "Create Game",
    description: "Generate new learning games",
    icon: Sparkles,
    href: createPageUrl("GameGenerator"),
    color: "from-purple-500 to-indigo-500"
  },
  {
    title: "Convert PDF",
    description: "Turn PDFs into visual diagrams",
    icon: FileImage,
    href: createPageUrl("PDFConverter"),
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Browse Library",
    description: "Explore existing games",
    icon: Library,
    href: createPageUrl("GameLibrary"),
    color: "from-blue-500 to-cyan-500"
  }
];

export default function QuickActions() {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Plus className="w-5 h-5 text-purple-600" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {quickActions.map((action, index) => (
          <Button
            key={index}
            asChild
            variant="outline"
            className="w-full justify-start h-auto p-4 hover:shadow-md transition-all duration-200"
          >
            <Link to={action.href}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${action.color} rounded-lg flex items-center justify-center shadow-lg`}>
                  <action.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">{action.title}</div>
                  <div className="text-xs text-gray-500">{action.description}</div>
                </div>
              </div>
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}