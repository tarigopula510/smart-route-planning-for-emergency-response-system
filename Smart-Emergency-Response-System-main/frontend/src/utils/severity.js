export function getSeverity(temp, smoke) {

  if (temp > 80 && smoke === "High")
    return "CRITICAL";

  if (temp > 60)
    return "HIGH";

  return "MEDIUM";
}