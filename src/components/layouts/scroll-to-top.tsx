import React from "react";
import { useLocation } from "react-router";

// import { ManifestConfig } from "@/types/manifest";

function ScrollToTop() {
  const location = useLocation();

  React.useEffect(() => {
    document.body.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.pathname]);

  // React.useEffect(() => {
  //   const getManifestContent = async () => {
  //     const link = document.querySelector('link[rel="manifest"]');
  //     if (!link) throw new Error("Cannot find <link rel='manifest'>");

  //     const href = (link as HTMLLinkElement).href;
  //     const res = await fetch(href, { credentials: "include" });
  //     if (!res.ok) throw new Error("Cannot load manifest: " + res.status);
  //     const manifest = await res.json();
  //     return manifest;
  //   };

  //   const transformManifest = async () => {
  //     try {
  //       const manifest: ManifestConfig = await getManifestContent();

  //       manifest.start_url = window.location.href;
  //       const manifestString = JSON.stringify(manifest);
  //       const blob = new Blob([manifestString], { type: "application/json" });
  //       const manifestURL = URL.createObjectURL(blob);

  //       document
  //         ?.querySelector('[rel="manifest"]')
  //         ?.setAttribute("href", manifestURL);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   transformManifest();
  // }, [location.pathname]);

  return null;
}

export default ScrollToTop;
