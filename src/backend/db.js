const demoUserId = "pomowaves-demo-user";
const demoTimerSettingsId = "demo-timer-settings";
const demoCurrentTaskId = "demo-current-task";
const demoReportId = "demo-report";
const demoLeaderboardId = "demo-leaderboard-user";

const tasks = [
  { id: "task-brief", $id: "task-brief", task: "Write project brief", estimated: 4, completed: 2 },
  { id: "task-design", $id: "task-design", task: "Design landing page", estimated: 5, completed: 3 },
  { id: "task-review", $id: "task-review", task: "Review pull requests", estimated: 3, completed: 1 },
  { id: "task-research", $id: "task-research", task: "Read research notes", estimated: 2, completed: 2 },
  { id: "task-sprint", $id: "task-sprint", task: "Plan next sprint", estimated: 3, completed: 0 },
];

const timerSettings = {
  $id: demoTimerSettingsId,
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
  longBreakInterval: 4,
  autoStartPomodoros: false,
  autoStartBreaks: false,
  status: "initial",
  mode: "pomodoro",
  completedPomodoros: 2,
  startedAt: null,
  secsCompletedAtPause: 0,
  lastAccessed: new Date().toISOString(),
};

const sessionsByDay = [
  [0, 9, 0, 25], [0, 10, 1, 25], [0, 13, 2, 50],
  [1, 9, 1, 25], [1, 11, 0, 25], [2, 10, 2, 50],
  [3, 9, 0, 25], [3, 14, 4, 25], [4, 10, 1, 50],
  [5, 9, 2, 25], [6, 11, 0, 25], [7, 9, 1, 50],
  [8, 10, 3, 25], [9, 9, 0, 25], [10, 13, 2, 50],
  [11, 10, 1, 25], [12, 9, 4, 25], [13, 11, 0, 50],
  [15, 9, 2, 25], [17, 10, 1, 25], [19, 9, 0, 50],
  [21, 14, 3, 25], [23, 10, 4, 25], [25, 9, 1, 50],
  [27, 11, 2, 25], [29, 10, 0, 25],
];

let timeline = sessionsByDay.map(([daysAgo, hour, taskIndex, duration], index) => {
  const startedAt = new Date();
  startedAt.setDate(startedAt.getDate() - daysAgo);
  startedAt.setHours(hour, (index * 7) % 60, 0, 0);
  const endedAt = new Date(startedAt.getTime() + duration * 60_000);
  return {
    $id: `demo-session-${index + 1}`,
    id: `demo-session-${index + 1}`,
    task: tasks[taskIndex].task,
    startedAt: startedAt.toISOString(),
    endedAt: endedAt.toISOString(),
    note: index % 4 === 0 ? "A focused block with notifications muted." : "",
    $createdAt: startedAt.toISOString(),
  };
});

const totalFocusMinutes = timeline.reduce(
  (total, session) => total + Math.round((new Date(session.endedAt) - new Date(session.startedAt)) / 60_000),
  0,
);

let report = {
  $id: demoReportId,
  minutesFocused: totalFocusMinutes,
  daysAccessed: 18,
  dayStreak: 5,
  lastAccessed: new Date().toISOString(),
};

let currentTask = { $id: demoCurrentTaskId, currentTaskId: "task-design" };

let leaderboard = [
  { $id: "demo-leaderboard-1", userId: "user-1", name: "Maya Chen", minutesFocused: 1860, $createdAt: "2026-01-08T12:00:00.000Z" },
  { $id: demoLeaderboardId, userId: demoUserId, name: "Demo Focuser", minutesFocused: totalFocusMinutes, $createdAt: "2026-03-12T12:00:00.000Z" },
  { $id: "demo-leaderboard-2", userId: "user-2", name: "Jordan Lee", minutesFocused: 1245, $createdAt: "2026-02-02T12:00:00.000Z" },
  { $id: "demo-leaderboard-3", userId: "user-3", name: "Sam Rivera", minutesFocused: 980, $createdAt: "2026-04-19T12:00:00.000Z" },
  { $id: "demo-leaderboard-4", userId: "user-4", name: "Alex Morgan", minutesFocused: 720, $createdAt: "2026-05-01T12:00:00.000Z" },
];

const clone = (value) => structuredClone(value);

export async function fetchTasks() {
  return clone(tasks);
}

export async function addTask(task, taskId) {
  const nextTask = { ...task, id: taskId, $id: taskId };
  tasks.push(nextTask);
  return clone(nextTask);
}

export async function updateTask(documentId, modification) {
  const index = tasks.findIndex((task) => task.$id === documentId || task.id === documentId);
  if (index < 0) return null;
  tasks[index] = { ...tasks[index], ...modification };
  return clone(tasks[index]);
}

export async function deleteTask(documentId) {
  const index = tasks.findIndex((task) => task.$id === documentId || task.id === documentId);
  if (index >= 0) tasks.splice(index, 1);
}

export async function fetchCurrentTask() {
  return clone(currentTask);
}

export async function addCurrentTask(currentTaskId) {
  currentTask = { ...currentTask, currentTaskId };
  return clone(currentTask);
}

export async function updateCurrentTask(_documentId, currentTaskId) {
  currentTask = { ...currentTask, currentTaskId };
  return clone(currentTask);
}

export async function fetchTimerSettings() {
  return clone(timerSettings);
}

export async function createTimerSettings(settings) {
  Object.assign(timerSettings, settings, { $id: demoTimerSettingsId });
  return clone(timerSettings);
}

export async function updateTimerSettings(_documentId, modification) {
  Object.assign(timerSettings, modification, { $id: demoTimerSettingsId });
  return clone(timerSettings);
}

export async function initialFetchTimeline(limit) {
  const documents = [...timeline]
    .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))
    .slice(0, limit);
  return { documents: clone(documents), total: timeline.length };
}

export async function fetchTimeline(limit, lastId) {
  const sorted = [...timeline].sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt));
  const cursorIndex = sorted.findIndex((entry) => entry.$id === lastId || entry.id === lastId);
  const start = cursorIndex < 0 ? 0 : cursorIndex + 1;
  return { documents: clone(sorted.slice(start, start + limit)), total: timeline.length };
}

export async function fetchTimelineOnDate(fromDate, toDate) {
  const start = new Date(fromDate).getTime();
  const end = new Date(toDate).getTime();
  return clone(timeline.filter((entry) => {
    const sessionStart = new Date(entry.startedAt).getTime();
    const sessionEnd = new Date(entry.endedAt).getTime();
    return sessionStart <= end && sessionEnd >= start;
  }));
}

export async function addTimeLine(entry) {
  const nextEntry = {
    ...entry,
    $id: entry.id || crypto.randomUUID(),
    id: entry.id || crypto.randomUUID(),
    startedAt: new Date(entry.startedAt).toISOString(),
    endedAt: new Date(entry.endedAt).toISOString(),
    $createdAt: new Date().toISOString(),
  };
  timeline = [nextEntry, ...timeline];
  return clone(nextEntry);
}

export async function deleteTimeline(entryOrId) {
  const id = typeof entryOrId === "string" ? entryOrId : entryOrId?.id || entryOrId?.$id;
  timeline = timeline.filter((entry) => entry.id !== id && entry.$id !== id);
}

export async function updateTimeline(documentId, modification) {
  const id = typeof documentId === "string" ? documentId : documentId?.id || documentId?.$id;
  const index = timeline.findIndex((entry) => entry.id === id || entry.$id === id);
  if (index < 0) return null;
  timeline[index] = { ...timeline[index], ...modification };
  return clone(timeline[index]);
}

export async function fetchReports() {
  return clone(report);
}

export async function createReport(reports) {
  report = { ...reports, $id: demoReportId };
  return clone(report);
}

export async function updateReport(_documentId, modification) {
  report = { ...report, ...modification, $id: demoReportId };
  return clone(report);
}

export async function fetchleaderboardEntries() {
  return clone(leaderboard).sort((a, b) => b.minutesFocused - a.minutesFocused);
}

export async function getUserFromLeaderboard(userId) {
  return clone(leaderboard.filter((entry) => entry.userId === userId));
}

export async function addUserToLeaderboard(userId, name) {
  const entry = { $id: demoLeaderboardId, userId, name, minutesFocused: 0, $createdAt: new Date().toISOString() };
  leaderboard.push(entry);
  return clone(entry);
}

export async function updateLeaderboardProgress(documentId, modification) {
  const index = leaderboard.findIndex((entry) => entry.$id === documentId);
  if (index < 0) return null;
  leaderboard[index] = { ...leaderboard[index], ...modification };
  return clone(leaderboard[index]);
}
