export const initialTasks = [
  { id: "t1", title: "Build the new landing page", description: "Shape the new product story and refine the hero section.", project: "Website refresh", category: "Design", done: 3, estimate: 5, priority: "High", due: "Today", status: "Today" },
  { id: "t2", title: "Review pull requests", description: "Review the open frontend changes and leave thoughtful feedback.", project: "Engineering", category: "Development", done: 2, estimate: 3, priority: "Medium", due: "Today", status: "Today" },
  { id: "t3", title: "Update API documentation", description: "Clarify pagination examples and add the new response schema.", project: "Platform", category: "Writing", done: 1, estimate: 2, priority: "Low", due: "Today", status: "Today" },
  { id: "t4", title: "Prepare weekly report", description: "Bring the team up to date on progress and open questions.", project: "Operations", category: "Planning", done: 0, estimate: 2, priority: "Medium", due: "Today", status: "Today" },
  { id: "t5", title: "Map the onboarding journey", description: "Document the first five minutes of the customer experience.", project: "Website refresh", category: "Research", done: 1, estimate: 4, priority: "High", due: "Tomorrow", status: "Upcoming" },
  { id: "t6", title: "Draft the release notes", description: "Collect shipped improvements for the next product update.", project: "Product", category: "Writing", done: 0, estimate: 2, priority: "Low", due: "Dec 08", status: "Upcoming" },
  { id: "t7", title: "Polish empty states", description: "Make first-run screens feel useful and calm.", project: "Mobile app", category: "Design", done: 2, estimate: 2, priority: "Low", due: "Dec 02", status: "Completed" },
  { id: "t8", title: "Plan December experiments", description: "Choose two small experiments for the next growth cycle.", project: "Growth", category: "Planning", done: 3, estimate: 3, priority: "Medium", due: "Dec 01", status: "Completed" },
];

export const weeklyFocus = [
  { day: "Mon", hours: 3.5, sessions: 7 }, { day: "Tue", hours: 4.2, sessions: 9 },
  { day: "Wed", hours: 2.8, sessions: 6 }, { day: "Thu", hours: 5.1, sessions: 11 },
  { day: "Fri", hours: 3.7, sessions: 8 }, { day: "Sat", hours: 1.5, sessions: 3 },
  { day: "Sun", hours: 2.4, sessions: 5 },
];

export const initialSessions = [
  { id: "s1", date: "Dec 01", time: "09:00 AM", task: "Landing page", duration: "25 min", type: "Focus", note: "Hero layout and first-pass copy" },
  { id: "s2", date: "Dec 01", time: "09:30 AM", task: "Landing page", duration: "25 min", type: "Focus", note: "Adjusted responsive type scale" },
  { id: "s3", date: "Dec 01", time: "10:00 AM", task: "PR review", duration: "25 min", type: "Focus", note: "Reviewed navigation changes" },
  { id: "s4", date: "Dec 01", time: "10:30 AM", task: "Documentation", duration: "25 min", type: "Focus", note: "Updated endpoint examples" },
  { id: "s5", date: "Dec 01", time: "11:00 AM", task: "Short break", duration: "5 min", type: "Break", note: "A little room to reset" },
  { id: "s6", date: "Nov 30", time: "02:15 PM", task: "Onboarding map", duration: "25 min", type: "Focus", note: "Mapped first-use moments" },
  { id: "s7", date: "Nov 30", time: "02:45 PM", task: "Onboarding map", duration: "25 min", type: "Focus", note: "Outlined key questions" },
  { id: "s8", date: "Nov 29", time: "11:20 AM", task: "Weekly report", duration: "25 min", type: "Focus", note: "Pulled together key metrics" },
];

export const leaderboard = [
  { name: "Alex Morgan", hours: "32h 45m", sessions: 68, initials: "AM", color: "blue" },
  { name: "Sarah Chen", hours: "29h 20m", sessions: 61, initials: "SC", color: "lavender" },
  { name: "Kartik Sharma", hours: "24h 35m", sessions: 52, initials: "KS", color: "lime" },
  { name: "Daniel Kim", hours: "22h 10m", sessions: 47, initials: "DK", color: "peach" },
  { name: "Emily Johnson", hours: "19h 50m", sessions: 42, initials: "EJ", color: "lavender" },
  { name: "Ryan Cooper", hours: "18h 25m", sessions: 39, initials: "RC", color: "blue" },
  { name: "Olivia Smith", hours: "16h 40m", sessions: 35, initials: "OS", color: "peach" },
];
