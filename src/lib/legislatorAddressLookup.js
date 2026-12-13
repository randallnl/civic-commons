import { civicApiBase, civicApiFetch } from "./civicApi";

export async function lookupLegislatorsByAddress(address, { ward = "", voteLimit = 0 } = {}) {
  const response = await civicApiFetch(`${civicApiBase()}/reps/lookup?voteLimit=${voteLimit}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address, ward, resultType: "current-legislators" }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Unable to look up representatives.");
  return data;
}
