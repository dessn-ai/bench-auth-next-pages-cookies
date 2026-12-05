import type { GetServerSideProps, GetServerSidePropsContext } from "next";
import { checkCookies } from "./check-cookies";
import { ORGANIZATION_CATEGORY } from "./constants";
export const redirectTo = (destination: string) => ({ redirect: { destination, permanent: false } });
export const checkPrivateRouteForDownstream = (gssp?: GetServerSideProps) => async (context: GetServerSidePropsContext) => {
  const { isAuthenticated, orgCategory } = checkCookies(context.req);
  if (!isAuthenticated) return redirectTo(`/sign-in?next=${encodeURIComponent(context.resolvedUrl)}`);
  if (orgCategory !== ORGANIZATION_CATEGORY.DOWNSTREAM_ENTITY) return redirectTo("/");
  return gssp ? gssp(context) : { props: {} };
};
export const checkPrivateRouteForUpstream = (gssp?: GetServerSideProps) => async (context: GetServerSidePropsContext) => {
  const { isAuthenticated, orgCategory } = checkCookies(context.req);
  if (!isAuthenticated) return redirectTo(`/sign-in?next=${encodeURIComponent(context.resolvedUrl)}`);
  if (orgCategory !== ORGANIZATION_CATEGORY.UPSTREAM_ENTITY) return redirectTo("/");
  return gssp ? gssp(context) : { props: {} };
};
