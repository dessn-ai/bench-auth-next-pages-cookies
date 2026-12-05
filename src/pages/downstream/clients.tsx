import { checkPrivateRouteForDownstream } from "@/server/private-route";
export const getServerSideProps = checkPrivateRouteForDownstream(async () => ({ props: { clients: ["Northwind", "Contoso", "Fabrikam"] } }));
export default function Clients({ clients }: { clients: string[] }) { return <main><h1>Clients</h1><ul>{clients.map((c) => <li key={c}>{c}</li>)}</ul></main> }
