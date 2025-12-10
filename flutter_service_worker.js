'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "4f9e03b622dc8bf1a2bcdffd4c4b6f53",
"assets/AssetManifest.bin.json": "73d72893f9cb1440264733cebc94f502",
"assets/AssetManifest.json": "bbecd80b8bfd718d43d446a37f8ae5fc",
"assets/assets/fonts/Poppins-Bold.ttf": "08c20a487911694291bd8c5de41315ad",
"assets/assets/fonts/Poppins-Regular.ttf": "093ee89be9ede30383f39a899c485a82",
"assets/assets/images/%25E2%2580%2594Pngtree%25E2%2580%2594carrot_5616297.jpg": "45c43dccccea7d95ccec5e173800728a",
"assets/assets/images/%25E2%259C%25A6.png": "03edb3564f8087f9e0a9bbd9fb304bd9",
"assets/assets/images/Blinkit%2520Onboarding%2520Screen.png": "3b0d1fbe9772471bce155fb145c6450c",
"assets/assets/images/category%25201%2520(1).png": "6a333c8ec8409844bfaf2318d9505458",
"assets/assets/images/category%25201.png": "6a333c8ec8409844bfaf2318d9505458",
"assets/assets/images/download.jpg": "3cff62dda5bf3f907b98c564865c684a",
"assets/assets/images/home%25201%2520(1).png": "37ca6cb1e571abe7cd6930ba8c1d3cbd",
"assets/assets/images/home%25201.png": "37ca6cb1e571abe7cd6930ba8c1d3cbd",
"assets/assets/images/icons8-search%2520(1).gif": "75a2c38e8cda8fc1b532d0675e6be053",
"assets/assets/images/icons8-search%2520(2).gif": "5f03bb67a785bcc821cadbe885b5d59f",
"assets/assets/images/image%25201.png": "1a7910d7f2f85d38ca92e17f22fec38f",
"assets/assets/images/image%252010.png": "b47d9f591b43c4d309ec759d49f7d4a7",
"assets/assets/images/image%252021.png": "571484cc9a1279f8ce1827d242e5b970",
"assets/assets/images/image%252022.png": "b9165b2bbf005d6346435086cc83c0ce",
"assets/assets/images/image%252023.png": "13bf7f0bb03892c2cfcaab204e864f62",
"assets/assets/images/image%252024.png": "5a98d0f8f464e89b83cfc346db4d2b0d",
"assets/assets/images/image%252025.png": "8b5407df7639fd8637c29b5795a19bfd",
"assets/assets/images/image%252031.png": "8a3176e1e35e86d04e5a6a059197c1f6",
"assets/assets/images/image%252032.png": "ecfc778b78b24f23ad9151f5838bc915",
"assets/assets/images/image%252033.png": "e04c81eb051993d98186b18792aee54f",
"assets/assets/images/image%252034.png": "80694201cd85b3a143c4a0abd91ccbce",
"assets/assets/images/image%252035.png": "e574fad60c68b548009c058a0e60f4f4",
"assets/assets/images/image%252036.png": "e2655da2ea76f972a5a6a956a8d7f53a",
"assets/assets/images/image%252037.png": "ed2b5c1622ed06232bb118665c7c34d6",
"assets/assets/images/image%252038.png": "6a843f4745e3688d24a6d67789c002b4",
"assets/assets/images/image%252039.png": "627e7a6d13d1a4d9af5681e26a47d98e",
"assets/assets/images/image%252040.png": "53fd4aef7b79e492c458f36ccc8b7590",
"assets/assets/images/image%252041.png": "d2152580152d4911102366aea43f737a",
"assets/assets/images/image%252042.png": "88d9091f373cd6432b3e2496829b3449",
"assets/assets/images/image%252043.png": "8abdfcee8a7422c7f00c75170c60f081",
"assets/assets/images/image%252044%2520(1).png": "ebccb1d804d0af213cbba7b2d3a976b6",
"assets/assets/images/image%252044.png": "0debf7ec68aa5bdad921d06967e7a04f",
"assets/assets/images/image%252045%2520(1).png": "38ce2a073cf190408bd559120d8b3be8",
"assets/assets/images/image%252045.png": "ea0e4a931ffec72a82efde053aab8c5b",
"assets/assets/images/image%252046%2520(1).png": "58b9b8b3be862efd66af9b8a8198677e",
"assets/assets/images/image%252046%2520(2).png": "79323f5fa024098405fb20a1c6d48d06",
"assets/assets/images/image%252046%2520(3).png": "631d26912c9ff3ae762028c04f27fe34",
"assets/assets/images/image%252046%2520(4).png": "6450db08a6151121f40040e6020c5101",
"assets/assets/images/image%252046%2520(5).png": "9f528f5be645096e7f7d13c863ab1b88",
"assets/assets/images/image%252046.png": "b66b64548b2c416c14599c3446014717",
"assets/assets/images/image%252050%2520(1).png": "2cf53ec3b152ed9c8c2c7c1516fefc4d",
"assets/assets/images/image%252050.png": "0737990c9d79da737371f9f523cdde34",
"assets/assets/images/image%252051.png": "01cbbb9c781076984fc666ea6fa8e9c5",
"assets/assets/images/image%252052.png": "c9e1abe34bd47fd2b88c311797cecb4d",
"assets/assets/images/image%252053.png": "895e97c2ae97c052141ea989f4238ffe",
"assets/assets/images/image%252054.png": "4ab8c217f37be49f48ed5436d895655d",
"assets/assets/images/image%252055.png": "35ad24ca3b6a71f08bbe956d80022681",
"assets/assets/images/image%252057.png": "e3e3df64d541f8aa7fa6c5186dedcef7",
"assets/assets/images/image%252060.png": "32dd024ad899fcc22772de9dd67ab9ea",
"assets/assets/images/image%252062.png": "687d4a101351d43dca9c379e3e70080f",
"assets/assets/images/image%252063.png": "ef8dd91e179b1aedc3bc1643f2237143",
"assets/assets/images/image%25209.png": "ee6d1f44bbbb2f02e1a47a9da0a26fe8",
"assets/assets/images/printer%25201%2520(1).png": "9fc7a10fbf677a7929bd46dff8d31f1a",
"assets/assets/images/printer%25201.png": "9fc7a10fbf677a7929bd46dff8d31f1a",
"assets/assets/images/shopping-bag%25201%2520(1).png": "e931b1d6c34299d2b906ea535a8a989f",
"assets/assets/images/shopping-cart%2520(1)%25201.png": "248782bfb43711fea8f47b37e82ea01d",
"assets/FontManifest.json": "4d1598cfbf976d0eee5cb0b10a9a8e7c",
"assets/fonts/MaterialIcons-Regular.otf": "aa157b404eb04c7060167b900e916563",
"assets/NOTICES": "2d9920ddb30eaf878dd6d18e47d4559f",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "17580b8a9c9f698291a9f6dc4a81f1ca",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "53ebdf6b4fccb31ffad7b3c4839ebc81",
"/": "53ebdf6b4fccb31ffad7b3c4839ebc81",
"main.dart.js": "b66ffbadc5e0a26aab2d4d6854490915",
"manifest.json": "2b0f20950aff2ae47bf6e935755372e3",
"version.json": "41171d5677e493fc596b30bab4a12c32"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
