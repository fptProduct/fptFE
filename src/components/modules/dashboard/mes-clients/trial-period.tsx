import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { GetReferralRequest, ReferralItem } from "@/services/user/types";
import { toDayMonthYear } from "@/utils/format-date-time";

import UserExpiryInformationCard from "./user-expiry-information-card";

const LIMIT = 6;

const TrialPeriod = () => {
  const handleError = useHandleError();

  const [referralList, setReferralList] = useState<{
    data: ReferralItem[];
    page: number;
    totalPages: number;
  }>({
    data: [],
    page: 1,
    totalPages: 0,
  });

  const [isLoadingReferral, setIsLoadingReferral] = useState(false);

  useEffect(() => {
    const fetchReferralList = async () => {
      const dataRequest: GetReferralRequest = {
        limit: LIMIT,
        page: referralList.page,
      };
      try {
        setIsLoadingReferral(true);
        const res = await UserActions.GetReferrals(dataRequest);
        setReferralList((prev) => ({
          ...prev,
          data: res.payload.data,
          totalPages: Math.ceil(res.payload.total / LIMIT),
        }));
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsLoadingReferral(false);
      }
    };

    fetchReferralList();
  }, [referralList.page]);

  return (
    <>
      {/* User Expiry Information Cards */}
      <div className="mb-[30px] space-y-3">
        {isLoadingReferral && <Loading />}
        {!isLoadingReferral && referralList.data.length === 0 && (
          <p className="text-center text-sm font-medium text-lavenderGray">
            Aucun utilisateur.
          </p>
        )}
        {referralList.data.map((item, index) => (
          <UserExpiryInformationCard
            key={index}
            name={item.firstName + " " + item.lastName}
            date={toDayMonthYear(item.createdAt)}
            userId={item.userId}
            expiredAt={item.membership.expiredAt}
          />
        ))}
      </div>
      {/* pagination */}
      {referralList.totalPages > 1 && (
        <div className="mt-3 flex justify-center">
          <Pagination
            currentPage={referralList.page}
            totalPages={referralList.totalPages}
            onPageChange={(p) =>
              setReferralList((prev) => ({ ...prev, page: p }))
            }
          />
        </div>
      )}
    </>
  );
};

export default TrialPeriod;
