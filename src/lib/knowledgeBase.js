import services from "@/public/data/services.json";

export function getBranchServices(branch) {
  const key = branch.toLowerCase();
  return services.branches[key] || [];
}

export function getContactInfo(branch) {
  const key = branch.toLowerCase();
  return services.contacts[key] || "Branch not found.";
}
