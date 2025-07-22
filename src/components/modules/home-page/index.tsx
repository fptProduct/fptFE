import { Link } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import { useTheme } from "@/components/providers/theme-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { RouteNames } from "@/services/app/route-names";
import { Theme } from "@/services/app/types";

function HomePage() {
  const { setTheme, theme } = useTheme();

  return (
    <div>
      <Select
        onValueChange={(value) => {
          setTheme(value as Theme);
        }}
        defaultValue={theme}
      >
        <SelectTrigger className="w-[12.5rem]">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="dark">Dark</SelectItem>
          <SelectItem value="light">Light</SelectItem>
          <SelectItem value="system">System</SelectItem>
        </SelectContent>
      </Select>
      <p
        style={{
          background: "linear-gradient(180deg, #FFFFFF 0%, #A673FF 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
        className="w-[200px] text-4xl font-bold"
      >
        Bienvenue sur GloWave
      </p>
      <p>
        <Link to={RouteNames.Dumb}>Dumb</Link>
      </p>
      <p>
        <Link to={RouteNames.Home}>Home</Link>
      </p>
      <AppIcon src="/public/favicon.svg" width={50} />
      Test template Test fork dev
    </div>
  );
}

export default HomePage;
