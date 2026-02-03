export const getBackendManifestUrl = (glowaveId: string) => {
  const base = import.meta.env.VITE_PUBLIC_API_URL ?? "";
  return `${base.replace(/\/$/, "")}/client/glowaves/${glowaveId}/manifest.json?frontendUrl=${window.location.origin}`;
};

/**
 * Set manifest link to backend-generated manifest (for glowave info page, like Jotform /app/:id/manifest.json).
 */
export function setManifestFromBackend(glowaveId: string) {
  const manifestUrl = getBackendManifestUrl(glowaveId);
  let manifestLink = document.querySelector<HTMLLinkElement>(
    'link[rel="manifest"]',
  );
  if (manifestLink) {
    manifestLink.setAttribute("href", manifestUrl);
    manifestLink.setAttribute("crossorigin", "anonymous");
  } else {
    manifestLink = document.createElement("link");
    manifestLink.setAttribute("rel", "manifest");
    manifestLink.setAttribute("href", manifestUrl);
    manifestLink.setAttribute("crossorigin", "anonymous");
    document.head.appendChild(manifestLink);
  }
}

export function updateManifestWithIcon(
  iconUrl: string,
  appName: string,
  userIdOverride?: string | null,
) {
  const pathSegments = window.location.pathname.split("/").filter(Boolean);
  const derivedUserId = pathSegments[pathSegments.length - 1];
  const userId =
    userIdOverride !== undefined ? userIdOverride : derivedUserId || null;

  const isGlowaveId = userId && /^[a-f\d]{24}$/i.test(userId);
  if (isGlowaveId) {
    setManifestFromBackend(userId);
  }

  // if (userId) {
  // } else {
  //   const scopeSuffix = "/info/";
  //   const origin = window.location.origin;
  //   const absoluteStartUrl = `${origin}${scopeSuffix}`;
  //   const absoluteScope = absoluteStartUrl;
  //   const customManifest = {
  //     name: appName,
  //     short_name: appName,
  //     description: "Custom PWA with dynamic icon",
  //     start_url: absoluteStartUrl,
  //     display: "standalone",
  //     background_color: "#ffffff",
  //     theme_color: "#000",
  //     orientation: "any",
  //     scope: absoluteScope,
  //     id: absoluteStartUrl,
  //     categories: ["productivity", "utilities"],
  //     lang: "fr",
  //     dir: "ltr",
  //     launch_handler: { client_mode: ["navigate-existing", "auto"] },
  //     icons: [
  //       { src: iconUrl, sizes: "72x72", type: "image/png", purpose: "any" },
  //       { src: iconUrl, sizes: "96x96", type: "image/png", purpose: "any" },
  //       { src: iconUrl, sizes: "128x128", type: "image/png", purpose: "any" },
  //       { src: iconUrl, sizes: "144x144", type: "image/png", purpose: "any" },
  //       { src: iconUrl, sizes: "152x152", type: "image/png", purpose: "any" },
  //       {
  //         src: iconUrl,
  //         sizes: "192x192",
  //         type: "image/png",
  //         purpose: "any maskable",
  //       },
  //       { src: iconUrl, sizes: "384x384", type: "image/png", purpose: "any" },
  //       {
  //         src: iconUrl,
  //         sizes: "512x512",
  //         type: "image/png",
  //         purpose: "any maskable",
  //       },
  //     ],
  //   };
  //   const manifestURL = URL.createObjectURL(
  //     new Blob([JSON.stringify(customManifest)], { type: "application/json" }),
  //   );
  //   if (manifestLink) {
  //     manifestLink.setAttribute("href", manifestURL);
  //     manifestLink.setAttribute("crossorigin", "use-credentials");
  //   } else {
  //     const newLink = document.createElement("link");
  //     newLink.setAttribute("rel", "manifest");
  //     newLink.setAttribute("href", manifestURL);
  //     newLink.setAttribute("crossorigin", "use-credentials");
  //     document.head.appendChild(newLink);
  //   }
  // }

  // Update Android Chrome meta tags
  updateAndroidMeta(appName, "#000");

  // Update iOS specific meta tags
  updateAppleIcon(iconUrl);
  updateAppleMeta(appName);

  // Update desktop favicon (keep favicon.svg for desktop)
  updateDesktopFavicon();

  // update meta theme-color
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", "#000");
  }

  // save to localStorage
  const storageSuffix = userId ?? "default";

  localStorage.setItem(`customIcon_${storageSuffix}`, iconUrl);
  localStorage.setItem(`customAppName_${storageSuffix}`, appName);

  // Backward compatibility for existing flows that rely on generic keys
  localStorage.setItem("customIcon", iconUrl);
  localStorage.setItem("customAppName", appName);
}

// Function to update Android Chrome meta tags
function updateAndroidMeta(appName: string, themeColor: string) {
  // Update or create mobile-web-app-capable
  let webAppCapable = document.querySelector(
    'meta[name="mobile-web-app-capable"]',
  );
  if (!webAppCapable) {
    webAppCapable = document.createElement("meta");
    webAppCapable.setAttribute("name", "mobile-web-app-capable");
    webAppCapable.setAttribute("content", "yes");
    document.head.appendChild(webAppCapable);
  }

  // Update or create application-name
  let appNameMeta = document.querySelector('meta[name="application-name"]');
  if (appNameMeta) {
    appNameMeta.setAttribute("content", appName);
  } else {
    appNameMeta = document.createElement("meta");
    appNameMeta.setAttribute("name", "application-name");
    appNameMeta.setAttribute("content", appName);
    document.head.appendChild(appNameMeta);
  }

  // Update theme-color for different modes
  const existingThemeColors = document.querySelectorAll(
    'meta[name="theme-color"]',
  );
  existingThemeColors.forEach((meta) => {
    const media = meta.getAttribute("media");
    if (!media || media.includes("light")) {
      meta.setAttribute("content", themeColor);
    }
  });

  // Add viewport meta if not exists
  let viewport = document.querySelector('meta[name="viewport"]');
  if (!viewport) {
    viewport = document.createElement("meta");
    viewport.setAttribute("name", "viewport");
    viewport.setAttribute(
      "content",
      "width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0",
    );
    document.head.appendChild(viewport);
  }
}

// Function to update Apple Touch Icon for iOS
function updateAppleIcon(iconUrl: string) {
  // Remove existing apple touch icons
  const existingAppleIcons = document.querySelectorAll(
    'link[rel*="apple-touch-icon"]',
  );
  existingAppleIcons.forEach((icon) => icon.remove());

  // Normalize icon URL - ensure it starts with / if it's a relative path
  let normalizedIconUrl = iconUrl;
  if (
    !iconUrl.startsWith("http://") &&
    !iconUrl.startsWith("https://") &&
    !iconUrl.startsWith("/") &&
    !iconUrl.startsWith("data:") &&
    !iconUrl.startsWith("blob:")
  ) {
    normalizedIconUrl = `/${iconUrl}`;
  }

  // Add new apple touch icons with different sizes
  const appleSizes = [
    "57x57",
    "60x60",
    "72x72",
    "76x76",
    "114x114",
    "120x120",
    "144x144",
    "152x152",
    "180x180",
  ];

  appleSizes.forEach((size) => {
    const appleIcon = document.createElement("link");
    appleIcon.setAttribute("rel", "apple-touch-icon");
    appleIcon.setAttribute("sizes", size);
    appleIcon.setAttribute("href", normalizedIconUrl);
    document.head.appendChild(appleIcon);
  });

  // Add precomposed icon for older iOS devices
  const precomposedIcon = document.createElement("link");
  precomposedIcon.setAttribute("rel", "apple-touch-icon-precomposed");
  precomposedIcon.setAttribute("href", normalizedIconUrl);
  document.head.appendChild(precomposedIcon);
}

// Function to update ONLY iOS icon without affecting Android manifest
export function updateIOSIconOnly(iconUrl: string, appName: string) {
  // Normalize icon URL
  let normalizedIconUrl = iconUrl;
  if (
    !iconUrl.startsWith("http://") &&
    !iconUrl.startsWith("https://") &&
    !iconUrl.startsWith("/") &&
    !iconUrl.startsWith("data:") &&
    !iconUrl.startsWith("blob:")
  ) {
    normalizedIconUrl = `/${iconUrl}`;
  }

  // Update only iOS apple-touch-icon, not Android manifest
  updateAppleIcon(normalizedIconUrl);
  updateAppleMeta(appName);

  // Save to localStorage for iOS only
  localStorage.setItem("iosCustomIcon", iconUrl);
  localStorage.setItem("iosCustomAppName", appName);
}

// Function to update Apple-specific meta tags
function updateAppleMeta(appName: string) {
  // Update or create apple-mobile-web-app-title
  let appTitle = document.querySelector(
    'meta[name="apple-mobile-web-app-title"]',
  );
  if (appTitle) {
    appTitle.setAttribute("content", appName);
  } else {
    appTitle = document.createElement("meta");
    appTitle.setAttribute("name", "apple-mobile-web-app-title");
    appTitle.setAttribute("content", appName);
    document.head.appendChild(appTitle);
  }

  // Update or create apple-mobile-web-app-capable
  let appCapable = document.querySelector(
    'meta[name="apple-mobile-web-app-capable"]',
  );
  if (!appCapable) {
    appCapable = document.createElement("meta");
    appCapable.setAttribute("name", "apple-mobile-web-app-capable");
    appCapable.setAttribute("content", "yes");
    document.head.appendChild(appCapable);
  }

  // Update or create apple-mobile-web-app-status-bar-style
  let statusBar = document.querySelector(
    'meta[name="apple-mobile-web-app-status-bar-style"]',
  );
  if (!statusBar) {
    statusBar = document.createElement("meta");
    statusBar.setAttribute("name", "apple-mobile-web-app-status-bar-style");
    statusBar.setAttribute("content", "default");
    document.head.appendChild(statusBar);
  }
}

// Function to update only iOS app name (for Add to Home Screen)
export function updateIOSAppName(appName: string) {
  updateAppleMeta(appName);
  // Also update the document title as iOS may use it as fallback
  if (typeof document !== "undefined") {
    document.title = appName;
  }
  localStorage.setItem("iosCustomAppName", appName);
}

// Function to update desktop favicon (ensure favicon.svg is used for desktop)
function updateDesktopFavicon() {
  // Ensure favicon.svg exists for desktop
  let svgFavicon = document.querySelector(
    'link[rel="icon"][type="image/svg+xml"]',
  );
  if (!svgFavicon) {
    svgFavicon = document.createElement("link");
    svgFavicon.setAttribute("rel", "icon");
    svgFavicon.setAttribute("type", "image/svg+xml");
    svgFavicon.setAttribute("href", "/favicon.svg");
    // Insert before other favicon links
    const firstFavicon = document.querySelector('link[rel="icon"]');
    if (firstFavicon) {
      document.head.insertBefore(svgFavicon, firstFavicon);
    } else {
      document.head.appendChild(svgFavicon);
    }
  }

  // Ensure fallback favicon.ico exists
  let icoFavicon = document.querySelector('link[rel="shortcut icon"]');
  if (!icoFavicon) {
    icoFavicon = document.createElement("link");
    icoFavicon.setAttribute("rel", "shortcut icon");
    icoFavicon.setAttribute("href", "/favicon.ico");
    document.head.appendChild(icoFavicon);
  }
}

export function loadSavedManifest() {
  const savedIcon = localStorage.getItem("customIcon");
  const savedAppName = localStorage.getItem("customAppName");

  if (savedIcon && savedAppName) {
    updateManifestWithIcon(savedIcon, savedAppName);
    return {
      icon: savedIcon,
      appName: savedAppName,
    };
  }

  return null;
}

export function getSavedIcon(): string | null {
  return localStorage.getItem("customIcon");
}

export function updateManifestWithSavedIcon() {
  const savedIcon = localStorage.getItem("customIcon");
  const savedAppName = localStorage.getItem("customAppName") || "GloWave";

  if (savedIcon) {
    updateManifestWithIcon(savedIcon, savedAppName);
    return true;
  }

  return false;
}
