const { getStore } = require("@netlify/blobs");
const { createRemoteJWKSet, jwtVerify } = require("jose");

// Uploads must come from a signed-in admin: verify the WorkOS AuthKit access
// token the admin dashboard sends as a Bearer header.
const WORKOS_CLIENT_ID =
  process.env.WORKOS_CLIENT_ID || process.env.REACT_APP_WORKOS_CLIENT_ID;
let jwks = null;

async function isAuthorized(event) {
  const header = event.headers.authorization || event.headers.Authorization || "";
  const token = header.replace(/^Bearer\s+/i, "");
  if (!token || !WORKOS_CLIENT_ID) return false;
  try {
    jwks =
      jwks ||
      createRemoteJWKSet(new URL(`https://api.workos.com/sso/jwks/${WORKOS_CLIENT_ID}`));
    await jwtVerify(token, jwks);
    return true;
  } catch (error) {
    console.error("Rejected menu update: invalid access token");
    return false;
  }
}

// Default menu structure
const defaultMenuData = {
  specials: { name: "Specials", imageUrl: null, updatedAt: null },
  dinner: { name: "Dinner", imageUrl: null, updatedAt: null },
  brunch: { name: "Brunch", imageUrl: null, updatedAt: null },
  lunch: { name: "Lunch", imageUrl: null, updatedAt: null },
  desserts: { name: "Desserts", imageUrl: null, updatedAt: null },
  drinks: { name: "Drinks", imageUrl: null, updatedAt: null },
};

// Get Netlify Blobs store (initialized when needed)
function getMenuStore() {
  return getStore({
    name: "menu-images",
    siteID: process.env.NETLIFY_SITE_ID,
    token: process.env.NETLIFY_TOKEN,
  });
}

// Read menu data from Netlify Blobs
async function readMenuData() {
  try {
    const menuStore = getMenuStore();
    const existingData = await menuStore.get("menu-data", { type: "json" });

    if (!existingData) {
      // No data exists yet, return default data
      return defaultMenuData;
    }

    // Merge with default structure to ensure all sections exist
    // This handles migration when new sections are added
    const mergedData = { ...defaultMenuData };

    // Copy over existing data
    Object.keys(existingData).forEach((key) => {
      if (mergedData[key]) {
        mergedData[key] = existingData[key];
      }
    });

    return mergedData;
  } catch (error) {
    console.error("Error reading from Netlify Blobs:", error);
    // Return default data on error
    return defaultMenuData;
  }
}

// Write menu data to Netlify Blobs
async function writeMenuData(data) {
  try {
    const menuStore = getMenuStore();
    await menuStore.set("menu-data", JSON.stringify(data));
  } catch (error) {
    console.error("Error writing to Netlify Blobs:", error);
    throw error;
  }
}

exports.handler = async (event, context) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  };

  // Handle CORS preflight
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  try {
    const menuData = await readMenuData();

    if (event.httpMethod === "GET") {
      // Return current menu image data
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ success: true, data: menuData }),
      };
    }

    if (event.httpMethod === "POST") {
      if (!(await isAuthorized(event))) {
        return {
          statusCode: 401,
          headers,
          body: JSON.stringify({ success: false, error: "Sign in to update menus" }),
        };
      }

      const { section, imageUrl } = JSON.parse(event.body);

      // Validate input
      if (!section || !imageUrl) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({
            success: false,
            error: "Section and imageUrl are required",
          }),
        };
      }

      if (!menuData[section]) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({
            success: false,
            error: `Invalid section: ${section}`,
          }),
        };
      }

      // Update the menu section with new image
      menuData[section].imageUrl = imageUrl;
      menuData[section].updatedAt = new Date().toISOString();

      await writeMenuData(menuData);

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          message: `Updated ${section} menu image`,
          data: menuData[section],
        }),
      };
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, error: "Method not allowed" }),
    };
  } catch (error) {
    console.error("Menu images function error:", error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: "Internal server error",
      }),
    };
  }
};
