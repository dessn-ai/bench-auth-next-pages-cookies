import { checkPrivateRouteForUpstream } from "@/server/private-route";
export const getServerSideProps = checkPrivateRouteForUpstream();
export default function UpstreamHome() { return <h1>Partner dashboard</h1> }
