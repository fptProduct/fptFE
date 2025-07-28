import CommonButton from "@/components/common/button";
import CardNotification from "@/components/common/card-notification";

const DashboardPage = () => {
  return (
    <div className="h-screen bg-[#0F0915] p-6">
      Dashboard
      <div>
        <div className="space-y-3">
          <div>
            <CommonButton title="PRIMARY" variant="primary" />
          </div>

          <div>
            <CommonButton title="SECONDARY" variant="secondary" />
          </div>

          <div>
            <CommonButton title="DESTRUCTIVE" variant="destructive" />
          </div>

          <div>
            <CommonButton title="QUATERNARY" variant="quaternary" />
          </div>
        </div>
        <CardNotification shadow>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur ab
          provident magni quis iusto nam voluptatibus enim, est soluta
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          reiciendis pariatur nobis?
        </CardNotification>

        <CardNotification>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur ab
          provident magni quis iusto nam voluptatibus enim, est soluta
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          voluptatem asperiores adipisci? Aliquam alias laborum commodi quidem
          reiciendis pariatur nobis?
        </CardNotification>
      </div>
      <div className=""></div>
    </div>
  );
};

export default DashboardPage;
