// src/logic/contentGenerator.js

export function generateContent(description) {
  const input = description.toLowerCase();

  let heroTitle = "Internal Launch Overview";
  let heroSubtitle = "Key information structured for quick understanding.";
  let features = [];
  let ctaText = "Get Started";

  // Context detection
  if (input.includes("onboarding")) {
    heroTitle = "Welcome to the Team";
    heroSubtitle = "Everything you need to start strong from day one.";
    features = [
      "Centralized onboarding resources",
      "Clear role expectations",
      "Access to internal tools",
      "Guided first-week checklist"
    ];
    ctaText = "Begin Onboarding";
  } 
  else if (input.includes("hr")) {
    heroTitle = "HR Process Update";
    heroSubtitle = "Important information for all employees.";
    features = [
      "Updated company policies",
      "Clear compliance guidelines",
      "Employee support resources"
    ];
    ctaText = "Review Details";
  } 
  else if (input.includes("tool") || input.includes("internal")) {
    heroTitle = "New Internal Tool Launch";
    heroSubtitle = "Designed to streamline everyday workflows.";
    features = [
      "Faster internal processes",
      "Improved team collaboration",
      "Secure access management",
      "Clear usage guidelines"
    ];
    ctaText = "Explore Tool";
  } 
  else {
    // Generic internal use-case
    heroTitle = "Company Initiative Overview";
    heroSubtitle = "A quick summary of the latest internal update.";
    features = [
      "Clear objectives and scope",
      "Relevant team responsibilities",
      "Supporting documentation",
      "Next steps and timelines"
    ];
    ctaText = "Learn More";
  }

  return {
    heroTitle,
    heroSubtitle,
    features,
    ctaText
  };
}
