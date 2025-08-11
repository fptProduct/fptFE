export function updateManifestWithIcon(
  iconUrl: string,
  appName: string,
  // themeColor: string = "#317EFB",
) {
  const customManifest = {
    name: appName,
    short_name: appName,
    description: "Custom PWA with dynamic icon",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#317EFB",
    icons: [
      {
        src: iconUrl,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: iconUrl,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };

  const stringManifest = JSON.stringify(customManifest);
  const blob = new Blob([stringManifest], { type: "application/json" });
  const manifestURL = URL.createObjectURL(blob);

  // update manifest
  const manifestLink = document.querySelector('link[rel="manifest"]');
  if (manifestLink) {
    manifestLink.setAttribute("href", manifestURL);
  } else {
    const newLink = document.createElement("link");
    newLink.setAttribute("rel", "manifest");
    newLink.setAttribute("href", manifestURL);
    document.head.appendChild(newLink);
  }

  // update apple-touch-icon
  const appleTouchIcon = document.querySelector('link[rel="apple-touch-icon"]');
  if (appleTouchIcon) {
    appleTouchIcon.setAttribute("href", iconUrl);
  } else {
    const newAppleIcon = document.createElement("link");
    newAppleIcon.setAttribute("rel", "apple-touch-icon");
    newAppleIcon.setAttribute("href", iconUrl);
    document.head.appendChild(newAppleIcon);
  }

  // update meta theme-color
  // const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  // if (themeColorMeta) {
  //   themeColorMeta.setAttribute("content", themeColor);
  // }

  // save to localStorage
  localStorage.setItem("customIcon", iconUrl);
  localStorage.setItem("customAppName", appName);
  // localStorage.setItem("customThemeColor", themeColor);

  console.log(
    "Manifest updated with icon:",
    iconUrl,
    "appName:",
    appName,
    // "themeColor:",
    // themeColor,
  );
}

export function loadSavedManifest() {
  const savedIcon = localStorage.getItem("customIcon");
  const savedAppName = localStorage.getItem("customAppName");
  const savedThemeColor = localStorage.getItem("customThemeColor");

  if (savedIcon && savedAppName) {
    updateManifestWithIcon(
      savedIcon,
      savedAppName,
      // savedThemeColor || "#317EFB",
    );
    return {
      icon: savedIcon,
      appName: savedAppName,
      themeColor: savedThemeColor || "#317EFB",
    };
  }

  return null;
}
