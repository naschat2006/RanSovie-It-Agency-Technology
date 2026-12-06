/* RanSovie Real-Media Pixabay System Connector (v1.0)
 * Fetches verified high-resolution real photography & stock video URLs from
 * /api/media/pixabay-pack (PIXABAY_API_KEY remains strictly server-side).
 * Automatically replaces legacy AI /images/*.jpg references across cards,
 * reels, portfolios, and studios with crisp real-world Pixabay media.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'rs_pixabay_pack_v6';
  var CACHE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours client session cache
  var memPack = null;
  var inflight = null;

  function isProxyPack(parsed) {
    if (!parsed || !parsed.legacyMap || !parsed.webSteps || !Array.isArray(parsed.brandSteps) || !Array.isArray(parsed.marketingSteps) || !Array.isArray(parsed.aiSteps)) return false;
    var keys = Object.keys(parsed.legacyMap);
    if (!keys.length) return false;
    for (var i = 0; i < keys.length; i++) {
      var val = parsed.legacyMap[keys[i]];
      if (!val || val.indexOf('/api/media/px/') !== 0) return false;
    }
    return true;
  }

  function readSessionCache() {
    try {
      window.sessionStorage.removeItem('rs_pixabay_pack_v1');
      window.sessionStorage.removeItem('rs_pixabay_pack_v2');
      window.sessionStorage.removeItem('rs_pixabay_pack_v3');
      window.sessionStorage.removeItem('rs_pixabay_pack_v4');
      window.sessionStorage.removeItem('rs_pixabay_pack_v5');
      var raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.generatedAt || (Date.now() - parsed.generatedAt) > CACHE_TTL_MS) {
        return null;
      }
      if (!isProxyPack(parsed)) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function writeSessionCache(pack) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pack));
    } catch (e) {}
  }

  function fetchPack() {
    if (memPack) return Promise.resolve(memPack);
    var cached = readSessionCache();
    if (cached) {
      memPack = cached;
      return Promise.resolve(cached);
    }
    if (inflight) return inflight;

    inflight = fetch('/api/media/pixabay-pack', { credentials: 'same-origin' })
      .then(function (resp) {
        if (!resp.ok) throw new Error('Pixabay pack HTTP ' + resp.status);
        return resp.json();
      })
      .then(function (data) {
        if (data && data.photos) {
          memPack = data;
          writeSessionCache(data);
        }
        return data;
      })
      .catch(function () {
        return null;
      });
    return inflight;
  }

  function normalizeImgPath(src) {
    if (!src) return '';
    try {
      if (src.indexOf('http://') === 0 || src.indexOf('https://') === 0) {
        var u = new URL(src);
        return u.pathname || '';
      }
    } catch (e) {}
    return src.split('?')[0];
  }

  function hydrateImgElement(imgEl, pack) {
    if (!imgEl || !pack || !pack.legacyMap) return;
    var attrSrc = imgEl.getAttribute('src') || '';
    var pathOnly = normalizeImgPath(attrSrc);
    if (!pathOnly || pathOnly === '/images/ransovie-logo.svg') return;

    var resolved = pack.legacyMap[pathOnly];
    if (resolved && attrSrc !== resolved) {
      imgEl.setAttribute('data-rs-orig-src', pathOnly);
      if (!imgEl.getAttribute('data-rs-err-bound')) {
        imgEl.setAttribute('data-rs-err-bound', '1');
        imgEl.addEventListener('error', function () {
          var fallback = imgEl.getAttribute('data-rs-orig-src');
          if (fallback && imgEl.getAttribute('src') !== fallback) {
            imgEl.setAttribute('data-rs-skip-px', '1');
            imgEl.src = fallback;
          }
        }, { once: true });
      }
      if (imgEl.getAttribute('data-rs-skip-px')) return;
      imgEl.src = resolved;
    }
  }

  function hydrateDomImages(root, pack) {
    if (!pack || !pack.legacyMap) return;
    var scope = root && root.querySelectorAll ? root : document;
    var imgs = scope.querySelectorAll('img[src*="/images/"]');
    for (var i = 0; i < imgs.length; i++) {
      hydrateImgElement(imgs[i], pack);
    }
  }

  function startDomHydration() {
    fetchPack().then(function (pack) {
      if (!pack || !pack.legacyMap) return;
      hydrateDomImages(document, pack);

      if (typeof MutationObserver === 'function' && document.body) {
        var observer = new MutationObserver(function (mutations) {
          for (var m = 0; m < mutations.length; m++) {
            var mut = mutations[m];
            if (mut.type === 'attributes' && mut.target && mut.target.tagName === 'IMG') {
              hydrateImgElement(mut.target, pack);
              continue;
            }
            var added = mut.addedNodes;
            if (!added) continue;
            for (var n = 0; n < added.length; n++) {
              var node = added[n];
              if (node && node.nodeType === 1) {
                if (node.tagName === 'IMG') hydrateImgElement(node, pack);
                else hydrateDomImages(node, pack);
              }
            }
          }
        });
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['src']
        });
      }
    });
  }

  window.RanSoviePixabay = {
    ready: fetchPack,
    hydrate: function (root) {
      return fetchPack().then(function (pack) {
        if (pack) hydrateDomImages(root || document, pack);
        return pack;
      });
    },
    resolvePhoto: function (keyOrPath) {
      if (!memPack) return keyOrPath;
      if (memPack.photos && memPack.photos[keyOrPath]) return memPack.photos[keyOrPath];
      var norm = normalizeImgPath(keyOrPath);
      if (memPack.legacyMap && memPack.legacyMap[norm]) return memPack.legacyMap[norm];
      return keyOrPath;
    },
    resolveVideo: function (key) {
      if (!memPack || !memPack.videos) return '';
      return memPack.videos[key] || '';
    },
    resolveWebStep: function (stepIdx) {
      if (!memPack || !Array.isArray(memPack.webSteps)) return [];
      return memPack.webSteps[stepIdx] || [];
    },
    resolveBrandStep: function (stepIdx) {
      if (!memPack || !Array.isArray(memPack.brandSteps)) return [];
      return memPack.brandSteps[stepIdx] || [];
    },
    resolveMarketingStep: function (stepIdx) {
      if (!memPack || !Array.isArray(memPack.marketingSteps)) return [];
      return memPack.marketingSteps[stepIdx] || [];
    },
    resolveAiStep: function (stepIdx) {
      if (!memPack || !Array.isArray(memPack.aiSteps)) return [];
      return memPack.aiSteps[stepIdx] || [];
    },
    search: function (query, type, perPage) {
      var url = '/api/media/pixabay?q=' + encodeURIComponent(query || 'modern office') +
        '&type=' + encodeURIComponent(type === 'video' ? 'video' : 'photo') +
        '&per_page=' + encodeURIComponent(perPage || 6);
      return fetch(url).then(function (r) { return r.json(); });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startDomHydration);
  } else {
    startDomHydration();
  }
})();
