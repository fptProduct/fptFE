import {
  // Button,
  Card,
  // Chip,
  // Dropdown,
  // DropdownItem,
  // DropdownMenu,
  // DropdownTrigger,
} from "@heroui/react";

// import { Icon } from "@iconify/react";
// import { formatEuroIntl } from "@/utils/format-currency";
import MiniLineKpi from "./mini-line-kpi";

type Props = {
  title: string;
  subtitle: string;
  value: string;
  change: number;
  color: string;
  chartData: { date: string; value: number }[];
  index: number;
};

const ChartKpi = ({
  title,
  subtitle,
  value,
  // change,
  color,
  chartData,
  index,
}: Props) => {
  return (
    <Card className="card-border-2 card-border-5 rounded-[18px] border border-transparent dark:border-default-100">
      <section className="flex flex-col flex-nowrap">
        {/* Header */}
        <div className="flex flex-col justify-between gap-y-2 px-4 pt-4">
          <div className="flex flex-col gap-y-2">
            <div className="flex flex-col gap-y-0">
              <dt className="text-lg font-semibold text-default-600">
                {title}
              </dt>
              <dt className="font-normal text-default-400 text-tiny">
                {subtitle}
              </dt>
            </div>
            <div className="flex items-baseline gap-x-2">
              <dd className="text-xl font-semibold text-default-700">
                {value}
              </dd>
              {/* <Chip
                classNames={{ content: "font-medium" }}
                color={color as any}
                radius="sm"
                size="sm"
                startContent={
                  color === "success" ? (
                    <Icon
                      height={16}
                      icon="solar:arrow-right-up-linear"
                      width={16}
                    />
                  ) : color === "danger" ? (
                    <Icon
                      height={16}
                      icon="solar:arrow-right-down-linear"
                      width={16}
                    />
                  ) : (
                    <Icon
                      height={16}
                      icon="solar:arrow-right-linear"
                      width={16}
                    />
                  )
                }
                variant="flat"
              >
                <span>{formatEuroIntl(change)}%</span>
              </Chip> */}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-24 w-full">
          <MiniLineKpi chartData={chartData} color={color} index={index} />
        </div>

        {/* Dropdown menu */}
        {/* <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Button
              isIconOnly
              className="absolute right-2 top-2 w-auto rounded-full"
              size="sm"
              variant="light"
            >
              <Icon height={16} icon="solar:menu-dots-bold" width={16} />
            </Button>
          </DropdownTrigger>

          <DropdownMenu variant="flat" itemClasses={{ title: "text-tiny" }}>
            <DropdownItem key="view-details">View Details</DropdownItem>
            <DropdownItem key="export-data">Export Data</DropdownItem>
            <DropdownItem key="set-alert">Set Alert</DropdownItem>
          </DropdownMenu>
        </Dropdown> */}
      </section>
    </Card>
  );
};

export default ChartKpi;
