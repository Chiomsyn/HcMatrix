"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface ActionItem {
  id: string;
  text: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

export default function ActionItems() {
  const [actionItems, setActionItems] = useState<ActionItem[]>([
    {
      id: "1",
      text: "Approve 3 leave requests",
      priority: "high",
      completed: false,
    },
    {
      id: "2",
      text: "Schedule interviews for Marketing position",
      priority: "medium",
      completed: true,
    },
    {
      id: "3",
      text: "Send benefits enrollment reminder",
      priority: "low",
      completed: false,
    },
  ]);

  const toggleItem = (id: string) => {
    setActionItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 text-red-400";
      case "medium":
        return "bg-yellow-500/20 text-yellow-400";
      case "low":
        return "bg-green-500/20 text-green-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-zinc-100">
      <h3 className="font-medium mb-4">Action Items</h3>

      <div className="space-y-4">
        {actionItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Checkbox
                id={`item-${item.id}`}
                checked={item.completed}
                onCheckedChange={() => toggleItem(item.id)}
                className="data-[state=checked]:bg-black rounded text-white data-[state=checked]:border-black"
              />
              <label
                htmlFor={`item-${item.id}`}
                className={`text-sm cursor-pointer transition-all ${
                  item.completed
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {item.text}
              </label>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`${getPriorityColor(
                  item.priority,
                )} px-3 py-1 rounded-full text-xs font-medium`}
              >
                {item.priority}
              </span>
              <div
                className={cn(
                  "border rounded-full p-0.5",
                  item.completed
                    ? "border-green-500"
                    : "border-gray-300 h-3 w-3",
                )}
              >
                {item.completed && (
                  <Check className={cn("h-2 w-2 text-green-500")} />
                )}
              </div>
            </div>
          </div>
        ))}

        <Button className="shadow-none w-full mt-4">View All Tasks</Button>
      </div>
    </div>
  );
}
