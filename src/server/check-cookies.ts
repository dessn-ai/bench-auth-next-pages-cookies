import type { GetServerSidePropsContext } from "next";
import type { OrganizationCategory } from "./constants";
export const checkCookies = (req: GetServerSidePropsContext["req"]) => {
  const sessionToken = req.cookies.sessionToken;
  const organizationId = req.cookies.orgId;
  const stytchOrganizationId = req.cookies.stytchOrgId;
  const orgCategory = req.cookies.orgCategory as OrganizationCategory;
  const isAuthenticated = Boolean(sessionToken && organizationId && orgCategory && stytchOrganizationId);
  if (!isAuthenticated) return { isAuthenticated: false as const, orgCategory: undefined, orgId: undefined };
  return { isAuthenticated: true as const, orgCategory, orgId: organizationId };
};
