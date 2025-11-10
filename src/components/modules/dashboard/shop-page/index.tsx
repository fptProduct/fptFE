import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import { Loading } from "@/components/common/loading";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { ProductsActions } from "@/services/products/actions";
import { products as ProductType } from "@/services/products/types";

import NavBar from "../_components/navbar";

import CardPVC from "./card-pvc";

const ShopPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const navigate = useNavigate();
  const handleError = useHandleError();

  const [products, setProducts] = useState<ProductType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await ProductsActions.getProducts();
        setProducts(response.payload.data);
      } catch (err: any) {
        handleError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const onClickNavigate = (productId: string) => {
    navigate(
      `${RouteNames.Shop}/${RouteNames.CardPVCPreview}?productId=${productId}`,
    );
  };

  const handleNavigateToCart = () => {
    navigate(`${RouteNames.Shop}/${RouteNames.Cart}`);
  };

  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <div className="flex">
            <p className="text-lg font-semibold">Shop</p>
          </div>

          <div
            className="flex cursor-pointer items-center gap-1 p-[6px] hover:text-white"
            onClick={handleNavigateToCart}
          >
            <AppIcon src="/assets/shop-icon.svg#id" width={18} height={18} />
            <p className="text-sm font-medium text-lavenderGray">Panier</p>
          </div>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[980px] px-4 py-8">
        <div>
          <h3 className="text-xl font-semibold text-white">Shop</h3>
          <p className="text-sm font-medium text-lavenderGray">
            Enrichissez votre univers GloWave avec notre collection de produits
            dérivés.
          </p>
        </div>

        {isLoading ? (
          <div className="mt-[30px] flex justify-center">
            <Loading />
          </div>
        ) : (
          <div className="mt-[30px] flex flex-wrap justify-center gap-4 sm:justify-start">
            {products?.map((product) => (
              <CardPVC
                key={product._id}
                title={product.name}
                description={product.description}
                price={product.price}
                onClick={() => onClickNavigate(product._id)}
              />
            )) || (
              <div className="text-center text-lavenderGray">
                <p>Aucun produit disponible</p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ShopPage;
