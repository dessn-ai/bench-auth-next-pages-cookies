import { checkPrivateRouteForDownstream } from "@/server/private-route";
export const getServerSideProps = checkPrivateRouteForDownstream();
export default function DownstreamHome() { return <h1>Agency dashboard</h1> }
