import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import { useTheme } from "@/components/providers/theme-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { RouteNames } from "@/services/app/route-names";
import SubscriptionPricing from "@/services/app/subscriptionPricing";
import { Theme } from "@/services/app/types";

function HomePage() {
  const { setTheme, theme } = useTheme();
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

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
<<<<<<< Updated upstream
      <form className="mx-auto max-w-[400px]">
        <BaseLabel title="Adresse email" />

        <BaseInput
          icon={<AppIcon src="/src/assets/search-icon.svg" />}
          className="w-[350px]"
          placeholder="Placeholder"
          type="text"
          {...register("email", { required: "Email is required" })}
          value={watch("email") || ""}
          setValue={setValue}
          error={errors.email?.message as string}
        />
        <BaseInput
          className="w-[350px]"
          placeholder="Placeholder"
          type="password"
          {...register("password", { required: "Password is required" })}
          value={watch("password") || ""}
          setValue={setValue}
          error={errors.password?.message as string}
        />
        <button type="submit">Submit</button>
      </form>
      Test template Test fork dev
=======
      Test template
      <SubscriptionPricing />
>>>>>>> Stashed changes
    </div>
  );
}

export default HomePage;
