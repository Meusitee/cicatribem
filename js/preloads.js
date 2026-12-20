
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com","https://extensions.shopifycdn.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.CrtJ8CbL.js","/cdn/shopifycloud/checkout-web/assets/c1/app.CIvhHNG6.js","/cdn/shopifycloud/checkout-web/assets/c1/630ba094.0eoFpym_.js","/cdn/shopifycloud/checkout-web/assets/c1/4509beb0.CxmF9Exk.js","/cdn/shopifycloud/checkout-web/assets/c1/6a2fc6d6.-F4fcmEe.js","/cdn/shopifycloud/checkout-web/assets/c1/f025431a.XKyaHtl9.js","/cdn/shopifycloud/checkout-web/assets/c1/6ec9a0fa.B5UIFfzt.js","/cdn/shopifycloud/checkout-web/assets/c1/164ad2e3.RPTAvtDT.js","/cdn/shopifycloud/checkout-web/assets/c1/4326e690.DEQgYEjv.js","/cdn/shopifycloud/checkout-web/assets/c1/8552d950.DS361M9j.js","/cdn/shopifycloud/checkout-web/assets/c1/c7a5da54.DVorlWda.js","/cdn/shopifycloud/checkout-web/assets/c1/b8914662.CUy4bkWw.js","/cdn/shopifycloud/checkout-web/assets/c1/473d7e00.CsHOdHVW.js","/cdn/shopifycloud/checkout-web/assets/c1/f4abf1ad.DhkKjwdu.js","/cdn/shopifycloud/checkout-web/assets/c1/17324a0b.DuCIuwqw.js","/cdn/shopifycloud/checkout-web/assets/c1/ebb5ab08.BMXRRK7j.js","/cdn/shopifycloud/checkout-web/assets/c1/0dad2335.C5ShJKY_.js","/cdn/shopifycloud/checkout-web/assets/c1/c23acf06.D7YeRkMf.js","/cdn/shopifycloud/checkout-web/assets/c1/fd30e6c0.esg8MCFP.js","/cdn/shopifycloud/checkout-web/assets/c1/d7ef96a6.By-IKR-C.js","/cdn/shopifycloud/checkout-web/assets/c1/6f968da7.BwvhsgLe.js","/cdn/shopifycloud/checkout-web/assets/c1/e68ed99d.Dm_3Bivf.js","/cdn/shopifycloud/checkout-web/assets/c1/090a396e.BMrfuQ5R.js","/cdn/shopifycloud/checkout-web/assets/c1/5082f40e.C8gVMZ-Q.js","/cdn/shopifycloud/checkout-web/assets/c1/1bf0b884.D2AyP45C.js","/cdn/shopifycloud/checkout-web/assets/c1/bddd747e.Cj3qSb_s.js","/cdn/shopifycloud/checkout-web/assets/c1/49c069b5.DzuwNwxH.js","/cdn/shopifycloud/checkout-web/assets/c1/37a7e47a.BRhpnZZ3.js","/cdn/shopifycloud/checkout-web/assets/c1/e27f0ea6.BTe3Kq0r.js","/cdn/shopifycloud/checkout-web/assets/c1/716dded2.BmNTYqRM.js","/cdn/shopifycloud/checkout-web/assets/c1/65c9b392.Cepdl1tJ.js","/cdn/shopifycloud/checkout-web/assets/c1/8d436d3a.DtGmBbur.js","/cdn/shopifycloud/checkout-web/assets/c1/4fd33436.CcYgQ7Bo.js","/cdn/shopifycloud/checkout-web/assets/c1/ba4d2b65.BfTRAHwT.js","/cdn/shopifycloud/checkout-web/assets/c1/cda31f0c.vmI2xyfG.js","/cdn/shopifycloud/checkout-web/assets/c1/02cd75fd.DlxctkSo.js","/cdn/shopifycloud/checkout-web/assets/c1/a861e0de.C2HMOJUB.js","/cdn/shopifycloud/checkout-web/assets/c1/b0514f91.DrB0c1E_.js","/cdn/shopifycloud/checkout-web/assets/c1/1417598c.V6KD5ZqD.js","/cdn/shopifycloud/checkout-web/assets/c1/87d9172a.BoxfpeIa.js","/cdn/shopifycloud/checkout-web/assets/c1/4b77f49a.DvHEv05N.js","/cdn/shopifycloud/checkout-web/assets/c1/6ae9c5a9.BqjfFZVY.js","/cdn/shopifycloud/checkout-web/assets/c1/9f8b9808.maatQ4FQ.js","/cdn/shopifycloud/checkout-web/assets/c1/bcb24314.DSvDSJYQ.js","/cdn/shopifycloud/checkout-web/assets/c1/f95347f8.DCqe_AT7.js","/cdn/shopifycloud/checkout-web/assets/c1/4431ba3a.DqjDpJYM.js","/cdn/shopifycloud/checkout-web/assets/c1/86400f30.q4LJRWRB.js","/cdn/shopifycloud/checkout-web/assets/c1/f58c9cc4.Bk-PyeSZ.js","/cdn/shopifycloud/checkout-web/assets/c1/0787d769.CwDqmsD2.js","/cdn/shopifycloud/checkout-web/assets/c1/9d03edfb.C_K-10BJ.js","/cdn/shopifycloud/checkout-web/assets/c1/a9ef798c.BYEAWlXG.js","/cdn/shopifycloud/checkout-web/assets/c1/ce640302.DveHFJ6y.js","/cdn/shopifycloud/checkout-web/assets/c1/28454b0d.B6xyavCO.js","/cdn/shopifycloud/checkout-web/assets/c1/91acad93.BZCe28FO.js","/cdn/shopifycloud/checkout-web/assets/c1/df887d6e.Bwr2iWqu.js","/cdn/shopifycloud/checkout-web/assets/c1/ce082636.CwNM6D00.js","/cdn/shopifycloud/checkout-web/assets/c1/5f397cb3.DQVb_oJ3.js","/cdn/shopifycloud/checkout-web/assets/c1/bf3183f1.D1YW1ja3.js","/cdn/shopifycloud/checkout-web/assets/c1/98289b28.DU6ElDuG.js","/cdn/shopifycloud/checkout-web/assets/c1/8b1d1f25.BR4BJ-wt.js","/cdn/shopifycloud/checkout-web/assets/c1/ec2abee1.BinchSN1.js","/cdn/shopifycloud/checkout-web/assets/c1/5df4314a.BpN27KbS.js","/cdn/shopifycloud/checkout-web/assets/c1/49758c58.DUZ2kIHW.js","/cdn/shopifycloud/checkout-web/assets/c1/729daf6a.Cs-KnpMS.js","/cdn/shopifycloud/checkout-web/assets/c1/918d9927.Bgm-z0s5.js","/cdn/shopifycloud/checkout-web/assets/c1/3a315d95.kJCpARPO.js","/cdn/shopifycloud/checkout-web/assets/c1/36a0a38b.CV94AQlm.js","/cdn/shopifycloud/checkout-web/assets/c1/04f76e96.BRcUOmGe.js","/cdn/shopifycloud/checkout-web/assets/c1/e66a7923.-PtP8Drh.js","/cdn/shopifycloud/checkout-web/assets/c1/2eb3fbad.B3TBcAd8.js","/cdn/shopifycloud/checkout-web/assets/c1/b047f8b7.CmZ3T2UW.js","/cdn/shopifycloud/checkout-web/assets/c1/e5abf828.Du7FW7mF.js","/cdn/shopifycloud/checkout-web/assets/c1/085c4cb4.D_-spWeZ.js","/cdn/shopifycloud/checkout-web/assets/c1/0b90de90.Z3r3qGSL.js","/cdn/shopifycloud/checkout-web/assets/c1/sandbox.C0usb76U.worker.js","/cdn/shopifycloud/checkout-web/assets/c1/sandbox-2025-07.CIxYTl44.worker.js","https://extensions.shopifycdn.com/shopifycloud/checkout-web/assets/c1/polyfills-entry-modern.7wrPjz6H.worker.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.Cn-z7YQn.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/deferred-boot.D-aWlpyD.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/931eebebba.CZwDb_Yh.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/54ffa16feb.swcvfQsc.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/cbc60879db.CuRoM9zv.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/e57b6006e8.An2hrnXV.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/df4f8789a5.BntSkmG-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/4c3a30450f.O2FMFpaH.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/5931688b89.DeVWcY1c.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/73a7b22667.BNvQeW6A.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/849e0b4269.DPVxUNFe.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/a7af696363x0818985d.B2Glxc6l.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/24d0a66877.CI618ACm.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/24d0a66877x6347b32e.CRHDpEbE.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/24d0a66877xdf1e779b.zeqmQIfj.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/24d0a66877xccd7bc85.DWcArrk3.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/90e6665a75.DUuFvlux.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/24d0a66877x8d382f2f.C0qMELBD.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/efc2c667bc.D1WZIWlh.css"];
      var fontPreconnectUrls = ["https://fonts.shopifycdn.com"];
      var fontPrefetchUrls = ["https://fonts.shopifycdn.com/roboto/roboto_n4.2019d890f07b1852f56ce63ba45b2db45d852cba.woff2","https://fonts.shopifycdn.com/roboto/roboto_n5.250d51708d76acbac296b0e21ede8f81de4e37aa.woff2"];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0851/7972/8193/files/LogoSite_x320.png?v=1710438685"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  