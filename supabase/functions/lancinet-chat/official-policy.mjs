const approvedKeys = new Set([
  "role",
  "activity",
  "products",
  "capabilities",
  "delivery_presence",
  "pricing",
  "compliance",
]);

export function isApprovedKnowledgeKey(value) {
  return approvedKeys.has(String(value || ""));
}
