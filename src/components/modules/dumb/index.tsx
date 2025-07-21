import { Link } from "react-router-dom";

import { RouteNames } from "@/services/app/route-names";

function DumbPage() {
  return (
    <div>
      <h1>DumbPage</h1>
      <p>
        Go back to <Link to={RouteNames.Home}>Home</Link>
      </p>
    </div>
  );
}

export default DumbPage;
