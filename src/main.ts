/* Day 1 Mondag */
console.log("Welcome to Task Tracker!");
console.log("Version 1.0.0");
console.log("Application started");
console.log("Hello World");
console.log("Hello World");

let purpose: string = "Learn TypeScript";

console.log(purpose);
purpose = "42";
/*taskTitle = 42;*/

/* Day 2 Tisdag */

const appName = "Task Tracker";
const appVersion = "1.0.0";
const taskTitle = "Learn Typescript";
const taskDescription = "Practice TypeScript fundamentals";
let priority: number = 3;
const estimatedMinutes = 60;
let spentMinutes = 75;
let isCompleted = true; //false;

// const remainingMinutes = estimatedMinutes - spentMinutes;

const remainingMinutes = Math.max(0, estimatedMinutes - spentMinutes);

console.log(`Remaining time: ${remainingMinutes} minutes`);

const percentageSpent = (spentMinutes / estimatedMinutes) * 100;

console.log(`Time spent: ${percentageSpent}%`);

let priorityLabel = "";

switch (priority) {
  case 1:
    priorityLabel = "Low";
    break;
  case 2:
    priorityLabel = "Medium";
    break;
  case 3:
    priorityLabel = "High";
    break;
  default:
    priorityLabel = "Unknown";
}

console.log(`Priority: ${priorityLabel}`);

const status = isCompleted ? "Completed" : "Not completed";

console.log(`Status: ${status}`);

const displayTitle = taskTitle || "Untitled task";
const displayDescription = taskDescription || "No description provided";

console.log(`Task: ${displayTitle}`);
console.log(`Description: ${displayDescription}`);

const exceededMinutes = Math.max(0, spentMinutes - estimatedMinutes);

console.log(`Exceeded time: ${exceededMinutes} minutes`);

if (priority === 3 && !isCompleted) {
  console.log("Warning: This task has high priority!");
}

if (spentMinutes > estimatedMinutes) {
  console.log("Warning: Estimated time exceeded!");
}

if (spentMinutes === estimatedMinutes && !isCompleted) {
  console.log("Warning: No estimated time remaining!");
}

if (isCompleted) {
  console.log("Great job! This task is completed.");
}

console.log(`
========== ${appName} ==========
Version: ${appVersion}
================================
Task: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${status}

----------------------------------
        Time information 
-----------------------------------

Estimated time: ${estimatedMinutes} minutes
Time spent: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Exceeded time: ${exceededMinutes} minutes
Time spent: ${percentageSpent}%

================================

`);
