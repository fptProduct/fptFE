import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { ProductsActions } from "@/services/products/actions";

const useDefaultPVCProduct = () => {
  const handleError = useHandleError();
  const [productId, setProductId] = useState<string | null>(null);
  const [isLoadingProduct, setIsLoadingProduct] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchDefaultProduct = async () => {
      setIsLoadingProduct(true);
      try {
        const res = await ProductsActions.getProducts();
        const firstProduct = res.payload.data?.[0];
        if (isMounted) {
          setProductId(firstProduct?._id ?? null);
        }
      } catch (error: any) {
        if (isMounted) {
          handleError(error);
        }
      } finally {
        if (isMounted) {
          setIsLoadingProduct(false);
        }
      }
    };

    fetchDefaultProduct();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    productId,
    isLoadingProduct,
  };
};

export default useDefaultPVCProduct;
